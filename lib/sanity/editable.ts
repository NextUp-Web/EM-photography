/* ------------------------------------------------------------------
   The words an editor may change in Sanity — and nothing else.

   Only these sections of the dictionary (lib/i18n) are exposed. The
   photographs, the layout, the code and the site's settings are never
   in Sanity. Shared by the site (to merge) and the Studio (to build its
   fields and seed its first documents).
   ------------------------------------------------------------------ */

export const EDITABLE_SECTIONS = [
  "home",
  "experience",
  "portfolio",
  "about",
  "contact",
  "form",
] as const;

/** Keys inside an editable section that stay in the code (values that are
 *  identifiers or lookups, not sentences). */
export const LOCKED_KEYS = new Set(["interests"]);

/** The Sanity document that holds a language's words. */
export const textsDocumentId = (locale: string) => `texts-${locale}`;

type Json = string | number | boolean | null | Json[] | { [key: string]: Json };

/** The editable part of a dictionary, as plain data. */
export function pickEditable(dictionary: object): Record<string, Json> {
  const source = dictionary as Record<string, Json>;
  const picked: Record<string, Json> = {};
  for (const section of EDITABLE_SECTIONS) picked[section] = strip(source[section]);
  return picked;
}

function strip(value: Json): Json {
  if (Array.isArray(value)) return value.map(strip);
  if (value && typeof value === "object") {
    const out: Record<string, Json> = {};
    for (const [key, inner] of Object.entries(value)) {
      if (!LOCKED_KEYS.has(key)) out[key] = strip(inner);
    }
    return out;
  }
  return value;
}

/**
 * Lays the editor's words over the defaults. A value is taken only when it
 * has the same shape as the default (text for text, list for list) and is
 * not empty — anything else falls back to the words in the code, so a
 * half-filled field can never break a page.
 */
export function mergeTexts<T>(defaults: T, override: unknown): T {
  if (typeof defaults === "string") {
    return (typeof override === "string" && override.trim() !== "" ? override : defaults) as T;
  }

  if (Array.isArray(defaults)) {
    if (!Array.isArray(override) || override.length === 0) return defaults;
    const sample = defaults[defaults.length - 1];
    if (typeof sample === "string") {
      const texts = override.filter((item) => typeof item === "string" && item.trim() !== "");
      return (texts.length > 0 ? texts : defaults) as T;
    }
    return override.map((item, index) =>
      mergeTexts(defaults[index] ?? sample, item),
    ) as T;
  }

  if (defaults && typeof defaults === "object") {
    const source = (override && typeof override === "object" ? override : {}) as Record<string, unknown>;
    const out: Record<string, unknown> = {};
    for (const [key, value] of Object.entries(defaults as Record<string, unknown>)) {
      out[key] = LOCKED_KEYS.has(key) ? value : mergeTexts(value, source[key]);
    }
    return out as T;
  }

  return defaults;
}
