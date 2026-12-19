import { defineField, defineType } from "sanity";
import { ALL_BLOCKS, BLOCK_PAGES } from "../../lib/sanity/blocks";
import { BlockOrderInput, GridPlacementInput, GridSectionInput } from "../components/GridInputs";

/* ------------------------------------------------------------------
   Layout: the order of each page's sections, and free sections on a
   12-column grid with a middle axis. The page's own sections are never
   rebuilt — they are only put in another order.
   ------------------------------------------------------------------ */

const PAGE_TITLES: Record<string, string> = {
  home: "Page Accueil",
  experience: "Page Experience",
  portfolio: "Page Portfolio",
  about: "Page À propos",
  contact: "Page Contact",
};

const list = (items: [string, string][], layout: "dropdown" | "radio" = "dropdown") => ({
  list: items.map(([value, title]) => ({ value, title })),
  layout,
});

export const gridPlacement = defineType({
  name: "gridPlacement",
  title: "Place sur la grille",
  type: "object",
  components: { input: GridPlacementInput },
  fields: [
    defineField({ name: "col", title: "Colonne de départ (1 à 12)", type: "number", initialValue: 1, validation: (r) => r.min(1).max(12).integer() }),
    defineField({ name: "span", title: "Largeur (nombre de colonnes, 1 à 12)", type: "number", initialValue: 12, validation: (r) => r.min(1).max(12).integer() }),
    defineField({ name: "row", title: "Ligne (1 = en haut)", type: "number", initialValue: 1, validation: (r) => r.min(1).max(40).integer() }),
    defineField({
      name: "symmetric",
      title: "Centré sur l'axe de symétrie",
      description: "Coché : l'élément est placé exactement au milieu de la page, quelle que soit la colonne de départ.",
      type: "boolean",
      initialValue: false,
    }),
    defineField({
      name: "vAlign",
      title: "Alignement vertical dans sa ligne",
      type: "string",
      options: list([["start", "En haut"], ["center", "Au milieu"], ["end", "En bas"]], "radio"),
      initialValue: "start",
    }),
    defineField({ name: "hideOnMobile", title: "Masquer sur téléphone", type: "boolean", initialValue: false }),
  ],
});

const placementField = defineField({ name: "placement", title: "Place sur la grille", type: "gridPlacement" });
const alignField = defineField({
  name: "align",
  title: "Alignement du texte",
  type: "string",
  options: list([["left", "À gauche"], ["center", "Centré"], ["right", "À droite"]], "radio"),
  initialValue: "left",
});

const first = (value: unknown) => {
  const v = value as { en?: unknown } | undefined;
  const en = Array.isArray(v?.en) ? v?.en[0] : v?.en;
  return typeof en === "string" ? en.replace(/\*/g, "").slice(0, 60) : "";
};
const where = (p?: { col?: number; span?: number; row?: number; symmetric?: boolean }) =>
  p ? `ligne ${p.row ?? 1} · ${p.symmetric ? "centré" : `col. ${p.col ?? 1}`} · ${p.span ?? 12} col.` : "ligne 1 · pleine largeur";

export const gridText = defineType({
  name: "gridText",
  title: "Texte",
  type: "object",
  fields: [
    defineField({ name: "label", title: "Petit titre (facultatif)", type: "pairString" }),
    defineField({ name: "title", title: "Titre (une ligne par entrée)", type: "pairLines" }),
    defineField({ name: "body", title: "Paragraphes", type: "pairParas" }),
    alignField,
    defineField({
      name: "size",
      title: "Taille du titre",
      type: "string",
      options: list([["small", "Petit"], ["normal", "Normal"], ["large", "Grand"]], "radio"),
      initialValue: "normal",
    }),
    placementField,
  ],
  preview: {
    select: { title: "title", label: "label", body: "body", placement: "placement" },
    prepare: ({ title, label, body, placement }) => ({
      title: `Texte — ${first(title) || first(label) || first(body) || "vide"}`,
      subtitle: where(placement),
    }),
  },
});

export const gridImage = defineType({
  name: "gridImage",
  title: "Photo",
  type: "object",
  fields: [
    defineField({
      name: "image",
      title: "Photo",
      description: "Après l'import, l'icône de recadrage permet de choisir la zone gardée et le point important.",
      type: "image",
      options: { hotspot: true },
    }),
    defineField({ name: "alt", title: "Description (EN | FR)", type: "pairString" }),
    defineField({
      name: "ratio",
      title: "Format du cadre",
      type: "string",
      options: list([
        ["portrait", "Portrait 4:5"],
        ["tall", "Portrait haut 2:3"],
        ["square", "Carré 1:1"],
        ["landscape", "Paysage 3:2"],
        ["wide", "Large 16:9"],
      ]),
      initialValue: "portrait",
    }),
    placementField,
  ],
  preview: {
    select: { media: "image", alt: "alt", placement: "placement" },
    prepare: ({ media, alt, placement }) => ({ title: `Photo — ${first(alt) || "sans description"}`, subtitle: where(placement), media }),
  },
});

