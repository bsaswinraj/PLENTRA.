
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "PLENTRA — Nothing extra. Nothing wasted.",
  description:
    "An intelligent surplus-to-demand coordination platform.",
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
