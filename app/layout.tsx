import type { Metadata } from "next";
import { Geist, Great_Vibes, Noto_Sans_JP, Noto_Serif_JP } from "next/font/google";
import "./globals.css";
import { NewsBar } from "@/components/news-bar";
import { SiteChrome } from "@/components/site-chrome";
import { SiteFooter } from "@/components/site-footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

/** 和文・「居酒屋 GEN」など：上品なセリフ（Google Fonts: Noto Serif JP） */
const notoSerifJP = Noto_Serif_JP({
  subsets: ["latin"],
  weight: ["400", "600", "700"],
  variable: "--font-noto-serif-jp",
  display: "swap",
});

/** サブコピー・左上ロゴなど：ゴシック体（Google Fonts: Noto Sans JP） */
const notoSansJP = Noto_Sans_JP({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  variable: "--font-noto-sans-jp",
  display: "swap",
});

/** 中央「GEN」：装飾的スクリプト（Google Fonts: Great Vibes） */
const greatVibes = Great_Vibes({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-gen-script",
  display: "swap",
});

export const metadata: Metadata = {
  title: "居酒屋 GEN",
  description: "AUTHENTIC SAKE & DISHES",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="ja"
      className={`${geistSans.variable} ${notoSerifJP.variable} ${notoSansJP.variable} ${greatVibes.variable} h-full scroll-smooth antialiased`}
    >
      <body className="min-h-full overflow-x-hidden bg-black text-zinc-50">
        <SiteChrome />
        <div className="min-h-full lg:pl-[4.5rem]">{children}</div>
        <SiteFooter />
        <NewsBar />
      </body>
    </html>
  );
}
