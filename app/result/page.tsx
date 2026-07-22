"use client";
import MysticalBackground from "@/app/components/MysticalBackground";
import ScrollCard from "@/app/components/ScrollCard";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import {
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
  ResponsiveContainer,
  Tooltip,
} from "recharts";
import {
  FORTUNE_RESULT_KEY,
  type FortuneResponse,
} from "@/app/lib/fortune-types";

export default function ResultPage() {
  const router = useRouter();
  const [result, setResult] = useState<FortuneResponse | null>(null);

  useEffect(() => {
    const data = sessionStorage.getItem(FORTUNE_RESULT_KEY);

    if (!data) {
      router.replace("/fortune");
      return;
    }

    setResult(JSON.parse(data));
  }, [router]);

  if (!result) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#120d07] text-[#d4af37]">
        讀取中...
      </main>
    );
  }

  const icons: Record<string, string> = {
    性格分析: "🧠",
    事業運: "💼",
    財運: "💰",
    感情運: "❤️",
    健康運: "🏥",
    流年運勢: "📜",
    建議: "💡",
  };
  const sections = [
    ["性格分析", result.personality],
    ["事業運", result.career],
    ["財運", result.wealth],
    ["感情運", result.love],
    ["健康運", result.health],
    ["流年運勢", result.yearlyFortune],
    ["建議", result.advice],
  ];
  const score = Math.round(
    (
      result.personalityScore +
      result.careerScore +
      result.wealthScore +
      result.loveScore +
      result.healthScore
    ) / 5
  );
  console.log(result);
console.log(score);
  const wuxingColor: Record<string, string> = {
    金: "from-yellow-400 to-yellow-200",
    木: "from-green-600 to-green-300",
    水: "from-blue-600 to-cyan-300",
    火: "from-red-600 to-orange-400",
    土: "from-amber-700 to-yellow-500",
  };
  const dominantStyle: Record<
  string,
  {
    border: string;
    title: string;
    value: string;
  }
