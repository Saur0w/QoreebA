import type { Metadata } from "next";
import Image from "next/image";
import { Geist, Geist_Mono } from "next/font/google";
import localFont from "next/font/local";
import Header from "@/components/Header";
import bgImage from "../../public/images/bg.jpg";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const africaDrylands = localFont({
  src: "../../public/fonts/AfricaTrial-Drylands.woff2",
  variable: "--font-display",
  display: "swap",
});

const neueMontreal = localFont({
  src: "../../public/fonts/NeueMontreal-Medium.woff2",
  weight: "500",
  style: "normal",
  variable: "--font-neue-montreal",
  display: "swap",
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
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} ${africaDrylands.variable} ${neueMontreal.variable}`}
    >
      <body className="antialiased">
        <div className="global-bg" aria-hidden="true">
          <Image
            src={bgImage}
            alt=""
            fill
            preload
            placeholder="blur"
            sizes="100vw"
            quality={85}
            className="global-bg-image"
          />
          <div className="global-bg-veil" />
        </div>
        <Header />
        {children}
      </body>
    </html>
  );
}