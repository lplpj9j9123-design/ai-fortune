import OpenAI from "openai";
import { NextResponse } from "next/server";
import type { FortuneRequest, FortuneResponse } from "@/app/lib/fortune-types";

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as FortuneRequest;

    if (!body.name?.trim()) {
      return NextResponse.json({ error: "姓名不能為空" }, { status: 400 });
    }

    const prompt = `
你是一位資深八字命理師，擅長分析八字、五行、流年與人生運勢。

請依照以下資料進行分析：

姓名：${body.name}
性別：${body.gender}
出生日期：${body.birthDate}
出生時間：${body.birthTime}
問題：${body.question || "無"}

請注意：

1. 你只能回傳合法 JSON。

禁止輸出：
- json 程式碼區塊
- Markdown
- 說明文字
- 註解

若不知道內容，也必須填入合理字串，不可省略任何欄位。
請注意：

1. 只能回傳合法 JSON。
2. 禁止輸出 Markdown。
3. 禁止輸出 JSON 程式碼區塊。
4. 禁止任何解釋文字。
5. 所有欄位都必須有值，不可省略。
6. luckyNumber 必須為字串，例如 "8"。
7. personalityScore、careerScore、wealthScore、loveScore、healthScore 必須為 0~100 的整數。
8. wuxing 五項（金、木、水、火、土）皆須為 0~100 的整數，五項數值加總必須等於 100。
9. dominantElement 必須是五行數值最高的一項。
10. personality、career、wealth、love、health、yearlyFortune 每個欄位至少 150 字。
11. advice 請回傳五點建議，每一點以換行分隔，不要自行加入重複編號。
12. overallComment 必須用 50~100 字總結整體命盤。
13. JSON 必須可以直接 JSON.parse()，不可有任何多餘內容。
14. masterSpeech 必須用第一人稱命理師口吻說話。
15. 長度約150~250字。
16. 開頭必須稱呼「命主 ${body.name}」。
17. 語氣要神秘、沉穩、有古風，但要自然，不要過度浮誇。

JSON 格式如下：

{
  "bazi":"甲子年 丙寅月 戊辰日 庚申時",

  "wuxing":{
    "金":20,
    "木":25,
    "水":15,
    "火":30,
    "土":10
  },

  "dominantElement":"火",

  "personality":"請詳細分析命主性格、優點、缺點與適合的相處方式，至少150字。",

  "career":"請分析適合的工作、創業、發展方向與事業運勢，至少150字。",

  "wealth":"請分析正財、偏財、投資理財與財運，至少150字。",

  "love":"請分析感情、婚姻、桃花、人際互動，至少150字。",

  "health":"請分析身體健康、壓力、生活習慣需要注意事項，至少150字。",

  "personalityScore":90,
  "careerScore":85,
  "wealthScore":78,
  "loveScore":72,
  "healthScore":88,
"masterSpeech": "命主 XXX，我已推演你的命盤……",
  "overallComment":"請用50~100字總結整體命盤特色。",

  "yearlyFortune":"請分析今年整體流年、事業、財運、感情與健康，至少150字。",

  "advice":"請給命主5點具體且可執行的人生建議。",

  "luckyColor":"紅色",

  "luckyNumber":"8"
  "masterSpeech":"命主XXX，我已推演你的命盤。從八字來看……",
}
`;

    const completion = await openai.chat.completions.create({
      model: "gpt-5-nano",
      messages: [
        {
          role: "system",
          content: "你是一位專業八字命理分析師。",
        },
        {
          role: "user",
          content: prompt,
        },
      ],
      response_format: {
        type: "json_object",
      },
    });

    const content = completion.choices[0].message.content;

    if (!content) {
      throw new Error("OpenAI 沒有回傳內容");
    }
    
    const ai = JSON.parse(content);

    const result = {
      wealth: ai.wealth ?? "",
      health: ai.health ?? "",
      personalityScore: ai.personalityScore ?? 0,
  careerScore: ai.careerScore ?? 0,
  wealthScore: ai.wealthScore ?? 0,
  loveScore: ai.loveScore ?? 0,
  healthScore: ai.healthScore ?? 0,
  overallComment: ai.overallComment ?? "",
  masterSpeech: ai.masterSpeech ?? "",
      name: body.name,
      gender: body.gender,
      birthDate: body.birthDate,
      birthTime: body.birthTime,
      question: body.question,
      bazi: ai.bazi ?? "",
      wuxing:
  ai.wuxing ?? {
    金: 0,
    木: 0,
    水: 0,
    火: 0,
    土: 0,
  },
      dominantElement: ai.dominantElement ?? "",
      personality: ai.personality ?? "",
      career: ai.career ?? "",
      love: ai.love ?? "",
      yearlyFortune: ai.yearlyFortune ?? "",
      advice: ai.advice ?? "",
      luckyColor: ai.luckyColor ?? "",
      luckyNumber: String(ai.luckyNumber ?? ""),
    };

    return NextResponse.json(result);
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      {
        error: "AI 分析失敗",
      },
      {
        status: 500,
      }
    );
  }
}