> = {
  金: {
    border: "border-yellow-400",
    title: "text-yellow-700",
    value: "text-yellow-600",
  },
  木: {
    border: "border-green-500",
    title: "text-green-700",
    value: "text-green-600",
  },
  水: {
    border: "border-blue-500",
    title: "text-blue-700",
    value: "text-blue-600",
  },
  火: {
    border: "border-red-500",
    title: "text-red-700",
    value: "text-red-600",
  },
  土: {
    border: "border-amber-600",
    title: "text-amber-700",
    value: "text-amber-600",
  },
};
const radarData = [
  { subject: "性格", value: result.personalityScore },
  { subject: "事業", value: result.careerScore },
  { subject: "財運", value: result.wealthScore },
  { subject: "感情", value: result.loveScore },
  { subject: "健康", value: result.healthScore },
];
  return (
    <MysticalBackground>
      <main className="relative z-10 min-h-screen px-6 py-10 text-[#f8edd0]">
      <div className="mx-auto max-w-7xl">

      <ScrollCard variant="form">

<div className="space-y-8">

  <div className="mb-12 text-center">

<div className="text-5xl text-[#b8860b]">
  ☯
</div>

<h1
  className="
    font-wenkai
    mt-4
    text-7xl
    font-normal
    text-[#7b4b00]
  "
>
  藏鏡人
</h1>

<div className="mx-auto mt-6 h-px w-52 bg-gradient-to-r from-transparent via-[#c9a23a] to-transparent" />

<p className="mt-5 text-2xl tracking-[0.6em] text-[#a57414]">
  命 理 寶 鑑
</p>

<div className="mx-auto mt-6 h-px w-40 bg-gradient-to-r from-transparent via-[#c9a23a] to-transparent" />

<div className="mt-8">
  <p className="text-sm tracking-[0.5em] text-[#9f7a2d]">
    命 主
  </p>
  
  <h2 className="mt-2 text-4xl font-semibold text-[#5c3a00]">
    {result.name}
  </h2>
  <p className="mt-4 text-[#8b5a00] italic tracking-[0.3em]">
  天命有數・順勢而行
</p>
</div>

</div>

{/* Hero 資訊卡 */}
<div className="grid grid-cols-2 gap-4 mb-8">

<div
  className={`flex min-h-[150px] flex-col rounded-2xl border bg-[#fff8e8]/20 p-5 backdrop-blur ${
    dominantStyle[result.dominantElement]?.border ?? "border-[#b88a2f]"
  }`}
>
<p
  className={`text-sm ${
    dominantStyle[result.dominantElement]?.title ?? "text-[#4d2d00]"
  }`}
>☯ 八字</p>
    <p className="mt-2 text-lg font-semibold text-[#4d2d00]">
      {result.bazi}
    </p>
  </div>

  <div
  className={`flex min-h-[150px] flex-col rounded-2xl border bg-[#fff8e8]/20 p-5 backdrop-blur ${
    dominantStyle[result.dominantElement]?.border ?? "border-[#b88a2f]"
  }`}
>
<p
  className={`text-sm ${
    dominantStyle[result.dominantElement]?.title ?? "text-[#8b5a00]"
  }`}
>
  🔥 五行主元素
</p>
<p
  className={`mt-2 text-3xl font-bold ${
    dominantStyle[result.dominantElement]?.value ?? "text-[#4d2d00]"
  }`}
>
  {result.dominantElement}
</p>
  </div>



  <div
  className={`flex min-h-[150px] flex-col rounded-2xl border bg-[#fff8e8]/20 p-5 backdrop-blur ${
    dominantStyle[result.dominantElement]?.border ?? "border-[#b88a2f]"
  }`}
>
<p
  className={`text-sm ${
    dominantStyle[result.dominantElement]?.title ?? "text-[#8b5a00]"
  }`}
>🎨 幸運色</p>
    <p className="mt-2 text-xl font-semibold text-[#4d2d00]">
      {result.luckyColor}
    </p>
  </div>

  <div className={`flex min-h-[150px] flex-col rounded-2xl border bg-[#fff8e8]/20 p-5 backdrop-blur ${
  dominantStyle[result.dominantElement]?.border ?? "border-[#b88a2f]"
}`}>
    <p className={`text-sm ${
  dominantStyle[result.dominantElement]?.title ?? "text-[#8b5a00]"
}`}>🔢 幸運數字</p>
    <p className="mt-2 text-xl font-semibold text-[#4d2d00]">
      {result.luckyNumber}
    </p>
  </div>

</div>
<div className="mb-8 rounded-3xl border border-[#b88a2f] bg-[#fff8e8]/15 p-8 text-center backdrop-blur">
  <p className="text-sm tracking-[0.4em] text-[#8b5a00]">
    ⭐ 命盤評級
  </p>

  <div className="mt-4 text-6xl font-bold text-[#b8860b]">
    {score >= 90
      ? "S"
      : score >= 80
      ? "A"
      : score >= 70
      ? "B"
      : score >= 60
      ? "C"
      : "D"}
  </div>

  <p className="mt-3 text-3xl font-semibold text-[#5c3a00]">
    {score} / 100
  </p>

  <div className="mx-auto mt-6 h-3 w-full max-w-lg overflow-hidden rounded-full bg-[#d8c7a0]">
    <div
      className="h-full rounded-full bg-gradient-to-r from-[#b8860b] to-[#f0d36b] transition-all duration-700"
      style={{ width: `${score}%` }}
    />
  </div>
</div>
<div className="mb-8 rounded-3xl border border-[#b88a2f] bg-[#fff8e8]/10 p-8 backdrop-blur">
  <h2 className="mb-4 text-center text-2xl font-bold text-[#7b4b00]">
    📜 命盤總評
  </h2>


  <div className="mx-auto mb-6 h-px w-40 bg-gradient-to-r from-transparent via-[#d4af37] to-transparent" />

  <p className="mx-auto max-w-3xl whitespace-pre-wrap text-center text-xl leading-10 text-[#5c3a00]">
  {result.overallComment}
</p>
</div>
<div className="mb-8 rounded-3xl border border-[#b88a2f] bg-[#fff8e8]/10 p-8 backdrop-blur">
  <h2 className="mb-6 text-center text-2xl font-bold text-[#7b4b00]">
    📊 命盤能力分析
  </h2>
  <div className="mb-10 h-[420px]">
  <ResponsiveContainer width="100%" height="100%">
    <RadarChart data={radarData}>
    <PolarGrid stroke="#c79b2b" />

      <PolarAngleAxis
        dataKey="subject"
        tick={{ fill: "#7b4b00", fontSize: 16 }}
      />

      <PolarRadiusAxis
        domain={[0, 100]}
        tick={{ fill: "#8b5a00", fontSize: 12 }}
      />
  <Tooltip />
<Radar
  dataKey="value"
  stroke="#c58b00"
  strokeWidth={3}
  fill="#d4af37"
  fillOpacity={0.55}
/>
    </RadarChart>
  </ResponsiveContainer>
</div>

  <div className="space-y-6">
    {[
      {
        label: "🧠 性格",
        score: result.personalityScore,
        color: "from-violet-500 to-fuchsia-400",
      },
      {
        label: "💼 事業",
        score: result.careerScore,
        color: "from-blue-500 to-cyan-400",
      },
      {
        label: "💰 財運",
        score: result.wealthScore,
        color: "from-yellow-500 to-amber-400",
      },
      {
        label: "❤️ 感情",
        score: result.loveScore,
        color: "from-pink-500 to-rose-400",
      },
      {
        label: "🏥 健康",
        score: result.healthScore,
        color: "from-green-500 to-emerald-400",
      },
    ].map((item) => (
      <div key={item.label}>
        <div className="mb-2 flex items-center justify-between">
          <span className="font-medium text-[#5c3a00]">
            {item.label}
          </span>

          <span className="font-bold text-[#7b4b00]">
            {item.score} / 100
          </span>
        </div>

        <div className="h-4 overflow-hidden rounded-full bg-[#d8c7a0]">
          <div
            className={`h-full rounded-full bg-gradient-to-r ${item.color} transition-all duration-700`}
            style={{
              width: `${item.score}%`,
            }}
          />
        </div>
      </div>
    ))}
  </div>
</div>
<div className="flex min-h-[150px] flex-col rounded-2xl border border-[#b88a2f] bg-[#fff8e8]/20 p-5 backdrop-blur">
  <h2 className="mb-6 text-2xl font-bold text-[#7b4b00]">
    ☯ 五行能量
  </h2>

  {Object.entries(result.wuxing).map(([element, value]) => (
    <div key={element} className="mb-5">
      <div className="mb-2 flex justify-between text-[#5c3a00]">
      <span>
  {{
    金: "🪙 金",
    木: "🌳 木",
    水: "💧 水",
    火: "🔥 火",
    土: "🪨 土",
  }[element] ?? element}
</span>
        <span>{value}</span>
      </div>

      <div className="h-3 overflow-hidden rounded-full bg-[#d8c7a0]">
      <div
  className={`h-full rounded-full bg-gradient-to-r transition-all duration-700 ${wuxingColor[element]}`}
  style={{
    width: `${value}%`,
  }}
/>
      </div>
    </div>
  ))}
</div>

<div className="space-y-6"></div>

<div className="space-y-6">
  {sections.map(([title, content]) => (
            <section
            key={title}
            className="
              rounded-3xl
              border
              border-[#8c6a1c]/70
              bg-[#24180f]/85
              p-6
              backdrop-blur
              transition-all
              duration-300
              hover:-translate-y-1
              hover:border-[#d4af37]
              hover:shadow-[0_0_25px_rgba(212,175,55,0.25)]
            "
          >
            <h2 className="mb-3 flex items-center gap-3 text-xl font-bold text-[#d4af37]">
  <span className="text-2xl">
    {icons[title] ?? "✨"}
  </span>

  {title}
</h2>
<div className="mb-4 mt-2 h-px bg-gradient-to-r from-[#d4af37] via-[#f6d97a] to-transparent" />

{title === "建議" ? (
  <ol className="list-decimal space-y-3 pl-8 leading-8 marker:font-bold marker:text-[#d4af37]">
    {String(content)
      .split("\n")
      .filter((item) => item.trim())
      .map((item, index) => (
        <li key={index}>
          {item.replace(/^\d+\.\s*/, "")}
        </li>
      ))}
  </ol>
) : (
  <p className="whitespace-pre-wrap leading-8">
    {content}
  </p>
)}
            </section>
          ))}
        </div>
        </div>



<div className="mb-10 rounded-3xl border border-[#b88a2f] bg-[#fff8e8]/10 p-6 backdrop-blur">

        <div className="mt-10 flex justify-center">
          <button
            onClick={() => router.push("/fortune")}
            className="rounded-xl bg-[#d4af37] px-8 py-3 font-bold text-black transition hover:opacity-90"
          >
            再測一次
          </button>
        </div>

        </div>

      </ScrollCard>

    </div>

      </main>
    </MysticalBackground>
  );
}