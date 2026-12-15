import type { Turn } from "./ragEngine";

export const chatKey = "cv-quest.chat.v1";

// Old conversations remain readable. Discard legacy excerpts when restoring them.
export function readChat(): Turn[] {
  try {
    const data = JSON.parse(localStorage.getItem(chatKey) ?? "[]");
    return Array.isArray(data) ? data.filter(t =>
      typeof t?.question === "string" && typeof t.text === "string" &&
      (t.lang === "es" || t.lang === "en")
    ).map(({ question, text, lang, topic, detail }) => ({
      question, text, lang, topic: typeof topic === "string" ? topic : undefined, detail: detail === true
    })) : [];
  } catch {
    return [];
  }
}

export function saveChat(turns: Turn[]) {
  try {
    if (turns.length) localStorage.setItem(chatKey, JSON.stringify(turns));
    else localStorage.removeItem(chatKey);
    return true;
  } catch {
    return false;
  }
}
