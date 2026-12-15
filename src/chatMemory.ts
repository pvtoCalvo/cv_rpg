import type { Turn } from "./ragEngine";

export const chatKey = "cv-quest.chat.v1";

// Only the display history and cited CV facts are stored. The runtime rebuilds
// its evidence from the current CV every time the models are loaded.
export function readChat(): Turn[] {
  try {
    const data = JSON.parse(localStorage.getItem(chatKey) ?? "[]");
    return Array.isArray(data) ? data.filter(t =>
      typeof t?.question === "string" && typeof t.text === "string" &&
      (t.lang === "es" || t.lang === "en") && Array.isArray(t.sources) &&
      t.sources.every((s: Turn["sources"][number]) => typeof s?.title === "string" &&
        Array.isArray(s.facts) && s.facts.every(f => typeof f === "string"))
    ) : [];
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
