import type { Metadata } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

import Navbar from "@/components/web/Navbar";
import LenisProvider from "@/components/web/LenisProvider";
import Footer from "@/components/Footer";
import { ThemeProvider } from "@/components/web/theme-provider";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-plus-jakarta-sans",
});

export const metadata: Metadata = {
  title: "Dev Sharma | Software Developer",
  description:
    "Dev Sharma builds thoughtful web products, SaaS, AI-assisted tools, and dependable backend systems.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`h-full antialiased ${inter.variable} ${plusJakartaSans.variable}`}
    >
      <body className="min-h-full flex flex-col bg-background">
        <LenisProvider>
          <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
            <Navbar />
            {children}
            <Footer />
          </ThemeProvider>
        </LenisProvider>
      </body>
    </html>
  );
}
