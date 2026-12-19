import { defineField, defineType } from "sanity";
import { PHOTO_GROUPS, type SlotGroup } from "../../lib/sanity/photos";
import { SECTION_PAGES } from "../../lib/sanity/sections";
import { ALL_BLOCKS } from "../../lib/sanity/blocks";
import { historyField } from "./history";

/* ------------------------------------------------------------------
   Photographs and added text sections.

   Every photograph is a fixed slot — the frame, its proportions and its
   treatment belong to the page, not to the image. The editor can swap the
   picture, crop it and move its focus point; in the galleries she can also
   hide a frame or add frames at the end. Text sections she adds are
   full-width bands set after a page's last section.
   ------------------------------------------------------------------ */

const FRAME_HINT =
  "Le cadre est fixe : la photo s'y adapte. Après l'import, cliquez sur l'icône de recadrage pour choisir la zone à garder et le point important (visage, détail).";

export const fixedPhoto = defineType({
  name: "fixedPhoto",
  title: "Photo (cadre fixe)",
  type: "image",
  options: { hotspot: true },
  fields: [defineField(historyField("photoVersion") as never)],
});

export const photoVersion = defineType({
  name: "photoVersion",
  title: "Photo précédente",
  type: "image",
  options: { hotspot: true },
  fields: [defineField({ name: "savedAt", title: "Enregistrée le", type: "datetime" })],
});

export const slotPhoto = defineType({
  name: "slotPhoto",
  title: "Photo de galerie (cadre fixe)",
  type: "image",
  options: { hotspot: true },
  fields: [
    defineField({
      name: "hidden",
      title: "Masquer cette photo",
      description: "Coché : ce cadre disparaît de la galerie.",
      type: "boolean",
    }),
    defineField(historyField("photoVersion") as never),
  ],
});

export const extraPhoto = defineType({
  name: "extraPhoto",
  title: "Photo ajoutée",
  type: "object",
  fields: [
    defineField({ name: "image", title: "Photo", type: "image", options: { hotspot: true } }),
    defineField({ name: "alt", title: "Description (EN | FR)", type: "pairString" }),
    defineField({
      name: "shape",
      title: "Format du cadre (page Portfolio uniquement)",
      type: "string",
      options: {
        list: [
          { value: "tall", title: "Vertical" },
          { value: "square", title: "Carré" },
          { value: "wide", title: "Horizontal" },
        ],
        layout: "dropdown",
      },
    }),
  ],
});

export const textSection = defineType({
  name: "textSection",
  title: "Section de texte",
  type: "object",
  fields: [
    defineField({
      name: "after",
      title: "Où placer cette section ?",
      description: "Juste après la section choisie — prenez une section de CETTE page. Sans choix, ou un autre choix : tout en bas de la page.",
      type: "string",
      options: {
        list: [{ value: "end", title: "Tout en bas de la page" }, ...ALL_BLOCKS.map((b) => ({ value: b.key, title: `Après : ${b.title}` }))],
        layout: "dropdown",
      },
    }),
    defineField({ name: "label", title: "Petit titre (facultatif)", type: "pairString" }),
    defineField({ name: "title", title: "Titre (une ligne par entrée)", type: "pairLines" }),
    defineField({ name: "body", title: "Paragraphes", type: "pairParas" }),
    defineField({
      name: "align",
      title: "Alignement du texte",
      type: "string",
      options: {
        list: [
          { value: "left", title: "À gauche" },
          { value: "center", title: "Centré" },
          { value: "right", title: "À droite" },
        ],
        layout: "dropdown",
      },
    }),
  ],
});

/* ---------- the document's fields ---------- */

type Tree = { [key: string]: Tree | SlotGroup };
const isGroup = (node: Tree | SlotGroup): node is SlotGroup => "slots" in node;

const groupField = (group: SlotGroup, name: string) =>
  defineField({
    name,
    title: group.title,
    description: FRAME_HINT,
    type: "object",
    options: { collapsible: true, collapsed: true },
    fields: [
      ...group.slots.map((slot) =>
        defineField({
          name: slot.field,
          title: slot.title,
          type: slot.hideable ? "slotPhoto" : "fixedPhoto",
        }),
      ),
      ...(group.extraField
        ? [
            defineField({
              name: group.extraField,
              title: "Photos ajoutées à la fin",
              description: "Ajoutez des photos : elles s'affichent après les photos ci-dessus, dans cet ordre.",
              type: "array",
              of: [{ type: "extraPhoto" }],
            }),
          ]
        : []),
    ],
  });

function buildFields(tree: Tree): ReturnType<typeof defineField>[] {
  return Object.entries(tree).map(([name, node]) =>
    isGroup(node)
      ? groupField(node, name)
      : defineField({
          name,
          title: name === "stories" ? "Reportages — photos des pages de couples" : name,
          type: "object",
          options: { collapsible: true, collapsed: true },
          fields: buildFields(node),
        }),
  );
}

const tree: Tree = {};
for (const group of PHOTO_GROUPS) {
  let node = tree;
  group.path.slice(0, -1).forEach((key) => {
    node[key] = (node[key] as Tree) ?? {};
    node = node[key] as Tree;
  });
  node[group.path[group.path.length - 1]] = group;
}

export const photosField = defineField({
  name: "photos",
  title: "Photos (remplacer, recadrer, masquer, ajouter)",
  description:
    "Chaque photo du site a un emplacement fixe. Vous pouvez changer l'image, la recadrer et choisir son point important ; la mise en page ne bouge jamais. Un emplacement vide garde la photo d'origine.",
  type: "object",
  options: { collapsible: true, collapsed: true },
  fields: buildFields(tree),
});

const PAGE_TITLES: Record<string, string> = {
  home: "Page Accueil",
  experience: "Page Experience",
  portfolio: "Page Portfolio",
  about: "Page À propos",
  contact: "Page Contact",
};

export const addedSectionsField = defineField({
  name: "addedSections",
  title: "Sections de texte ajoutées",
  description:
    "Ajoutez des sections de texte pleine largeur, lues de gauche à droite, où vous voulez : entre deux sections existantes (par exemple entre deux blocs d'images) ou tout en bas. Supprimez-en une avec le menu ⋯ de sa ligne (double confirmation).",
  type: "object",
  options: { collapsible: true, collapsed: true },
  fields: SECTION_PAGES.map((page) =>
    defineField({
      name: page,
      title: `Sections de texte ajoutées — ${PAGE_TITLES[page]}`,
      type: "array",
      of: [{ type: "textSection" }],
    }),
  ),
});

export const photoTypes = [photoVersion, fixedPhoto, slotPhoto, extraPhoto, textSection];
