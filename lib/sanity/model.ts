import { en } from "../i18n/en";
import { fr } from "../i18n/fr";
import { COLLECTIONS } from "../data";

/* ------------------------------------------------------------------
   The shape of the editor's document, built from the site's own words.

   One document holds every word of the site, English and French side by
   side: each text is a pair { en, fr }. The Studio's fields, the first
   import and the style targets all come from this one description, so
   they can never drift from what the site actually prints.
   ------------------------------------------------------------------ */

export type Json = string | number | boolean | null | Json[] | { [key: string]: Json };

/** Keys that are settings, not sentences — they stay in the code. */
const SKIP = new Set(["locale", "htmlLang", "ogLocale", "intl", "languageNames", "alts", "collections", "photoDoc", "addedDoc"]);

export type Kind = "string" | "text" | "lines" | "paras";

export type Node =
  | { name: string; kind: Kind; en: Json; fr: Json }
  | { name: string; kind: "group"; children: Node[] };

const isLong = (text: string) => text.length > 80;

function kindOf(value: Json): Kind | null {
  if (typeof value === "string") return isLong(value) ? "text" : "string";
  if (Array.isArray(value) && value.length > 0 && value.every((v) => typeof v === "string")) {
    return value.some((v) => isLong(v as string)) ? "paras" : "lines";
  }
  return null;
}

function walk(enValue: Record<string, Json>, frValue: Record<string, Json> | undefined, top = false): Node[] {
  const nodes: Node[] = [];
  for (const [name, value] of Object.entries(enValue)) {
    if ((top && SKIP.has(name)) || typeof value === "function") continue;
    const kind = kindOf(value);
    const other = frValue?.[name];
    if (kind) {
      nodes.push({ name, kind, en: value, fr: other ?? value });
    } else if (Array.isArray(value) && value.length > 0 && value.every((v) => v && typeof v === "object" && !Array.isArray(v))) {
      /* a list of blocks (collections, steps): one group per item, named by its position */
      const others = Array.isArray(other) ? other : [];
      const children = value.map<Node>((item, index) => ({
        name: String(index),
        kind: "group",
        children: walk(item as Record<string, Json>, others[index] as Record<string, Json> | undefined),
      }));
      nodes.push({ name, kind: "group", children });
    } else if (value && typeof value === "object" && !Array.isArray(value)) {
      const children = walk(value, (other && typeof other === "object" ? other : undefined) as Record<string, Json> | undefined);
      if (children.length) nodes.push({ name, kind: "group", children });
    }
  }
  return nodes;
}

/** Every editable section of the dictionary, as a tree. */
export const SECTIONS: Node[] = walk(en as unknown as Record<string, Json>, fr as unknown as Record<string, Json>, true);

/** The stories: name, place, date and opening, in each language. */
export const STORY_FIELDS = ["name", "place", "date", "intro"] as const;

export const STORIES = COLLECTIONS.map((c) => ({
  slug: c.slug,
  en: { name: c.name, place: c.place, date: c.date ?? "", intro: c.intro ?? "" },
  fr: {
    name: c.name,
    place: fr.collections[c.slug]?.place ?? c.place,
    date: fr.collections[c.slug]?.date ?? c.date ?? "",
    intro: fr.collections[c.slug]?.intro ?? c.intro ?? "",
  },
}));

/** The photograph descriptions: the English text is the key. */
export const ALT_SOURCES = Object.keys(fr.alts).sort();

/** The label every Studio text shows: "approachTitle" → "Approach Title". */
export const humanize = (key: string) =>
  key.replace(/([A-Z])/g, " $1").replace(/^./, (c) => c.toUpperCase()).trim();

/** The whole document as it is first imported into Sanity. */
export function seedDocument(): Record<string, Json> {
  const build = (nodes: Node[]): Record<string, Json> => {
    const out: Record<string, Json> = {};
    for (const node of nodes) {
      out[node.name] = node.kind === "group" ? build(node.children) : { en: node.en, fr: node.fr };
    }
    return out;
  };

  const doc = build(SECTIONS);
  doc.stories = Object.fromEntries(
    STORIES.map((s) => [
      s.slug.replace(/-/g, "_"),
      Object.fromEntries(STORY_FIELDS.map((f) => [f, { en: s.en[f], fr: s.fr[f] }])),
    ]),
  );
  doc.altTexts = ALT_SOURCES.map((source, index) => ({
    _key: `a${index}`,
    source,
    en: source,
    fr: (fr.alts as Record<string, string>)[source],
  }));
  return doc;
}
