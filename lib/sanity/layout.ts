import { BLOCKS, type BlockPage } from "./blocks";

/* ------------------------------------------------------------------
   Where things sit on a page — chosen by the editor in Sanity.

   1. The order of the page's own sections. A page is a column of sections
      (.page is a flex column), so a new order is only CSS `order`: no
      section is rebuilt, the words and photos stay exactly as they are.
   2. Free sections on a 12-column grid, set after any section of the page.
      Each element (text, photo, button, line, space) takes a start column,
      a width in columns and a row; "symmetric" centres it on the page's
      middle axis. On a phone every element takes the full width, one under
      the other, in reading order (row, then column).
   ------------------------------------------------------------------ */

type Doc = Record<string, unknown>;

export type LayoutDoc = { blockOrder?: unknown; gridSections?: unknown };

const END = 100000;

/** The page's sections in the editor's order (all of them, new ones last), or null if she kept the original. */
export function pageOrder(layout: LayoutDoc | undefined, page: BlockPage): string[] | null {
  const raw = (layout?.blockOrder as Doc | undefined)?.[page];
  if (!Array.isArray(raw) || raw.length === 0) return null;
  const known = BLOCKS[page].map((b) => b.key);
  const chosen = raw.filter((k): k is string => typeof k === "string" && known.includes(k));
  const unique = [...new Set(chosen)];
  const order = [...unique, ...known.filter((k) => !unique.includes(k))];
  return order.join() === known.join() ? null : order;
}

/** CSS `order` of a section of the page (null: the page keeps its own order). */
export function orderOfBlock(layout: LayoutDoc | undefined, page: BlockPage, key: string): number | null {
  const order = pageOrder(layout, page);
  if (!order) return null;
  const index = order.indexOf(key);
  return index < 0 ? null : (index + 1) * 10;
}

/** CSS `order` of what the editor set after a section ("end": the bottom of the page). */
export function orderOfSlot(layout: LayoutDoc | undefined, page: BlockPage, after: string): number | undefined {
  const order = pageOrder(layout, page);
  if (!order) return undefined;
  if (after === "end") return END;
  const block = orderOfBlock(layout, page, after);
  return block === null ? END : block + 5;
}

/** The stylesheet rules that put the sections in her order. */
export function orderRules(layout: LayoutDoc | undefined): string[] {
  const rules: string[] = [];
  for (const page of Object.keys(BLOCKS) as BlockPage[]) {
    const order = pageOrder(layout, page);
    if (!order) continue;
    order.forEach((key, index) => {
      rules.push(`html body [data-b="${key}"]{order:${(index + 1) * 10}!important}`);
    });
  }
  return rules;
}

/* ---------- the grid ---------- */

export const COLUMNS = 12;

export type GridPlacement = {
  col: number;
  span: number;
  row: number;
  vAlign: "start" | "center" | "end";
  symmetric: boolean;
  hideOnMobile: boolean;
};

const int = (value: unknown, min: number, max: number, fallback: number) => {
  const n = typeof value === "number" ? Math.round(value) : NaN;
  return Number.isFinite(n) ? Math.min(max, Math.max(min, n)) : fallback;
};

/** A placement as the page uses it: always inside the 12 columns. */
export function placementOf(raw: unknown): GridPlacement & { start: number } {
  const p = (raw ?? {}) as Doc;
  const span = int(p.span, 1, COLUMNS, COLUMNS);
  const symmetric = p.symmetric === true;
  const col = int(p.col, 1, COLUMNS, 1);
  const start = symmetric ? Math.floor((COLUMNS - span) / 2) + 1 : Math.min(col, COLUMNS - span + 1);
  const vAlign = p.vAlign === "center" || p.vAlign === "end" ? p.vAlign : "start";
  return { col, span, row: int(p.row, 1, 40, 1), vAlign, symmetric, hideOnMobile: p.hideOnMobile === true, start };
}
