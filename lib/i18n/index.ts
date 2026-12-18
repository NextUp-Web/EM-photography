import type { Photo } from "@/lib/data";
import { COLLECTIONS } from "@/lib/data";
import { en } from "./en";
import { fr } from "./fr";
import type { Locale } from "./config";
import { fetchTexts } from "@/lib/sanity/fetch";
import { altOverrides, localeView, mergeTexts, storyKey } from "@/lib/sanity/editable";

export * from "./config";
export type { Dictionary } from "./en";

const DICTIONARIES = { en, fr };

/** The stories' name, place, date and opening — the code's words, in a language. */
function storyDefaults(locale: Locale) {
  const out: Record<string, { name: string; place: string; date: string; intro: string }> = {};
  for (const c of COLLECTIONS) {
    const own = (locale === "fr" ? fr.collections[c.slug] : undefined) ?? {};
    out[c.slug] = {
      name: c.name,
      place: own.place ?? c.place,
      date: own.date ?? c.date ?? "",
      intro: own.intro ?? c.intro ?? "",
    };
  }
  return out;
}

/**
 * The site's words in a language: the dictionary in the code, with the
 * editor's changes from Sanity laid over it — every sentence, label,
 * button, story and photograph description.
 */
export async function getDictionary(locale: Locale): Promise<typeof en> {
  const base = { ...DICTIONARIES[locale], collections: storyDefaults(locale) } as typeof en;
  const doc = await fetchTexts();
  if (!doc) return base;

  const view = localeView(doc, locale) as Record<string, unknown>;
  const merged = mergeTexts(base, view) as typeof en;

  const stories: Record<string, unknown> = {};
  const edited = (view.stories ?? {}) as Record<string, unknown>;
  for (const c of COLLECTIONS) {
    stories[c.slug] = mergeTexts(base.collections[c.slug], edited[storyKey(c.slug)]);
  }

  return {
    ...merged,
    collections: stories as typeof en.collections,
    alts: { ...base.alts, ...altOverrides(doc.altTexts, locale) },
  };
}

/** A photograph with its description in the page's language. */
export const localizePhoto = <P extends Photo>(photo: P, dict: typeof en): P =>
  dict.alts[photo.alt] ? { ...photo, alt: dict.alts[photo.alt] } : photo;
