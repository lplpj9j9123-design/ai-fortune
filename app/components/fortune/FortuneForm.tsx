"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import LoadingOverlay from "./LoadingOverlay";
import FormField from "./FormField";
import {
  FORTUNE_RESULT_KEY,
  type FortuneRequest,
} from "@/app/lib/fortune-types";

export default function FortuneForm() {
  const router = useRouter();

  const [loading, setLoading] = useState(false);

  const [form, setForm] = useState<FortuneRequest>({
    name: "",
    gender: "male",
    birthDate: "",
    birthTime: "",
    question: "",
  });

  const update = (key: keyof FortuneRequest, value: string) => {
    setForm((prev) => ({
      ...prev,
      [key]: value,
    }));
  };

  const handleComplete = async () => {
    try {
      const res = await fetch("/api/fortune", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(form),
      });

      if (!res.ok) {
        throw new Error("AI 分析失敗");
      }

      const result = await res.json();

      sessionStorage.setItem(
        FORTUNE_RESULT_KEY,
        JSON.stringify(result)
      );

      router.push("/result");
    } catch (e) {
      alert("AI 分析失敗");
      console.error(e);
      setLoading(false);
    }
  };
  return (
    <>
      {loading && <LoadingOverlay onComplete={handleComplete} />}

      <div className="mx-auto flex w-full max-w-2xl flex-col gap-8">

        <FormField
          label="姓名"
          htmlFor="name"
          required
        >
          <input
            id="name"
            type="text"
            value={form.name}
            onChange={(e) => update("name", e.target.value)}
            className="rounded-xl border border-[#b78d2d] bg-[#1b140d] px-4 py-3 text-white outline-none"
            placeholder="請輸入姓名"
          />
        </FormField>

        <FormField
          label="性別"
          htmlFor="gender"
        >
          <select
            id="gender"
            value={form.gender}
            onChange={(e) => update("gender", e.target.value)}
            className="rounded-xl border border-[#b78d2d] bg-[#1b140d] px-4 py-3 text-white outline-none"
          >
            <option value="male">男</option>
            <option value="female">女</option>
          </select>
        </FormField>

        <FormField
          label="出生日期"
          htmlFor="birthDate"
          required
        >
          <input
            id="birthDate"
            type="date"
            value={form.birthDate}
            onChange={(e) => update("birthDate", e.target.value)}
            className="rounded-xl border border-[#b78d2d] bg-[#1b140d] px-4 py-3 text-white outline-none"
          />
        </FormField>

        <FormField
          label="出生時間"
          htmlFor="birthTime"
        >
          <input
            id="birthTime"
            type="time"
            value={form.birthTime}
            onChange={(e) => update("birthTime", e.target.value)}
            className="rounded-xl border border-[#b78d2d] bg-[#1b140d] px-4 py-3 text-white outline-none"
          />
        </FormField>

        <FormField
          label="想詢問的問題"
          htmlFor="question"
        >
          <textarea
            id="question"
            rows={5}
            value={form.question}
            onChange={(e) => update("question", e.target.value)}
            className="rounded-xl border border-[#b78d2d] bg-[#1b140d] px-4 py-3 text-white outline-none"
            placeholder="例如：今年事業如何？適合創業嗎？"
          />
        </FormField>

        <button
          onClick={() => setLoading(true)}
          disabled={loading}
          className="rounded-xl bg-[#d4af37] py-4 text-lg font-bold text-black transition hover:opacity-90 disabled:opacity-60"
        >
          開始 AI 命理分析
        </button>

      </div>
    </>
  );
}