export const gridButton = defineType({
  name: "gridButton",
  title: "Bouton",
  type: "object",
  fields: [
    defineField({ name: "label", title: "Texte du bouton (EN | FR)", type: "pairString" }),
    defineField({
      name: "link",
      title: "Mène vers",
      type: "string",
      options: list([
        ["/", "Accueil"],
        ["/experience", "Experience"],
        ["/portfolio", "Portfolio"],
        ["/about", "À propos"],
        ["/contact", "Contact"],
      ]),
      initialValue: "/contact",
    }),
    defineField({
      name: "tone",
      title: "Style",
      type: "string",
      options: list([["dark", "Contour foncé (comme le site)"], ["light", "Clair (sur fond foncé)"]], "radio"),
      initialValue: "dark",
    }),
    alignField,
    placementField,
  ],
  preview: {
    select: { label: "label", placement: "placement" },
    prepare: ({ label, placement }) => ({ title: `Bouton — ${first(label) || "vide"}`, subtitle: where(placement) }),
  },
});

export const gridRule = defineType({
  name: "gridRule",
  title: "Trait",
  type: "object",
  fields: [placementField],
  preview: { select: { placement: "placement" }, prepare: ({ placement }) => ({ title: "Trait fin", subtitle: where(placement) }) },
});

export const gridSpace = defineType({
  name: "gridSpace",
  title: "Espace vide",
  type: "object",
  fields: [
    defineField({
      name: "height",
      title: "Hauteur",
      type: "string",
      options: list([["s", "Petit"], ["m", "Moyen"], ["l", "Grand"]], "radio"),
      initialValue: "m",
    }),
    placementField,
  ],
  preview: { select: { placement: "placement" }, prepare: ({ placement }) => ({ title: "Espace vide", subtitle: where(placement) }) },
});

export const gridSection = defineType({
  name: "gridSection",
  title: "Section libre (grille)",
  type: "object",
  components: { input: GridSectionInput },
  fields: [
    defineField({ name: "name", title: "Nom (pour vous, pas affiché)", type: "string" }),
    defineField({
      name: "after",
      title: "Où placer cette section ?",
      description: "Juste après la section choisie — prenez une section de CETTE page. Sinon : tout en bas.",
      type: "string",
      options: list([["end", "Tout en bas de la page"], ...ALL_BLOCKS.map((b) => [b.key, `Après : ${b.title}`] as [string, string])]),
      initialValue: "end",
    }),
    defineField({
      name: "background",
      title: "Fond",
      type: "string",
      options: list([["none", "Fond de la page"], ["ivory", "Panneau ivoire"], ["dark", "Foncé"]], "radio"),
      initialValue: "none",
    }),
    defineField({
      name: "spacing",
      title: "Espace avec les sections voisines",
      type: "string",
      options: list([["compact", "Serré"], ["normal", "Normal"], ["large", "Large"]], "radio"),
      initialValue: "normal",
    }),
    defineField({
      name: "items",
      title: "Éléments",
      description: "Ajoutez textes, photos, boutons, traits ou espaces, puis placez chacun sur la grille de 12 colonnes.",
      type: "array",
      of: [{ type: "gridText" }, { type: "gridImage" }, { type: "gridButton" }, { type: "gridRule" }, { type: "gridSpace" }],
    }),
  ],
  preview: {
    select: { name: "name", after: "after", items: "items" },
    prepare: ({ name, after, items }) => ({
      title: name || "Section libre",
      subtitle: `${Array.isArray(items) ? items.length : 0} élément(s) · ${after && after !== "end" ? `après ${after}` : "en bas"}`,
    }),
  },
});

export const gridSectionsField = defineField({
  name: "gridSections",
  title: "Sections libres sur grille (12 colonnes, axe de symétrie)",
  description:
    "Composez vos propres sections : chaque élément se place sur une grille de 12 colonnes, avec un axe de symétrie au milieu. Sur téléphone, les éléments passent l'un sous l'autre dans l'ordre de lecture.",
  type: "object",
  options: { collapsible: true, collapsed: true },
  fields: BLOCK_PAGES.map((page) =>
    defineField({ name: page, title: PAGE_TITLES[page], type: "array", of: [{ type: "gridSection" }] }),
  ),
});

export const blockOrderField = defineField({
  name: "blockOrder",
  title: "Ordre des sections de chaque page",
  description: "Montez ou descendez les sections d'une page. Rien n'est effacé ni modifié : seul l'ordre change.",
  type: "object",
  options: { collapsible: true, collapsed: true },
  fields: BLOCK_PAGES.map((page) =>
    defineField({
      name: page,
      title: PAGE_TITLES[page],
      type: "array",
      of: [{ type: "string" }],
      components: { input: BlockOrderInput },
    }),
  ),
});

export const layoutTypes = [gridPlacement, gridText, gridImage, gridButton, gridRule, gridSpace, gridSection];
