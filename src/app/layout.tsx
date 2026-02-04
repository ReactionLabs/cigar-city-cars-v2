import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Cigar City Cars | Premium Pre-Owned Vehicles in Tampa",
  description: "Boutique auto dealership in Tampa, FL. Quality pre-owned vehicles with a personal touch. Rooted in Ybor City tradition.",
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
