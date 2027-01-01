import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/sonner";
import Header from "@/components/pharma/Header";
import Footer from "@/components/pharma/Footer";
import { AuthProvider } from "@/lib/auth";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://phytoinsight.com"),

  title: "PhytoInsight — Scientific Evidence-Based Intelligence Platform",

  description:
    "Evidence-based scientific intelligence platform for pharmacological analysis, drug-herb interaction evaluation, and phytochemical profiling. Developed by Dr. Mahmoud Mostafa. Powered by PubMed, CrossRef, OpenAlex, and OpenFDA.",

  verification: {
    google: "pf5paDsLObwRC6H6NaprQkdHLrHdQpOHhndnW9obEyQ",
  },

  keywords: [
    "PhytoInsight",
    "drug-herb interaction",
    "pharmacology",
    "phytochemistry",
    "evidence-based",
    "medicinal plants",
    "herbal medicine",
    "natural products",
    "pharmacognosy",
    "plant compounds",
    "scientific database",
    "PubMed",
    "CrossRef",
    "OpenAlex",
    "OpenFDA",
    "scientific literature",
  ],

  authors: [{ name: "Dr. Mahmoud Mostafa" }],

  icons: {
    icon: "/logo.svg",
  },

  openGraph: {
    title: "PhytoInsight",
    description:
      "Scientific platform for phytochemistry, pharmacology, medicinal plants and herb-drug interactions.",
    url: "https://phytoinsight.com",
    siteName: "PhytoInsight",
    locale: "en_US",
    type: "website",
  },
};
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-background text-foreground flex flex-col min-h-screen`}
      >
      <AuthProvider>
        <Header />
        <nav aria-label="Academic resources" className="flex flex-wrap justify-center items-center gap-x-6 gap-y-2 px-4 py-3 text-sm font-semibold bg-white border-b border-gray-200 text-slate-700 print:hidden">
          <a className="hover:underline" href="https://drmahmoudmostafa.com/" target="_blank" rel="noopener noreferrer">Dr. Mahmoud Mostafa ↗</a>
          <style>{`.library-tab{box-sizing:border-box;display:inline-flex;align-items:center;justify-content:center;gap:8px;border-radius:10px;padding:10px 16px;background:#0f172a;color:white!important;font:700 15px/1.2 Arial,sans-serif;text-decoration:none!important;box-shadow:0 3px 10px #001d3326;min-height:44px}
.library-tab:hover{filter:brightness(1.16)}.library-tab:focus-visible{outline:3px solid #edb645;outline-offset:3px}.library-tab svg{width:24px;height:24px;color:#92f5e1}
@media screen and (min-width:1200px) and (min-height:480px){body{padding-right:72px!important}.library-tab{position:fixed;right:0;top:44vh;z-index:95;width:68px;height:88px;flex-direction:column;padding:0;border-radius:16px 0 0 16px;border:1px solid #ffffff66;border-right:0}.library-tab svg{width:30px;height:30px}.library-tab span{display:none}}
@media print{.library-tab{display:none}}`}</style>
          <a className="library-tab" href="/academic-resources.html" target="_blank" rel="noopener noreferrer" aria-label="Books and Monographs" title="Books and Monographs"><svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round"><path d="M12 6Q8 3 2 5V19Q8 17 12 20Q16 17 22 19V5Q16 3 12 6V20"/></svg><b>Books<span> &amp; Monographs</span></b></a>
        </nav>
        <div className="flex-1">
          {children}
        </div>
        <Footer />
        <Toaster />
      </AuthProvider>
      </body>
    </html>
  );
}
