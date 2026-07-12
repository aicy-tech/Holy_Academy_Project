import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: "Online Quran Classes for Kids & Adults | NoorHub Academy | USA · UK · Europe",
  description: "Enroll your child in live 1-on-1 Quran classes with certified tutors. Hifz, Nazra, Tajweed, Arabic & more. Trusted by 500+ families in USA, UK, and worldwide.",
  metadataBase: new URL("https://noorhubacademy.com"),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Online Quran Classes for Kids | NoorHub Academy | USA · UK · Europe",
    description: "Enroll your child in live 1-on-1 Quran classes with certified tutors. Hifz, Nazra, Tajweed, Arabic & more. Trusted by 500+ families in USA, UK, and worldwide.",
    url: "https://noorhubacademy.com",
    siteName: "NoorHub Academy",
    images: [
      {
        url: "/images/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "NoorHub Academy - Premium Online Quran Academy",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Online Quran Classes for Kids | NoorHub Academy",
    description: "Enroll your child in live 1-on-1 Quran classes with certified tutors. Hifz, Nazra, Tajweed, Arabic & more.",
    images: ["/images/og-image.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${poppins.variable} h-full antialiased scroll-smooth`}
    >
      <body className="min-h-full flex flex-col bg-white text-charcoal font-sans pt-20">
        <Navbar />
        <main className="flex-grow">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
