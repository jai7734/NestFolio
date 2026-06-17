import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Nestfolio",
  description: "AI career workspace for smarter job search.",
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

