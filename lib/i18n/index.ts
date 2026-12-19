import type { Photo } from "@/lib/data";
import { COLLECTIONS } from "@/lib/data";
import { en } from "./en";
import { fr } from "./fr";
import type { Locale } from "./config";
import { fetchTexts } from "@/lib/sanity/fetch";
import { extraPhotos, isHiddenPhoto, withEditorPhoto } from "@/lib/sanity/photos";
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
    photoDoc: (doc.photos ?? {}) as Record<string, unknown>,
    addedDoc: (doc.addedSections ?? {}) as Record<string, unknown>,
    layoutDoc: { blockOrder: doc.blockOrder, gridSections: doc.gridSections } as Record<string, unknown>,
  };
}

/** A photograph with its description in the page's language. */
export const localizePhoto = <P extends Photo>(photo: P, dict: typeof en): P => {
  const own = withEditorPhoto(photo, dict.photoDoc);
  return dict.alts[photo.alt] ? { ...own, alt: dict.alts[photo.alt] } : own;
};

/**
 * A gallery as the editor left it: the code's photographs (minus any she
 * hid, each in her picture if she replaced it), then the ones she added.
 */
export const galleryPhotos = (photos: Photo[], dict: typeof en, path: string[]): Photo[] => [
  ...photos.filter((p) => !isHiddenPhoto(p, dict.photoDoc)).map((p) => localizePhoto(p, dict)),
  ...extraPhotos(dict.photoDoc, path, dict.locale),
];
