import mongoose, { Schema, Document } from "mongoose";

export interface IInquiry extends Document {
  parentName: string;
  childName: string;
  childAge: number;
  country: string;
  email: string;
  phone: string;
  program: string;
  message?: string;
  createdAt: Date;
}

const InquirySchema: Schema = new Schema({
  parentName: { type: String, required: true },
  childName: { type: String, required: true },
  childAge: { type: Number, required: true },
  country: { type: String, required: true },
  email: { type: String, required: true },
  phone: { type: String, required: true },
  program: { type: String, required: true },
  message: { type: String, required: false },
  createdAt: { type: Date, default: Date.now }
});

export default mongoose.models.Inquiry || mongoose.model<IInquiry>("Inquiry", InquirySchema);
