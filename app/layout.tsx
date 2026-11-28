import type { Metadata } from "next";
import { Inter, Manrope } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
  weight: ["400", "500", "600"],
});

const manrope = Manrope({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-manrope",
  weight: ["600", "700"],
});

export const metadata: Metadata = {
  title: "CareerPilot — Student Career Roadmap & Placement Readiness",
  description:
    "Student Career Roadmap and Placement Readiness Tracking System. Track preparation, bridge skill gaps, and get interview-ready.",
  icons: {
    icon: "/icon.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${manrope.variable} ${inter.className}`}>
      <body className="min-h-screen bg-canvas text-ink-primary antialiased flex flex-col font-sans">
        {children}
      </body>
    </html>
  );
}
