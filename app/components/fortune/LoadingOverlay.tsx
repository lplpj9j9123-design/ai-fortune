"use client";

import { useEffect, useState } from "react";

const STEPS = [
  "正在推演命盤...",
  "正在排八字...",
  "正在分析五行...",
  "正在推演流年...",
] as const;

const STEP_DURATION_MS = 750;

type LoadingOverlayProps = {
  onComplete: () => void;
};

export default function LoadingOverlay({ onComplete }: LoadingOverlayProps) {
  const [stepIndex, setStepIndex] = useState(0);

  useEffect(() => {
    if (stepIndex >= STEPS.length - 1) {
      const timer = setTimeout(onComplete, STEP_DURATION_MS);
      return () => clearTimeout(timer);
    }

    const timer = setTimeout(
      () => setStepIndex((prev) => prev + 1),
      STEP_DURATION_MS,
    );
    return () => clearTimeout(timer);
  }, [stepIndex, onComplete]);

  return (
    <div className="loading-overlay fixed inset-0 z-50 flex items-center justify-center">
      <div className="flex flex-col items-center gap-6 px-6 text-center">
        <div className="loading-yinyang text-5xl text-[#d4af37] sm:text-6xl">
          ☯
        </div>

        <p className="font-display text-xl tracking-[0.3em] text-[#f5e6a0] sm:text-2xl">
          {STEPS[stepIndex]}
        </p>

        <div className="flex gap-2">
          {STEPS.map((_, i) => (
            <span
              key={i}
              className={`h-1.5 w-6 rounded-full transition-all duration-500 ${
                i <= stepIndex ? "bg-[#d4af37]" : "bg-[#d4af37]/20"
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
