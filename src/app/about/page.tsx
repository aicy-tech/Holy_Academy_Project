import React from "react";
import { Metadata } from "next";
import AboutClient from "./AboutClient";

export const metadata: Metadata = {
  title: "About Our Academy | NoorHub Academy | Certified Quran Scholars",
  description: "Learn about the mission, values, and world-class Al-Azhar certified tutors at NoorHub Academy. Building a lifelong love for the Quran in young hearts.",
};

export default function AboutPage() {
  return <AboutClient />;
}
