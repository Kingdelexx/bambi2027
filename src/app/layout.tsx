import type { Metadata, Viewport } from "next";
import "./globals.css";

const GOOGLE_FONTS_URL =
  "https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,600;1,400;1,600&family=Playfair+Display:wght@400;600&family=DM+Sans:wght@400;500&family=Pinyon+Script&display=swap";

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
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link rel="stylesheet" href={GOOGLE_FONTS_URL} />
      </head>
      <body className="min-h-screen bg-[#FFFDF7] text-[#233332] antialiased selection:bg-[#0B5D5B] selection:text-[#FFFDF7]">
        {children}
      </body>
    </html>
  );
}
