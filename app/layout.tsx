import type { Metadata } from "next";
import { Inter, Space_Grotesk, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const sans = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const display = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

const mono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "David Hawley — Building AI, Software, Communities & Digital Experiences",
  description:
    "Premium 3D developer hub. Full Stack Developer • AI Builder • Entrepreneur • Creator.",
  keywords: [
    "David Hawley",
    "AI Developer",
    "Full Stack",
    "Jarvis Omega",
    "Portfolio",
    "Next.js",
    "Three.js",
  ],
  authors: [{ name: "David Hawley" }],
  openGraph: {
    title: "David Hawley — Developer Project Hub",
    description: "Building AI, Software, Communities & Digital Experiences.",
    type: "website",
  },
};

export const viewport = {
  themeColor: "#050505",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${sans.variable} ${display.variable} ${mono.variable}`}>
      <body className="bg-space-950 text-white antialiased selection:bg-electric/30 selection:text-white">
        {children}
      </body>
    </html>
  );
}
