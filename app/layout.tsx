import type { Metadata } from "next";
import { Inter, Fraunces, JetBrains_Mono } from "next/font/google";
import "./globals.css";

// Body / UI — clean, neutral sans
const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-inter",
  display: "swap",
});

// Headings — high-contrast editorial serif with real character
const fraunces = Fraunces({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  style: ["normal", "italic"],
  variable: "--font-fraunces",
  display: "swap",
});

// Eyebrows / labels — architectural spec-sheet mono
const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["500", "600"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Roof Academy Ltd — UK Flat Roofing Specialists",
  description:
    "Birmingham-founded, UK-wide flat-roofing specialists. CSCS certified, LRWA accredited, manufacturer-backed guarantees on every install.",
  metadataBase: new URL("https://roofacademyltd.co.uk"),
  openGraph: {
    title: "Roof Academy Ltd — UK Flat Roofing Specialists",
    description:
      "Hot melt, single ply, cold-applied liquids, built-up felt, cappings, green roofs. One specialist team.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${fraunces.variable} ${jetbrainsMono.variable}`}>
      <body className="bg-navy-deep text-ink antialiased overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}
