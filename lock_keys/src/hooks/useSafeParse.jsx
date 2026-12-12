export default function safeParse(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback; // handles both null and ""
    return JSON.parse(raw);
  } catch {
    return fallback;
  }
}