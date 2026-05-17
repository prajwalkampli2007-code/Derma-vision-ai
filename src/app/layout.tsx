import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "DermaVision AI - Preliminary Skin Analysis",
  description: "AI-powered preliminary skin condition analysis.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
