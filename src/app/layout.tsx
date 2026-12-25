import type { Metadata } from "next";
import { Geist, Geist_Mono, Space_Grotesk } from "next/font/google";
import { PortfolioShell } from "@/components/PortfolioShell";
import { portfolio } from "@/data/portfolio";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  metadataBase: new URL(portfolio.siteUrl),
  title: {
    default: `${portfolio.identity.name} — Full-Stack & AI Engineer`,
    template: `%s | ${portfolio.identity.name}`,
  },
  description:
    "Portfolio of Sharvandeep Bhardwaj Kancharana — Computer Science undergraduate (KL University, 2028, CGPA 9.5/10) and JPMC Code for Good 2026 Finalist building full-stack platforms, tool-calling AI assistants, RAG pipelines, and offline voice systems.",
  keywords: [
    "Sharvandeep Bhardwaj Kancharana",
    "Full-Stack Developer",
    "AI Engineer",
    "Software Engineering Intern",
    "JPMC Code for Good 2026 Finalist",
    "RAG",
    "Tool-calling agents",
    "KL University",
  ],
  authors: [{ name: portfolio.identity.name }],
  openGraph: {
    title: `${portfolio.identity.name} — Full-Stack & AI Engineer`,
    description: portfolio.identity.positioningStatement,
    url: portfolio.siteUrl,
    siteName: `${portfolio.identity.name} Portfolio`,
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: `${portfolio.identity.name} — Full-Stack & AI Engineer`,
    description: portfolio.identity.positioningStatement,
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} ${spaceGrotesk.variable} h-full antialiased dark`}
    >
      <body className="flex min-h-full flex-col bg-[#060607] text-[#f5f3f0]">
        <a
          href="#main-content"
          className="sr-only fixed top-4 left-4 z-[100] rounded-full bg-[#ff2e4c] px-4 py-2 text-xs font-semibold text-white focus:not-sr-only"
        >
          Skip to content
        </a>
        <PortfolioShell>{children}</PortfolioShell>
      </body>
    </html>
  );
}
