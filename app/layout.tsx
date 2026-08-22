import type { Metadata } from "next";
import { Inter } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import { LanguageProvider } from "./components/language-context";
import { ParticleProvider } from "./components/particle-context";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Jirawat Damung - Portfolio",
  description:
    "Portfolio of Jirawat Damung, a Software Engineer and AI Researcher specializing in Next.js, Unity, and AI integration.",
  other: {
    "darkreader-lock": "true",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  // Inline script to prevent flash of wrong theme & language
  const initScript = `
    (function() {
      var t = localStorage.getItem('theme');
      if (t === 'dark' || (!t && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
        document.documentElement.classList.add('dark');
      }
      var lang = localStorage.getItem('language');
      if (lang === 'th') {
        document.documentElement.lang = 'th';
      }
    })();
  `;

  return (
    <html lang="en" className="scroll-smooth" suppressHydrationWarning>
      <head>
        <Script
          id="theme-lang-init"
          strategy="beforeInteractive"
          dangerouslySetInnerHTML={{ __html: initScript }}
        />
      </head>
      <body
        className={`${inter.variable} antialiased transition-colors duration-300`}
      >
        <ParticleProvider>
          <LanguageProvider>{children}</LanguageProvider>
        </ParticleProvider>
      </body>
    </html>
  );
}
