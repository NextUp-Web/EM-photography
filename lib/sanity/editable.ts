/* ------------------------------------------------------------------
   Merging the editor's words into the site.

   Sanity holds one document with every text as a pair { en, fr }. The
   site picks its language out of each pair and lays it over the words in
   the code. A value is taken only when it has the same shape as the
   default and is not empty — anything else falls back to the code, so a
   half-filled field can never break a page.
   ------------------------------------------------------------------ */

/** The one Sanity document that holds every word and every text style. */
export const TEXTS_DOCUMENT_ID = "site-texts";

/** The story slugs become field names: "i-and-e" → "i_and_e". */
export const storyKey = (slug: string) => slug.replace(/-/g, "_");

type Anything = unknown;

const isPair = (value: Anything): value is Record<string, unknown> => {
  if (!value || typeof value !== "object" || Array.isArray(value)) return false;
  const keys = Object.keys(value).filter((k) => !k.startsWith("_") && k !== "history" && k !== "hidden");
  return keys.length > 0 && keys.every((k) => k === "en" || k === "fr");
};

/** The document seen in one language: every { en, fr } pair becomes its text. */
export function localeView(value: Anything, locale: string): Anything {
  if (Array.isArray(value)) return value.map((item) => localeView(item, locale));
  if (isPair(value)) return value[locale];
  if (value && typeof value === "object") {
    const out: Record<string, unknown> = {};
    for (const [key, inner] of Object.entries(value)) {
      if (!key.startsWith("_")) out[key] = localeView(inner, locale);
    }
    return out;
  }
  return value;
}

export function mergeTexts<T>(defaults: T, override: unknown): T {
  if (typeof defaults === "string") {
    return (typeof override === "string" && override.trim() !== "" ? override : defaults) as T;
  }

  if (Array.isArray(defaults)) {
    /* a list of blocks is edited as { i0: {…}, i1: {…} } — one entry per position */
    if (override && typeof override === "object" && !Array.isArray(override)) {
      const byPosition = override as Record<string, unknown>;
      return defaults.map((item, index) => mergeTexts(item, byPosition[`i${index}`])) as T;
    }
    if (!Array.isArray(override) || override.length === 0) return defaults;
    const sample = defaults[defaults.length - 1];
    if (typeof sample === "string") {
      const texts = override.filter((item) => typeof item === "string" && item.trim() !== "");
      return (texts.length > 0 ? texts : defaults) as T;
    }
    return override.map((item, index) => mergeTexts(defaults[index] ?? sample, item)) as T;
  }

  if (defaults && typeof defaults === "object") {
    const source = (override && typeof override === "object" ? override : {}) as Record<string, unknown>;
    const out: Record<string, unknown> = {};
    for (const [key, value] of Object.entries(defaults as Record<string, unknown>)) {
      out[key] = mergeTexts(value, source[key]);
    }
    return out as T;
  }

  return defaults;
}

/** The photograph descriptions the editor changed, in one language: English text → its text. */
export function altOverrides(list: unknown, locale: string): Record<string, string> {
  const out: Record<string, string> = {};
  if (!Array.isArray(list)) return out;
  for (const item of list as Record<string, unknown>[]) {
    const source = item?.source;
    const text = item?.[locale];
    if (typeof source !== "string" || typeof text !== "string" || text.trim() === "") continue;
    if (locale === "en" && text === source) continue;
    out[source] = text;
  }
  return out;
}
