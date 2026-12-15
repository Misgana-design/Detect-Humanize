import "./globals.css";
import { Inter, DM_Sans } from "next/font/google";
import { Suspense } from "react";
import type { Metadata } from "next";
import Providers from "./providers";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { CookieBanner } from "@/components/layout/CookieBanner";
import SaleBanner from "@/components/layout/SaleBanner";
import { StructuredData } from "@/components/seo/StructuredData";
import { GoogleAnalytics } from "@/components/analytics/GoogleAnalytics";
import { buildMetadata, buildOrganizationJsonLd } from "@/lib/seo";

// preload: false stops next/font/google from fetching the font file at build
// time, which is what triggers the intermittent Turbopack bug when Google
// returns an extensionless /l/font?kit= URL. The font still loads at runtime
// via the generated <link> tag, so appearance is identical.
const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  preload: false,
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
  weight: ["500", "600", "700"],
  preload: false,
  display: "swap",
});

export async function generateMetadata(): Promise<Metadata> {
  return buildMetadata({
    title: "AI Humanizer — Rewrite AI Text Naturally",
    description:
      "Humanize AI text, bypass GPTZero-style flags, and manage your entire writing workflow in one polished AI workspace. Free plan available, no credit card required.",
    path: "/",
  });
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${dmSans.variable}`}>
      <body className={inter.className}>
        <GoogleAnalytics />
        <StructuredData data={buildOrganizationJsonLd()} />
        <Providers>
          <div className="flex min-h-screen flex-col">
            <SaleBanner />
            <Suspense fallback={<div className="h-16 w-full animate-pulse bg-gray-50" />}>
              <Navbar />
            </Suspense>
            <main className="container mx-auto min-h-screen flex-1 px-4 py-8">
              <Suspense>{children}</Suspense>
            </main>
            <Footer />
            <CookieBanner />
          </div>
        </Providers>
      </body>
    </html>
  );
}
