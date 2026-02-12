import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Jirawat Damung - Portfolio",
  description:
    "Portfolio of Jirawat Damung, a Full-Stack Developer specializing in Next.js, Unity, and AI integration.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth" suppressHydrationWarning>
      <body
        className={`${inter.variable} antialiased transition-colors duration-300`}
      >
        {children}
      </body>
    </html>
  );
}
