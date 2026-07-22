import Link from "next/link";
import MysticalBackground from "./components/MysticalBackground";
import ScrollCard from "./components/ScrollCard";

export default function Home() {
  return (
    <MysticalBackground>
      <main className="relative z-10 flex min-h-screen flex-col items-center justify-center py-16">
        <ScrollCard variant="hero">
          <p className="mb-3 text-xs tracking-[0.5em] text-[#8b6914]/80 uppercase">
            天機不可洩 · 命運自有數
          </p>

          <h1 className="font-display text-5xl leading-tight tracking-widest text-transparent sm:text-6xl md:text-7xl bg-gradient-to-b from-[#f5e6a0] via-[#d4af37] to-[#a08030] bg-clip-text drop-shadow-[0_0_30px_rgba(212,175,55,0.4)]">
            AI 天機
          </h1>

          <div className="my-5 flex items-center gap-4">
            <span className="h-px w-12 bg-gradient-to-r from-transparent to-[#b8942e]/60" />
            <span className="text-[#8b0000] text-lg">☯</span>
            <span className="h-px w-12 bg-gradient-to-l from-transparent to-[#b8942e]/60" />
          </div>

          <p className="max-w-sm text-center text-base leading-relaxed tracking-wide text-[#7a5c1e] sm:text-lg [text-shadow:0_1px_2px_rgba(255,255,255,0.3)]">
            輸入出生資訊，揭開你的命運。
          </p>

          <Link
            href="/fortune"
            className="glow-button group relative mt-10 inline-block overflow-hidden rounded-sm px-14 py-4 text-lg font-medium tracking-[0.3em] text-[#f5e6c8] transition-transform duration-300 hover:scale-[1.03] active:scale-[0.98]"
          >
            <span className="relative z-10">開始測算</span>
          </Link>

          <p className="mt-8 text-xs tracking-widest text-[#8b6914]/50">
            千年玄學 × 現代智慧
          </p>
        </ScrollCard>
      </main>
    </MysticalBackground>
  );
}
