import type { Metadata } from "next";
import { Playfair_Display, Cormorant_Garamond, Inter, Geist_Mono, Dancing_Script } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";
import { Analytics } from "@vercel/analytics/next";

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

const dancingScript = Dancing_Script({
  variable: "--font-script",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Ae se Aenak — Interschool Film Festival · Edition 2.0",
  description:
    "Enter the theatre. Ae se Aenak Interschool Film Festival gathers the boldest student voices from across the nation — an immersive cinematic experience where every frame tells a story.",
  keywords: [
    "Ae se Aenak",
    "Interschool Film Festival",
    "Student Film Festival",
    "Cinema",
    "Short Films",
    "Film Competition",
  ],
  authors: [{ name: "Ae se Aenak Festival" }],
  icons: { icon: "https://z-cdn.chatglm.cn/z-ai/static/logo.svg" },
  openGraph: {
    title: "Ae se Aenak — Interschool Film Festival",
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
        className={`${playfair.variable} ${cormorant.variable} ${inter.variable} ${geistMono.variable} ${dancingScript.variable} cinema-root`}
      >
        {children}
        <Toaster />
        <Analytics />
      </body>
    </html>
  );
}
