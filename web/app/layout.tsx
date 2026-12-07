import type { Metadata } from "next";
import { Inter, Lora, Noto_Sans_Devanagari } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
});

const lora = Lora({
  variable: "--font-serif",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const notoDevanagari = Noto_Sans_Devanagari({
  variable: "--font-devanagari",
  subsets: ["devanagari"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "GitaDeep — The Bhagavad Gītā, read, listened to, practiced",
  description:
    "Seven hundred verses, one at a time. A quiet daily practice with the Bhagavad Gītā — read, listen, and understand, in your own rhythm. Free, ad-free, and local-first.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${lora.variable} ${notoDevanagari.variable} h-full`}
    >
      <body className="min-h-full flex flex-col bg-[#FBF3E6] text-[#3A1A0F] selection:bg-[#F3DDBA] selection:text-[#3A1A0F]">
        {children}
      </body>
    </html>
  );
}
