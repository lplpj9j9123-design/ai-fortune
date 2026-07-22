import "@fontsource/lxgw-wenkai-tc";
import type { Metadata } from "next";
import { Noto_Serif_TC } from "next/font/google";
import "./globals.css";

const notoSerif = Noto_Serif_TC({
  variable: "--font-noto-serif",
  subsets: ["latin"],
  weight: ["400", "500", "700", "900"],
});



export const metadata: Metadata = {
  title: "AI 天機 — 揭開你的命運",
  description: "輸入出生資訊，以 AI 玄學智慧為你測算命運。",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
    lang="zh-TW"
    className={`${notoSerif.variable} h-full antialiased`}
  >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
