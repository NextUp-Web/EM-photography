import type { Dictionary } from "../i18n/en";
import { BLOCK_KEYS } from "./blocks";

/* ------------------------------------------------------------------
   Text sections the editor may add — and nothing else about the layout.

   Each one is a full-width band, read from left to right, set after the
   page's last section. It carries a small label, a title and paragraphs
   in both languages, and an alignment. It never moves or changes what
   already exists on the page.
   ------------------------------------------------------------------ */

export const SECTION_PAGES = ["home", "experience", "portfolio", "about", "contact"] as const;
export type SectionPage = (typeof SECTION_PAGES)[number];

export type AddedSection = {
  key: string;
  label: string;
  title: string[];
  body: string[];
  align: "left" | "center" | "right";
  /** The page section it follows ("home.approach"), or "end" for the bottom of the page. */
  after: string;
};

const pick = (value: unknown, locale: string): unknown =>
  value && typeof value === "object" ? (value as Record<string, unknown>)[locale] : undefined;

const text = (value: unknown) => (typeof value === "string" ? value.trim() : "");
const lines = (value: unknown) =>
  Array.isArray(value) ? value.map(text).filter(Boolean) : [];

/** The sections the editor added to a page, in her order, in the page's language. */
export function addedSections(dict: Dictionary, page: SectionPage, after = "end"): AddedSection[] {
  const list = dict.addedDoc?.[page];
  if (!Array.isArray(list)) return [];
  const out: AddedSection[] = [];
  (list as Record<string, unknown>[]).forEach((item, index) => {
    const section: AddedSection = {
      key: typeof item?._key === "string" ? item._key : String(index),
      label: text(pick(item?.label, dict.locale)),
      title: lines(pick(item?.title, dict.locale)),
      body: lines(pick(item?.body, dict.locale)),
      align: item?.align === "center" || item?.align === "right" ? item.align : "left",
      after: typeof item?.after === "string" && BLOCK_KEYS.has(item.after) && item.after.startsWith(`${page}.`) ? item.after : "end",
    };
    if (section.after !== after) return;
    if (section.label || section.title.length || section.body.length) out.push(section);
  });
  return out;
}
