import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";
import CustomCursor from "@/components/CustomCursor";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Yamunarani RG — Cybersecurity Engineer & Full-Stack Developer",
  description:
    "Portfolio of Yamunarani RG, B.Tech IT undergraduate specializing in Zero Trust Architecture, AI-driven Geospatial systems, and Full-Stack Development.",
  keywords: [
    "Yamunarani RG",
    "Cybersecurity",
    "Full Stack Developer",
    "Zero Trust",
    "Zscaler",
    "Portfolio",
  ],
  authors: [{ name: "Yamunarani RG" }],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.variable} antialiased noise`}>
        <ThemeProvider>
          <CustomCursor />
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
