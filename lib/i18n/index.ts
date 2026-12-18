import type { Photo } from "@/lib/data";
import { en } from "./en";
import { fr } from "./fr";
import type { Locale } from "./config";
import { fetchTexts } from "@/lib/sanity/fetch";
import { EDITABLE_SECTIONS, mergeTexts } from "@/lib/sanity/editable";

export * from "./config";
export type { Dictionary } from "./en";

const DICTIONARIES = { en, fr };

/**
 * The site's words in a language: the dictionary in the code, with the
 * editor's changes from Sanity laid over the sections they may edit.
 */
export async function getDictionary(locale: Locale): Promise<typeof en> {
  const base = DICTIONARIES[locale];
  const remote = (await fetchTexts(locale)) as Record<string, unknown> | null;
  if (!remote) return base;

  const merged: Record<string, unknown> = { ...base };
  for (const section of EDITABLE_SECTIONS) {
    merged[section] = mergeTexts(base[section], remote[section]);
  }
  return merged as typeof en;
}

/** A photograph with its description in the page's language. */
export const localizePhoto = <P extends Photo>(photo: P, dict: typeof en): P =>
  dict.alts[photo.alt] ? { ...photo, alt: dict.alts[photo.alt] } : photo;
