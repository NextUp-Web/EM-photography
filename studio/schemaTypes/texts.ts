import { defineField, defineType } from "sanity";
import { ALT_SOURCES, SECTIONS, STORIES, STORY_FIELDS, humanize, type Node } from "../../lib/sanity/model";
import { storyKey } from "../../lib/sanity/editable";
import { stylesField } from "./styles";
import { historyField } from "./history";
import { ALL_BLOCKS } from "../../lib/sanity/blocks";
import { blockOrderField, gridSectionsField, layoutTypes } from "./layout";
import { addedSectionsField, photoTypes, photosField } from "./photos";

/* ------------------------------------------------------------------
   One document holds every word of the site. Each text is a pair —
   English on the left, French on the right — so both languages are
   written and checked side by side. The fields are built from the
   site's own dictionary, so the Studio offers exactly the sentences
   that exist on the site, and nothing else.
   ------------------------------------------------------------------ */

const textVersion = defineType({
  name: "textVersion",
  title: "Version précédente d'un texte",
  type: "object",
  fields: [
    defineField({ name: "payload", title: "Texte (EN | FR)", type: "text" }),
    defineField({ name: "savedAt", title: "Enregistrée le", type: "datetime" }),
  ],
});

const pair = (name: string, title: string, of: "string" | "text" | "lines" | "paras") => {
  const side = (code: string, label: string) =>
    of === "string"
      ? { name: code, title: label, type: "string" }
      : of === "text"
        ? { name: code, title: label, type: "text", rows: 4 }
        : { name: code, title: label, type: "array", of: [{ type: of === "lines" ? "string" : "text" }] };
  return defineType({
    name,
    title,
    type: "object",
    options: { columns: 2 },
    fields: [
      side("en", "Anglais (EN)"),
      side("fr", "Français (FR)"),
      { name: "hidden", title: "Masqué sur le site", type: "boolean", hidden: true },
      historyField("textVersion"),
    ] as never,
  });
};

const pairTypes = [
  pair("pairString", "Texte court (EN | FR)", "string"),
  pair("pairText", "Texte long (EN | FR)", "text"),
  pair("pairLines", "Lignes (EN | FR)", "lines"),
  pair("pairParas", "Paragraphes (EN | FR)", "paras"),
];

const PAIR_OF = { string: "pairString", text: "pairText", lines: "pairLines", paras: "pairParas" } as const;

const SECTION_TITLES: Record<string, string> = {
  meta: "Référencement (titres et descriptions Google)",
  common: "Menu, boutons et pied de page",
  home: "Page Accueil",
  experience: "Page Experience",
  gallery: "Galerie photos (boutons)",
  portfolio: "Page Portfolio",
  story: "Pages des reportages (boutons)",
  about: "Page À propos",
  contact: "Page Contact",
  form: "Formulaire de contact",
  datePicker: "Calendrier du formulaire",
};

const toField = (node: Node, top: boolean): ReturnType<typeof defineField> =>
  node.kind === "group"
    ? defineField({
        name: node.name,
        title: top ? (SECTION_TITLES[node.name] ?? humanize(node.name)) : /^i\d+$/.test(node.name) ? `Bloc ${Number(node.name.slice(1)) + 1}` : humanize(node.name),
        type: "object",
        options: { collapsible: true, collapsed: true },
        fields: node.children.map((child) => toField(child, false)),
      })
    : defineField({ name: node.name, title: humanize(node.name), type: PAIR_OF[node.kind] });

const storiesField = defineField({
  name: "stories",
  title: "Reportages (nom, lieu, date, introduction)",
  type: "object",
  options: { collapsible: true, collapsed: true },
  fields: STORIES.map((story) =>
    defineField({
      name: storyKey(story.slug),
      title: `Reportage ${story.en.name}`,
      type: "object",
      options: { collapsible: true, collapsed: true },
      fields: STORY_FIELDS.map((field) =>
        defineField({
          name: field,
          title: humanize(field),
          type: field === "intro" ? "pairText" : "pairString",
        }),
      ),
    }),
  ),
});

const altItem = defineType({
  name: "altItem",
  title: "Description de photo",
  type: "object",
  options: { columns: 2 },
  fields: [
    defineField({ name: "source", title: "Photo (texte d'origine, ne pas modifier)", type: "string", readOnly: true }),
    defineField({ name: "en", title: "Anglais (EN)", type: "text", rows: 2 }),
    defineField({ name: "fr", title: "Français (FR)", type: "text", rows: 2 }),
  ],
});

const altField = defineField({
  name: "altTexts",
  title: "Descriptions des photos (lues par Google et les lecteurs d'écran)",
  description: "Le texte alternatif de chaque photo : anglais à gauche, français à droite.",
  type: "array",
  of: [{ type: "altItem" }],
});

export const textsType = defineType({
  name: "texts",
  title: "Textes du site",
  type: "document",
  fields: [
    defineField({ name: "title", title: "Document", type: "string", readOnly: true }),
    stylesField,
    defineField({
      name: "hiddenBlocks",
      title: "Masquer des sections de page (réversible)",
      description:
        "Cochez une section pour la retirer du site. Rien n'est effacé : décochez-la pour la faire revenir, avec ses textes et ses photos. Cliquez ensuite sur « Sauvegarder et publier ».",
      type: "array",
      of: [{ type: "string" }],
      options: { list: ALL_BLOCKS.map((b) => ({ value: b.key, title: `${b.key.split(".")[0].toUpperCase()} — ${b.title}` })), layout: "grid" } as never,
    }),
    ...SECTIONS.map((node) => toField(node, true)),
    storiesField,
    altField,
    photosField,
    addedSectionsField,
    gridSectionsField,
    blockOrderField,
  ],
});

/** Every type, shared ones first — exactly what is deployed. */
export const schemaTypes = [textVersion, ...pairTypes, altItem, ...photoTypes, ...layoutTypes, textsType];
