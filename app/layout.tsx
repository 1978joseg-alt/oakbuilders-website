import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Oak Builders | Commercial & Residential Remodeling in Illinois",
  description:
    "Professional remodeling and construction services across Illinois. Kitchens, drywall, painting, flooring, ACT ceilings, metal framing, trim carpentry, and commercial buildouts.",
  keywords: [
    "remodeling",
    "construction",
    "Illinois",
    "kitchen remodeling",
    "commercial remodeling",
    "drywall",
    "painting",
    "flooring",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="bg-background">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
