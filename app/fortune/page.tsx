import Link from "next/link";
import type { Metadata } from "next";
import MysticalBackground from "../components/MysticalBackground";
import ScrollCard from "../components/ScrollCard";
import FortuneForm from "../components/fortune/FortuneForm";

export const metadata: Metadata = {
  title: "開始測算 — AI 天機",
  description: "輸入出生資訊，以 AI 玄學智慧為你測算命運。",
};

export default function FortunePage() {
  return (
    <MysticalBackground>
      <main className="relative z-10 flex min-h-screen flex-col items-center justify-center py-12">
        <ScrollCard variant="form">
          <div className="mb-6 text-center">
            <Link
              href="/"
              className="mb-4 inline-block text-xs tracking-[0.4em] text-[#8b6914]/60 transition-colors hover:text-[#8b6914]"
            >
              ← 返回首頁
            </Link>

            <h1 className="font-display text-3xl tracking-[0.3em] text-transparent sm:text-4xl bg-gradient-to-b from-[#f5e6a0] via-[#d4af37] to-[#a08030] bg-clip-text">
              開始測算
            </h1>

            <div className="my-4 flex items-center justify-center gap-3">
              <span className="h-px w-10 bg-gradient-to-r from-transparent to-[#b8942e]/60" />
              <span className="text-sm text-[#8b0000]">☯</span>
              <span className="h-px w-10 bg-gradient-to-l from-transparent to-[#b8942e]/60" />
            </div>

            <p className="text-sm tracking-wide text-[#7a5c1e]">
              請填寫以下資訊，開啟命運之門
            </p>
          </div>

          <FortuneForm />
        </ScrollCard>
      </main>
    </MysticalBackground>
  );
}
