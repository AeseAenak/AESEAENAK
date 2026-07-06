import type { Metadata } from "next";
import { Playfair_Display, Cormorant_Garamond, Inter, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
  style: ["normal", "italic"],
  display: "swap",
});

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  style: ["normal", "italic"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "LUMIÈRE — Interschool Film Festival · MMXXV",
  description:
    "Enter the theatre. LUMIÈRE Interschool Film Festival gathers the boldest student voices from across the nation — an immersive cinematic experience where every frame tells a story.",
  keywords: [
    "LUMIÈRE",
    "Interschool Film Festival",
    "Student Film Festival",
    "Cinema",
    "Short Films",
    "Film Competition",
  ],
  authors: [{ name: "LUMIÈRE Festival" }],
  icons: { icon: "https://z-cdn.chatglm.cn/z-ai/static/logo.svg" },
  openGraph: {
    title: "LUMIÈRE — Interschool Film Festival",
    description: "Every frame tells a story. Enter the theatre.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning className="dark">
      <body
        className={`${playfair.variable} ${cormorant.variable} ${inter.variable} ${geistMono.variable} cinema-root`}
      >
        {children}
        <Toaster />
      </body>
    </html>
  );
}
