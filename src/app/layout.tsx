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
  title: {
    default: "Qoreeb — UI/UX & Motion Designer",
    template: "%s — Qoreeb",
  },
  description: "Selected works in interface and motion design.",
  openGraph: {
    title: "Qoreeb — UI/UX & Motion Designer",
    description: "Selected works in interface and motion design.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Qoreeb — UI/UX & Motion Designer",
    description: "Selected works in interface and motion design.",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
      <html lang="en" className={`${geistSans.variable} ${geistMono.variable}`}>
      <body className="antialiased">{children}</body>
      </html>
  );
}