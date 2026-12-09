import type { Metadata } from "next";
import { Schibsted_Grotesk } from "next/font/google";
import "./globals.css";

/** One sturdy, slightly editorial grotesk for the whole site — nothing else competes with the phone. */
const body = Schibsted_Grotesk({
  variable: "--font-body",
  subsets: ["latin", "latin-ext"],
});

export const metadata: Metadata = {
  title: "AKN Software - High-Performance Engineering",
  description:
    "AKN Software is a modern technology company specializing in high-performance software and scalable SaaS applications, built on expert engineering and personal values.",
  openGraph: {
    title: "AKN Software",
    description: "Expert engineering. Real results.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={body.variable}>
      <body>{children}</body>
    </html>
  );
}
