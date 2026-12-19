import { fetchTexts } from "./fetch";

export { tx } from "./tx";
import { COLORS, FONT_FAMILIES } from "./styles-options";

/* ------------------------------------------------------------------
   Text formatting chosen in Sanity.

   Every text on the site carries a marker — data-t="home.approachTitle" —
   and the editor can attach a style to any marker: font, size, weight,
   italic, alignment, colour, spacing and position. The styles become one
   small stylesheet, written into the page. Every value is checked against
   the lists below, so nothing the editor types can ever inject code.
   ------------------------------------------------------------------ */

export const ALIGNS = ["left", "center", "right", "justify"] as const;

export type TextStyle = {
  target?: string;
  fontFamily?: string;
  fontSizePercent?: number;
  fontSizePx?: number;
  fontWeight?: number | string;
  fontStyle?: string;
  underline?: string;
  textTransform?: string;
  textAlign?: string;
  letterSpacing?: number;
  lineHeight?: number;
  color?: string;
  colorCustom?: string;
  marginTop?: number;
  marginBottom?: number;
  offsetX?: number;
  offsetY?: number;
  maxWidth?: number;
};

const num = (value: unknown, min: number, max: number): number | null => {
  const n = typeof value === "number" ? value : typeof value === "string" ? Number(value) : NaN;
  return Number.isFinite(n) && n >= min && n <= max ? n : null;
};

/** One style as CSS declarations — only what the editor actually set. */
function declarations(style: TextStyle): string[] {
  const css: string[] = [];

  if (style.fontFamily && FONT_FAMILIES[style.fontFamily]) {
    css.push(`font-family:${FONT_FAMILIES[style.fontFamily]}`);
  }

  const px = num(style.fontSizePx, 8, 200);
  const percent = num(style.fontSizePercent, 30, 400);
  if (px !== null) css.push(`font-size:${px}px`);
  else if (percent !== null && percent !== 100) css.push(`zoom:${percent / 100}`);

  const weight = num(style.fontWeight, 100, 900);
  if (weight !== null) css.push(`font-weight:${weight}`);

  if (style.fontStyle === "italic" || style.fontStyle === "normal") {
    css.push(`font-style:${style.fontStyle}`);
  }
  if (style.underline === "yes") css.push("text-decoration:underline");
  if (style.underline === "no") css.push("text-decoration:none");
  if (style.textTransform === "uppercase" || style.textTransform === "none") {
    css.push(`text-transform:${style.textTransform}`);
  }

  const align = ALIGNS.find((value) => value === style.textAlign);
  if (align) {
    css.push(`text-align:${align}`);
    /* the block itself follows its text: a centred text sits in the middle
       of its column, a right-hand one at the right */
    if (align === "center") css.push("margin-inline:auto", "align-self:center");
    if (align === "right") css.push("margin-left:auto", "margin-right:0", "align-self:flex-end");
    if (align === "left") css.push("margin-left:0", "margin-right:auto", "align-self:flex-start");
  }

  const spacing = num(style.letterSpacing, -0.2, 2);
  if (spacing !== null) css.push(`letter-spacing:${spacing}em`);
  const leading = num(style.lineHeight, 0.7, 4);
  if (leading !== null) css.push(`line-height:${leading}`);

  const custom = typeof style.colorCustom === "string" ? style.colorCustom.trim() : "";
  if (/^#[0-9a-fA-F]{3,8}$/.test(custom)) css.push(`color:${custom}`);
  else if (style.color && COLORS[style.color]) css.push(`color:${COLORS[style.color]}`);

  const top = num(style.marginTop, -300, 600);
  if (top !== null) css.push(`margin-top:${top}px`);
  const bottom = num(style.marginBottom, -300, 600);
  if (bottom !== null) css.push(`margin-bottom:${bottom}px`);

  const x = num(style.offsetX, -800, 800);
  const y = num(style.offsetY, -800, 800);
  if (x !== null || y !== null) {
    css.push(`position:relative`, `left:${x ?? 0}px`, `top:${y ?? 0}px`);
  }

  const width = num(style.maxWidth, 40, 3000);
  if (width !== null) css.push(`max-width:${width}px`);

  return css;
}

/** Every text the editor hid: the marker of each { hidden: true } pair in the document. */
export function hiddenMarkers(doc: unknown): string[] {
  const out: string[] = [];
  const walk = (value: unknown, path: string[]) => {
    if (!value || typeof value !== "object" || Array.isArray(value)) return;
    const record = value as Record<string, unknown>;
    if (record.hidden === true && ("en" in record || "fr" in record)) {
      const parts = [...path];
      if (parts[0] === "stories" && parts[1]) parts[1] = parts[1].replace(/_/g, "-");
      out.push(parts.join("."));
      return;
    }
    for (const [key, inner] of Object.entries(record)) {
      if (key.startsWith("_") || key === "history" || key === "styles" || key === "photos" || key === "addedSections" || key === "altTexts") continue;
      walk(inner, [...path, key]);
    }
  };
  walk(doc, []);
  return out;
}

/** The stylesheet for every style the editor has set, and what she hid. */
export function buildStyleSheet(styles: unknown, doc?: { hiddenBlocks?: unknown } | null): string {
  const rules: string[] = [];
  if (doc) {
    for (const marker of hiddenMarkers(doc)) {
      if (/^[a-zA-Z0-9_.-]+$/.test(marker)) rules.push(`html body [data-t="${marker}"]{display:none!important}`);
    }
    const blocks = Array.isArray(doc.hiddenBlocks) ? doc.hiddenBlocks : [];
    for (const key of blocks) {
      if (typeof key === "string" && /^[a-zA-Z0-9_.]+$/.test(key)) rules.push(`html body [data-b="${key}"]{display:none!important}`);
    }
  }
  if (!Array.isArray(styles)) return rules.join("\n");
  for (const entry of styles as TextStyle[]) {
    const target = entry?.target;
    if (typeof target !== "string" || !/^[a-zA-Z0-9_.]+$/.test(target)) continue;
    const css = declarations(entry);
    if (css.length === 0) continue;
    rules.push(`html body [data-t="${target}"]{${css.map((line) => `${line}!important`).join(";")}}`);
  }
  return rules.join("\n");
}

/** The editor's styles for a language, as a ready stylesheet ("" if none). */
export async function getStyleSheet(): Promise<string> {
  const doc = (await fetchTexts()) as { styles?: unknown; hiddenBlocks?: unknown } | null;
  return buildStyleSheet(doc?.styles, doc);
}
