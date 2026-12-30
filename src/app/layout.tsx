import type { Metadata, Viewport } from "next";
import {
  Cormorant_Garamond,
  Playfair_Display,
  DM_Sans,
  Pinyon_Script,
} from "next/font/google";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "600"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "600"],
  style: ["normal"],
  variable: "--font-playfair",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-dm-sans",
  display: "swap",
});

const pinyonScript = Pinyon_Script({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-script-hand",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Bambi2027 — Bamidele & Abiola | Traditional Marriage Ceremony",
  description:
    "You are cordially invited to the Traditional Marriage Ceremony of Abiola Unekwuojo Ajayi & Bamidele Opeyemi Adedeji on Saturday, 13 March 2027 at Ajayi Compound, Owode Yewa, Ogun State, Nigeria.",
  openGraph: {
    title: "Bambi2027 — Bamidele & Abiola | 13 March 2027",
    description:
      "Two Families. One Love. Forever Begins. Join us in Owode Yewa, Ogun State, Nigeria.",
    type: "website",
    images: [
      {
        url: "/images/couple/couple-portrait-1.jpg",
        width: 1200,
        height: 1500,
        alt: "Bamidele and Abiola — Bambi2027",
      },
    ],
  },
};

export const viewport: Viewport = {
  themeColor: "#073D3B",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${playfair.variable} ${dmSans.variable} ${pinyonScript.variable}`}
    >
      <body className="min-h-screen bg-[#FFFDF7] text-[#233332] antialiased selection:bg-[#0B5D5B] selection:text-[#FFFDF7]">
        {children}
      </body>
    </html>
  );
}
