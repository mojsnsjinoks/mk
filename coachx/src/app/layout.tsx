import type { Metadata } from "next";
import { Inter, Outfit } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "CoachX — Elevate Your Coaching Game",
    template: "%s | CoachX",
  },
  description:
    "The all-in-one platform for personal trainers and online fitness coaches to manage clients, programs, nutrition, and grow their business.",
  keywords: [
    "fitness coaching",
    "personal trainer",
    "online coaching",
    "client management",
    "workout programs",
    "nutrition planning",
  ],
  authors: [{ name: "CoachX" }],
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "CoachX",
    title: "CoachX — Elevate Your Coaching Game",
    description:
      "The all-in-one platform for personal trainers and online fitness coaches.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${outfit.variable} dark`}>
      <body className="min-h-screen bg-slate-900 text-slate-50 antialiased">
        {children}
      </body>
    </html>
  );
}
