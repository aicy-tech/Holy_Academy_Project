import React from "react";
import { Metadata } from "next";
import ContactClient from "./ContactClient";

export const metadata: Metadata = {
  title: "Contact & Admission Inquiry | NoorHub Academy",
  description: "Enroll your child in NoorHub Academy. Fill out our simple admission form to book your 3 completely free 1-on-1 virtual trial sessions today.",
};

export default function ContactPage() {
  return <ContactClient />;
}
