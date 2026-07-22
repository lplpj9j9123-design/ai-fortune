export type Gender = "male" | "female";

export type FortuneRequest = {
  name: string;
  gender: Gender;
  birthDate: string;
  birthTime: string;
  question?: string;

};

export type WuxingBalance = {
  金: number;
  木: number;
  水: number;
  火: number;
  土: number;
};

export type FortuneResponse = {
  name: string;
  gender: Gender;
  birthDate: string;
  birthTime: string;
  question?: string;
  bazi: string;
  wuxing: WuxingBalance;
  dominantElement: string;
  personality: string;
  career: string;
  love: string;
  yearlyFortune: string;
  advice: string;
  luckyColor: string;
  luckyNumber: string;
  wealth: string;
  health: string;
};

export const FORTUNE_RESULT_KEY = "fortune-result";
