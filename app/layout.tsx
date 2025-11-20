import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "YOI ME Social Automation",
  description: "Abstract Instagram carousel representation of human-AI collaboration."
};

export default function RootLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
