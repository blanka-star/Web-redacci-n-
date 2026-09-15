import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Redactiva | Redacción digital, SEO y contenidos",
    template: "%s | Redactiva",
  },
  description:
    "Redacción profesional para marcas, negocios y proyectos digitales. Artículos SEO, textos web, fichas de producto y contenidos estratégicos.",
  keywords: [
    "redacción SEO",
    "redacción digital",
    "artículos SEO",
    "textos web",
    "fichas de producto",
    "contenidos para marcas",
    "redacción profesional",
  ],
};


export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body className={`${geistSans.variable} ${geistMono.variable}`}>
        {children}
      </body>
    </html>
  );
}