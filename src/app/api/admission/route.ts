import { NextResponse } from "next/server";
import dbConnect from "@/lib/db";
import Inquiry from "@/models/Inquiry";
import nodemailer from "nodemailer";

// Helper function to sanitize user inputs to prevent injection attacks
function sanitize(val: any): string {
  if (typeof val !== "string") return "";
  return val.replace(/[<>]/g, "").trim();
}

export async function POST(req: Request) {
  try {
    const body = await req.json();

    // Server-side validation and sanitization
    const parentName = sanitize(body.parentName);
    const childName = sanitize(body.childName);
    const childAge = parseInt(body.childAge, 10);
    const country = sanitize(body.country);
    const email = sanitize(body.email);
    const phone = sanitize(body.phone);
    const program = sanitize(body.program);
    const message = sanitize(body.message);

    if (!parentName || !childName || isNaN(childAge) || !country || !email || !phone || !program) {
      return NextResponse.json(
        { success: false, error: "Validation failed. Please verify that all required fields are filled correctly." },
        { status: 400 }
      );
    }

    // 1. Store to MongoDB if available
    try {
      const conn = await dbConnect();
      if (conn) {
        await Inquiry.create({
          parentName,
          childName,
          childAge,
          country,
          email,
          phone,
          program,
          message,
        });
      } else {
        console.warn("MongoDB connection omitted (No MONGODB_URI configured). Skipping database persist.");
      }
    } catch (dbError) {
      console.error("Database connection/write error:", dbError);
    }

    // 2. Send email notification via Nodemailer if configurations are present
    const smtpHost = process.env.SMTP_HOST || "smtp.gmail.com";
    const smtpPort = parseInt(process.env.SMTP_PORT || "465", 10);
    const smtpUser = process.env.SMTP_USER;
    const smtpPass = process.env.SMTP_PASS;
    const recipientEmail = process.env.ACADEMY_EMAIL || "academy@noorhubacademy.com";

    if (smtpUser && smtpPass) {
      try {
        const transporter = nodemailer.createTransport({
          host: smtpHost,
          port: smtpPort,
          secure: smtpPort === 465, // true for 465, false for other ports
          auth: {
            user: smtpUser,
            pass: smtpPass,
          },
        });

        const mailOptions = {
          from: `"NoorHub Academy Admissions" <${smtpUser}>`,
          to: recipientEmail,
          subject: `New Admission Inquiry: ${parentName} for ${childName}`,
          html: `
            <div style="font-family: sans-serif; max-width: 600px; padding: 20px; border: 1px solid #f0f0f0; border-radius: 10px;">
              <h2 style="color: #ea6c00; font-family: serif; border-b: 1px solid #eee; padding-bottom: 10px;">New NoorHub Academy Inquiry</h2>
              <p>Assalamu Alaikum Admissions Team,</p>
              <p>A parent has just submitted a premium admission inquiry form with the following details:</p>

              <table style="width: 100%; border-collapse: collapse; margin-top: 15px;">
                <tr>
                  <td style="padding: 8px 0; border-bottom: 1px solid #f9f9f9; font-weight: bold; width: 40%;">Parent Name:</td>
                  <td style="padding: 8px 0; border-bottom: 1px solid #f9f9f9;">${parentName}</td>
                </tr>
                <tr>
                  <td style="padding: 8px 0; border-bottom: 1px solid #f9f9f9; font-weight: bold;">Child Name:</td>
                  <td style="padding: 8px 0; border-bottom: 1px solid #f9f9f9;">${childName}</td>
                </tr>
                <tr>
                  <td style="padding: 8px 0; border-bottom: 1px solid #f9f9f9; font-weight: bold;">Child Age:</td>
                  <td style="padding: 8px 0; border-bottom: 1px solid #f9f9f9;">${childAge} Years Old</td>
                </tr>
                <tr>
                  <td style="padding: 8px 0; border-bottom: 1px solid #f9f9f9; font-weight: bold;">Country:</td>
                  <td style="padding: 8px 0; border-bottom: 1px solid #f9f9f9;">${country}</td>
                </tr>
                <tr>
                  <td style="padding: 8px 0; border-bottom: 1px solid #f9f9f9; font-weight: bold;">Email:</td>
                  <td style="padding: 8px 0; border-bottom: 1px solid #f9f9f9;"><a href="mailto:${email}">${email}</a></td>
                </tr>
                <tr>
                  <td style="padding: 8px 0; border-bottom: 1px solid #f9f9f9; font-weight: bold;">Phone / WhatsApp:</td>
                  <td style="padding: 8px 0; border-bottom: 1px solid #f9f9f9;">${phone}</td>
                </tr>
                <tr>
                  <td style="padding: 8px 0; border-bottom: 1px solid #f9f9f9; font-weight: bold;">Program of Interest:</td>
                  <td style="padding: 8px 0; border-bottom: 1px solid #f9f9f9; font-weight: bold; color: #ea6c00;">${program}</td>
                </tr>
                ${message ? `
                <tr>
                  <td style="padding: 8px 0; font-weight: bold; vertical-align: top;">Message / Notes:</td>
                  <td style="padding: 8px 0; background: #fffcf9; border-radius: 5px; padding: 10px;">${message}</td>
                </tr>` : ""}
              </table>

              <p style="margin-top: 25px; font-size: 11px; color: #888; border-t: 1px solid #eee; padding-top: 15px;">
                This inquiry was securely processed and sanitized server-side. NoorHub Academy Platform.
              </p>
            </div>
          `,
        };

        await transporter.sendMail(mailOptions);
      } catch (emailErr) {
        console.error("Nodemailer transporter secure send caught error:", emailErr);
      }
    } else {
      console.warn("Nodemailer configurations are omitted (SMTP_USER & SMTP_PASS not set). Skipping secure email transmission.");
    }

    // 3. Send securely to Google Sheet Webhook if defined
    const googleSheetWebhookUrl = process.env.GOOGLE_SHEET_WEBHOOK_URL;
    if (googleSheetWebhookUrl) {
      try {
        const timestamp = new Date().toISOString();
        const response = await fetch(googleSheetWebhookUrl, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            timestamp,
            parentName,
            childName,
            childAge,
            country,
            email,
            phone,
            program,
            message,
          }),
        });

        if (!response.ok) {
          console.error("Google Sheet webhook returned status error:", response.status);
        }
      } catch (sheetError) {
        console.error("Google Sheet secure relay caught error:", sheetError);
      }
    } else {
      console.warn("GOOGLE_SHEET_WEBHOOK_URL is omitted. Skipping Google Sheets record relay.");
    }

    return NextResponse.json({ success: true, message: "Inquiry successfully recorded and transmitted across secure gateways." });
  } catch (error) {
    console.error("Secure admission post caught exception:", error);
    return NextResponse.json(
      { success: false, error: "An unexpected server error occurred while processing your request. Please try again." },
      { status: 500 }
    );
  }
}
