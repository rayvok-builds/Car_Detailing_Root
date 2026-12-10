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
    "--accent": "#FD5303",
    "--accent-hover": "#E04802",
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
          href="https://fonts.googleapis.com/css2?family=Geist+Mono:wght@400;500;600&family=Geist:wght@300;400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen bg-[#010101] font-sans text-[#FFFFFF] antialiased selection:bg-[#FD5303] selection:text-white">
        {children}
      </body>
    </html>
  );
}
