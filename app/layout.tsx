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

const SITE_URL = "https://booleans.vercel.app/";

export const metadata: Metadata = {
  title: "Booleans — Gerador de Tabela Verdade",
  description:
    "Converta expressões booleanas em tabelas verdade. Suporta AND, OR, NOT, XOR, implicação e bicondicional.",
  metadataBase: new URL(SITE_URL),
  openGraph: {
    title: "Booleans — Gerador de Tabela Verdade",
    description:
      "Converta expressões booleanas em tabelas verdade. Suporta AND, OR, NOT, XOR, implicação e bicondicional.",
    url: SITE_URL,
    siteName: "Booleans",
    images: [
      {
        url: "/og.jpeg",
        width: 1200,
        height: 630,
        alt: "Booleans — Gerador de Tabela Verdade",
      },
    ],
    locale: "pt_BR",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Booleans — Gerador de Tabela Verdade",
    description:
      "Converta expressões booleanas em tabelas verdade. Suporta AND, OR, NOT, XOR, implicação e bicondicional.",
    images: ["/og.jpeg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="pt-BR"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
