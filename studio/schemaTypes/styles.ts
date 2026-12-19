import { defineField } from "sanity";
import { en } from "../../lib/i18n/en";
import { STYLABLE } from "../../lib/sanity/stylable";
import { STORIES } from "../../lib/sanity/model";
import { storyKey } from "../../lib/sanity/editable";
import { COLORS, FONT_FAMILIES } from "../../lib/sanity/styles-options";

type Json = string | number | boolean | null | Json[] | { [key: string]: Json };

const SECTION_TITLES: Record<string, string> = {
  meta: "Google",
  common: "Menu/boutons",
  home: "Accueil",
  experience: "Experience",
  gallery: "Galerie",
  portfolio: "Portfolio",
  story: "Reportages",
  stories: "Reportage",
  about: "À propos",
  contact: "Contact",
  form: "Formulaire",
  datePicker: "Calendrier",
};

/** "Accueil › approachTitle › « For all that words… »" */
function targetTitle(path: string): string {
  const parts = path.split(".");
  let value: Json | undefined;
  if (parts[0] === "stories") {
    const story = STORIES.find((s) => storyKey(s.slug) === parts[1]);
    value = story ? (story.en as Record<string, Json>)[parts[2]] : undefined;
  } else {
    value = parts.reduce<Json | undefined>(
      (node, key) =>
        Array.isArray(node) ? node[Number(key.replace(/^i/, ""))] : node && typeof node === "object" ? (node as Record<string, Json>)[key] : undefined,
      en as unknown as Json,
    );
  }
  if (Array.isArray(value)) value = value.filter((v) => typeof v === "string").join(" ");
  const preview = typeof value === "string" ? value.replace(/\*/g, "").slice(0, 34) : "";
  const label = parts.slice(1).join(" › ");
  return `${SECTION_TITLES[parts[0]] ?? parts[0]} › ${label}${preview ? ` — « ${preview}${preview.length >= 34 ? "…" : ""} »` : ""}`;
}

const choice = (items: [string, string][]) => ({
  list: items.map(([value, title]) => ({ value, title })),
  layout: "dropdown" as const,
});

const number = (name: string, title: string, description: string, min: number, max: number) =>
  defineField({
    name,
    title,
    description,
    type: "number",
    validation: (rule) => rule.min(min).max(max),
  });

export const stylesField = defineField({
  name: "styles",
  title: "Mise en forme des textes (police, taille, gras, alignement…)",
  description:
    "Ajoutez une ligne par texte à mettre en forme : choisissez le texte, puis réglez uniquement ce que vous voulez changer. Les cases laissées vides gardent la mise en forme d'origine. Dans un texte, vous pouvez aussi mettre un mot en **gras**, en *italique* ou __souligné__ en l'entourant de ces signes.",
  type: "array",
  of: [
    {
      type: "object",
      name: "textStyle",
      title: "Mise en forme d'un texte",
      preview: {
        select: { target: "target" },
        prepare: ({ target }: { target?: string }) => ({
          title: target ? targetTitle(target) : "Choisir un texte",
        }),
      },
      fieldsets: [
        { name: "type", title: "Police et style", options: { collapsible: true } },
        { name: "layout", title: "Alignement et position", options: { collapsible: true } },
        { name: "fine", title: "Réglages fins", options: { collapsible: true, collapsed: true } },
      ],
      fields: [
        defineField({
          name: "target",
          title: "Texte à mettre en forme",
          type: "string",
          options: {
            list: STYLABLE.map((path) => ({ value: path, title: targetTitle(path) })),
          },
          validation: (rule) => rule.required(),
        }),
        defineField({
          name: "fontFamily",
          title: "Police",
          type: "string",
          fieldset: "type",
          options: choice([
            ["cormorant", "Cormorant Garamond — élégante (police du site)"],
            ["bodoni", "Bodoni Moda — titres de luxe"],
            ["montserrat", "Montserrat — lettres bâton"],
          ]),
        }),
        number("fontSizePercent", "Taille (%)", "100 = taille d'origine. 120 = 20 % plus grand, 80 = 20 % plus petit.", 30, 400),
        number("fontSizePx", "Taille fixe (pixels)", "Facultatif. Remplace la taille en % si renseigné.", 8, 200),
        defineField({
          name: "fontWeight",
          title: "Graisse (gras)",
          type: "number",
          fieldset: "type",
          options: {
            list: [
              { value: 400, title: "Normal" },
              { value: 500, title: "Medium" },
              { value: 600, title: "Semi-gras" },
              { value: 700, title: "Gras" },
            ],
            layout: "dropdown",
          },
        }),
        defineField({
          name: "fontStyle",
          title: "Italique",
          type: "string",
          fieldset: "type",
          options: choice([
            ["italic", "Italique"],
            ["normal", "Pas d'italique"],
          ]),
        }),
        defineField({
          name: "underline",
          title: "Souligné",
          type: "string",
          fieldset: "type",
          options: choice([
            ["yes", "Souligné"],
            ["no", "Pas de soulignement"],
          ]),
        }),
        defineField({
          name: "textTransform",
          title: "Majuscules",
          type: "string",
          fieldset: "type",
          options: choice([
            ["uppercase", "TOUT EN MAJUSCULES"],
            ["none", "Minuscules normales"],
          ]),
        }),
        defineField({
          name: "color",
          title: "Couleur",
          type: "string",
          fieldset: "type",
          options: choice([
            ["ink", "Noir doux"],
            ["body", "Gris foncé"],
            ["grey", "Gris"],
            ["warmGrey", "Gris chaud"],
            ["ivory", "Ivoire"],
            ["white", "Blanc"],
          ]),
        }),
        defineField({
          name: "colorCustom",
          title: "Couleur personnalisée",
          description: "Facultatif, ex. #8a6f4d. Remplace la couleur ci-dessus.",
          type: "string",
          fieldset: "type",
          validation: (rule) => rule.regex(/^#[0-9a-fA-F]{3,8}$/, { name: "couleur", invert: false }).warning("Format attendu : #rrggbb"),
        }),
        defineField({
          name: "textAlign",
          title: "Alignement du texte",
          type: "string",
          fieldset: "layout",
          options: choice([
            ["left", "À gauche"],
            ["center", "Centré"],
            ["right", "À droite"],
            ["justify", "Justifié"],
          ]),
        }),
        number("marginTop", "Espace au-dessus (pixels)", "Plus grand = le texte descend. Négatif = il monte.", -300, 600),
        number("marginBottom", "Espace en dessous (pixels)", "Plus grand = ce qui suit descend.", -300, 600),
        defineField({ ...number("offsetY", "Déplacer vers le bas (pixels)", "Négatif = vers le haut. Ne pousse pas les autres éléments.", -800, 800), fieldset: "layout" }),
        defineField({ ...number("offsetX", "Déplacer vers la droite (pixels)", "Négatif = vers la gauche.", -800, 800), fieldset: "layout" }),
        defineField({ ...number("maxWidth", "Largeur maximale du texte (pixels)", "Réduit ou élargit la zone du texte.", 40, 3000), fieldset: "layout" }),
        defineField({ ...number("letterSpacing", "Espacement des lettres", "En em : 0 = normal, 0.1 = aéré, 0.3 = très aéré.", -0.2, 2), fieldset: "fine" }),
        defineField({ ...number("lineHeight", "Interligne", "1 = serré, 1.5 = normal, 2 = aéré.", 0.7, 4), fieldset: "fine" }),
      ],
    },
  ],
});

export { COLORS, FONT_FAMILIES };
