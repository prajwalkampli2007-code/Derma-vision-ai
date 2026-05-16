import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "DermaVision AI — AI-Powered Skin Analysis",
  description:
    "Preliminary skin condition detection powered by Gemini AI. Not a medical diagnosis tool.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}