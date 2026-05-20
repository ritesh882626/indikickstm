import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("http://localhost:3000"),
  title: "INDIKICKS™ — Own Your Walk | Brand Identity",
  description:
    "INDIKICKS™ is a semi-premium culture-first sneaker and streetwear brand rooted in modern Indian youth identity. Own Your Walk.",
  openGraph: {
    title: "INDIKICKS™ — Own Your Walk | Brand Identity",
    description:
      "A semi-premium culture-first sneaker and streetwear brand rooted in modern Indian youth identity.",
    type: "website",
    images: ["/images/hero-sneaker.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
