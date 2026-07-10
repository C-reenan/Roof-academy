import type { Metadata } from "next";
import { Inter, Poppins } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-inter",
  display: "swap",
});

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-poppins",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Roof Installations Ltd — UK Flat Roofing Specialists",
  description:
    "Birmingham-founded, UK-wide flat-roofing specialists. CSCS certified, LRWA accredited, manufacturer-backed guarantees on every install.",
  metadataBase: new URL("https://roofinstallationsltd.co.uk"),
  openGraph: {
    title: "Roof Installations Ltd — UK Flat Roofing Specialists",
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
    <html lang="en" className={`${inter.variable} ${poppins.variable}`}>
      <body className="bg-navy-deep text-white antialiased overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}
