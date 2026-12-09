import type { Metadata } from "next";
import type { CSSProperties, ReactNode } from "react";
import { businessData } from "@/data/businessData";
import "./globals.css";

export const metadata: Metadata = {
  title: businessData.seo.metaTitle,
  description: businessData.seo.metaDescription,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  const accentVars = {
    "--accent": businessData.brand.accentColor,
    "--accent-hover": businessData.brand.accentHoverColor,
  } as CSSProperties;

  return (
    <html lang="en" className="scroll-smooth" style={accentVars}>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        {/* eslint-disable-next-line @next/next/no-page-custom-font */}
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Plus+Jakarta+Sans:wght@700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen bg-white text-[#0F172A] antialiased">
        {children}
      </body>
    </html>
  );
}
