export const LAUNCH = Date.parse("2026-12-07T17:00:00Z");
export const EARLY_END = Date.parse("2026-12-10T21:00:00Z");
export const BOT_LINK = "https://t.me/uranianetsagent";
export const PAY_29 = "https://secure.wayforpay.com/button/bb15a2120f412";
export const PAY_39 = "https://secure.wayforpay.com/button/b1210ae0901dc";
export type Phase = "A" | "B" | "C";
export function getPhase(now: number): Phase {
  if (now < LAUNCH) return "A";
  if (now < EARLY_END) return "B";
  return "C";
}
export function payLink(p: Phase) {
  return p === "A" ? BOT_LINK : p === "B" ? PAY_29 : PAY_39;
}
export function countdown(ms: number) {
  const s = Math.max(0, Math.floor(ms / 1000));
  return { d: Math.floor(s / 86400), h: Math.floor((s % 86400) / 3600), m: Math.floor((s % 3600) / 60), s: s % 60 };
}
