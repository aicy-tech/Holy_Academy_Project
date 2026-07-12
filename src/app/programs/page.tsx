import React from "react";
import { Metadata } from "next";
import ProgramsClient from "./ProgramsClient";

export const metadata: Metadata = {
  title: "Our Programs | NoorHub Academy | 1-on-1 Quran Lessons",
  description: "Explore our 7 premium online Quran & Arabic programs. Hifz memorization, Nazra reading, Tajweed rules, Duas, Islamiat, and comprehensive Arabic language levels.",
};

export default function ProgramsPage() {
  return <ProgramsClient />;
}
