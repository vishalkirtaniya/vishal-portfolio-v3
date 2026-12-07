import type { Metadata } from "next";
import { Syne, DM_Sans } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import { Analytics } from "@/components/Analytics";

const syne = Syne({
  subsets: ["latin"],
  variable: "--font-syne",
  weight: ["400", "500", "600", "700", "800"],
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm",
  weight: ["300", "400", "500"],
});

export const metadata: Metadata = {
  title: "Vishal · AI Engineer",
  description: "AI engineer building LLM applications and multi-agent systems: tool use, RAG, structured outputs and stateful orchestration.",
  keywords: ["AI Engineer", "LLM", "AI Agents", "Multi-Agent Systems", "RAG", "LangGraph", "Prompt Engineering", "Python", "Portfolio"],
  openGraph: {
    title: "Vishal · AI Engineer",
    description: "AI engineer building LLM applications and multi-agent systems: tool use, RAG, structured outputs and stateful orchestration.",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${syne.variable} ${dmSans.variable}`}>
      <body className="noise">
        <Navbar />
        <main>{children}</main>
        <Analytics />
      </body>
    </html>
  );
}
