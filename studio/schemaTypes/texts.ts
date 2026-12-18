import { defineField, defineType } from "sanity";
import { en } from "../../lib/i18n/en";
import { EDITABLE_SECTIONS, LOCKED_KEYS } from "../../lib/sanity/editable";

/* ------------------------------------------------------------------
   The fields are built from the site's own dictionary, so the Studio
   always offers exactly the sentences that exist on the site — each
   section, each title, each paragraph — and nothing else.
   ------------------------------------------------------------------ */

type Json = string | number | boolean | null | Json[] | { [key: string]: Json };

const label = (key: string) =>
  key
    .replace(/([A-Z])/g, " $1")
    .replace(/^./, (c) => c.toUpperCase());

const isLong = (text: string) => text.length > 70;

function fieldFor(name: string, sample: Json, path: string): ReturnType<typeof defineField> | null {
  if (LOCKED_KEYS.has(name)) return null;
  const title = label(name);

  if (typeof sample === "string") {
    return defineField(
      isLong(sample)
        ? { name, title, type: "text", rows: 4 }
        : { name, title, type: "string" },
    );
  }

  if (Array.isArray(sample)) {
    const first = sample[0];
    if (typeof first === "string") {
      return defineField({
        name,
        title,
        description: "Une entrée par ligne ou par paragraphe, dans l'ordre d'affichage.",
        type: "array",
        of: [{ type: sample.some((item) => isLong(item as string)) ? "text" : "string" }],
      });
    }
    if (first && typeof first === "object") {
      return defineField({
        name,
        title,
        type: "array",
        of: [{ type: "object", title: label(name).replace(/s$/, ""), fields: fieldsFor(first as Record<string, Json>, path + name) }],
      });
    }
    return null;
  }

  if (sample && typeof sample === "object") {
    return defineField({
      name,
      title,
      type: "object",
      options: { collapsible: true, collapsed: true },
      fields: fieldsFor(sample as Record<string, Json>, path + name),
    });
  }

  return null;
}

function fieldsFor(sample: Record<string, Json>, path: string) {
  return Object.entries(sample)
    .map(([key, value]) => fieldFor(key, value, `${path}.`))
    .filter((field): field is NonNullable<typeof field> => field !== null);
}

const SECTION_TITLES: Record<string, string> = {
  home: "Accueil",
  experience: "Expérience",
  portfolio: "Portfolio",
  about: "À propos",
  contact: "Contact",
  form: "Formulaire de contact",
};

export const makeTextsType = (locale: "en" | "fr") =>
  defineType({
    name: `texts_${locale}`,
    title: locale === "en" ? "Textes du site — anglais" : "Textes du site — français",
    type: "document",
    fields: EDITABLE_SECTIONS.map((section) =>
      defineField({
        name: section,
        title: SECTION_TITLES[section],
        type: "object",
        options: { collapsible: true, collapsed: true },
        fields: fieldsFor(
          (en as unknown as Record<string, Record<string, Json>>)[section],
          section,
        ),
      }),
    ),
  });

export const schemaTypes = [makeTextsType("en"), makeTextsType("fr")];
