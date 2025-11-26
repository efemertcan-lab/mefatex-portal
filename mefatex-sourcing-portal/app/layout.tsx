import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";
import LayoutSidebar from "@/components/LayoutSidebar";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const playfair = Playfair_Display({ subsets: ["latin"], variable: "--font-playfair" });

export const metadata: Metadata = {
  title: "Mefatex Sourcing Portal",
  description: "Premium Textile Sourcing",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} ${playfair.variable} font-sans min-h-screen flex flex-col`}>
        {/* Header */}
        <header className="h-20 bg-white border-b border-slate-200 sticky top-0 z-50 flex items-center justify-between px-6 md:px-12 shadow-sm">
          <div className="flex flex-col">
            <h1 className="text-2xl font-bold text-[#1D3557] tracking-tight font-serif">
              Mefatex
            </h1>
            <span className="text-[10px] uppercase tracking-[0.2em] text-slate-400">
              Premium Sourcing Portal
            </span>
          </div>
          <div className="flex items-center gap-4">
            <button className="text-xs font-bold text-[#1D3557] bg-slate-100 px-3 py-1 rounded-full hover:bg-slate-200 transition-colors">
              EN
            </button>
            <span className="text-slate-300">|</span>
            <button className="text-xs font-bold text-slate-400 hover:text-[#1D3557] transition-colors">
              DE
            </button>
          </div>
        </header>

        {/* Main Layout */}
        <div className="flex flex-col md:flex-row flex-1 max-w-[1600px] mx-auto w-full">
          <LayoutSidebar />

          <main className="flex-1 p-6 md:p-12 overflow-y-auto">
            {children}
          </main>
        </div>
      </body>
    </html>
  );
}
