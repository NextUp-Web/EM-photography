import { buildStyleSheet } from "./styles";

/* ------------------------------------------------------------------
   Instant preview of what the editor types, in the Studio's frame only.

   The Studio sends the document as it changes; this puts each text of it
   into the matching element of the page at once — no page reload. Only an
   element made of plain sentence parts (text, bold, italic, underline,
   breaks, bullets) is touched; anything richer waits for the next refresh.
   The words are set with the same rules as components/ui/Rich.tsx.
   ------------------------------------------------------------------ */

type Doc = Record<string, unknown>;

const BULLET = /^\s*(?:[-•]\s+)(.*)$/;
const RULE = /^\s*-{3,}\s*$/;
const BAR = " | ";

const el = (tag: string, className?: string): HTMLElement => {
  const node = document.createElement(tag);
  if (className) node.className = className;
  return node;
};

function inline(text: string): Node[] {
  return text.split(/(\*\*[^*]+\*\*|\*[^*]+\*|__[^_]+__)/g).map((part) => {
    if (part.startsWith("**") && part.endsWith("**") && part.length > 4) {
      const n = el("strong");
      n.textContent = part.slice(2, -2);
      return n;
    }
    if (part.startsWith("__") && part.endsWith("__") && part.length > 4) {
      const n = el("u");
      n.textContent = part.slice(2, -2);
      return n;
    }
    if (part.startsWith("*") && part.endsWith("*") && part.length > 2) {
      const n = el("em");
      n.textContent = part.slice(1, -1);
      return n;
    }
    return document.createTextNode(part);
  });
}

function line(text: string): Node[] {
  if (!text.includes(BAR)) return inline(text);
  const out: Node[] = [];
  text.split(BAR).forEach((piece, index) => {
    if (index > 0) {
      const bar = el("span", "rich-bar");
      bar.setAttribute("aria-hidden", "true");
      out.push(bar);
    }
    out.push(...inline(piece));
  });
  return out;
}

/** The nodes components/ui/Rich.tsx would render for this text. */
export function richNodes(text: string): Node[] {
  if (
    !text.includes("\n") &&
    !text.includes(BAR) &&
    !BULLET.test(text) &&
    !RULE.test(text)
  )
    return inline(text);
  const rows = text.split("\n");
  const out: Node[] = [];
  rows.forEach((row, index) => {
    if (RULE.test(row)) {
      const rule = el("span", "rich-rule");
      rule.setAttribute("aria-hidden", "true");
      out.push(rule);
      return;
    }
    const bullet = BULLET.exec(row);
    if (bullet) {
      const item = el("span", "rich-item");
      const dot = el("span", "rich-dot");
      dot.setAttribute("aria-hidden", "true");
      const body = el("span");
      line(bullet[1]).forEach((n) => body.appendChild(n));
      item.append(dot, body);
      out.push(item);
      return;
    }
    out.push(...line(row));
    const next = rows[index + 1];
    if (
      index < rows.length - 1 &&
      !(next !== undefined && (RULE.test(next) || BULLET.test(next)))
    ) {
      out.push(el("br"));
    }
  });
  return out;
}

/** The text of one marker ("home.approachTitle") in one language, as the document holds it. */
export function valueOf(
  doc: Doc,
  marker: string,
  lang: "en" | "fr",
): string | string[] | undefined {
  const parts = marker.split(".");
  if (parts[0] === "stories" && parts[1])
    parts[1] = parts[1].replace(/-/g, "_");
  let node: unknown = doc;
  for (const key of parts) {
    if (!node || typeof node !== "object") return undefined;
    node = (node as Record<string, unknown>)[key];
  }
  if (!node || typeof node !== "object") return undefined;
  const value = (node as Record<string, unknown>)[lang];
  if (typeof value === "string") return value.trim() ? value : undefined;
  if (Array.isArray(value)) {
    const items = value.filter(
      (v): v is string => typeof v === "string" && v.trim() !== "",
    );
    return items.length ? items : undefined;
  }
  return undefined;
}

const SAFE = new Set(["STRONG", "EM", "U", "BR", "SPAN"]);
/** Only plain sentence parts inside: nothing like a link, an icon or a picture would be lost. */
const isPlain = (node: HTMLElement) =>
  Array.from(node.querySelectorAll("*")).every(
    (child) =>
      SAFE.has(child.tagName) &&
      (child.tagName !== "SPAN" || /(^| )rich-/.test(child.className)),
  );

const done = new WeakMap<Element, string>();

function setNodes(target: HTMLElement, nodes: Node[], key: string) {
  if (done.get(target) === key) return;
  target.replaceChildren(...nodes);
  done.set(target, key);
}

/** Put the document's texts into the page. */
export function applyLiveTexts(root: ParentNode, doc: Doc, lang: "en" | "fr") {
  const groups = new Map<string, HTMLElement[]>();
  root.querySelectorAll<HTMLElement>("[data-t]").forEach((node) => {
    const marker = node.dataset.t;
    if (!marker) return;
    const list = groups.get(marker) ?? [];
    list.push(node);
    groups.set(marker, list);
  });

  groups.forEach((nodes, marker) => {
    const value = valueOf(doc, marker, lang);
    if (value === undefined) return;
    if (typeof value === "string") {
      nodes.forEach((node) => {
        if (isPlain(node)) setNodes(node, richNodes(value), value);
      });
      return;
    }
    if (nodes.length === 1) {
      if (!isPlain(nodes[0])) return;
      const out: Node[] = [];
      value.forEach((text, index) => {
        if (index > 0) out.push(el("br"));
        out.push(...richNodes(text));
      });
      setNodes(nodes[0], out, value.join("\u0000"));
    } else {
      /* one element per paragraph: a paragraph she added is a copy of the last one,
         one she removed is hidden — the next refresh puts the exact page back */
      const list = [...nodes];
      while (list.length < value.length) {
        const copy = list[list.length - 1].cloneNode(true) as HTMLElement;
        copy.removeAttribute("data-sanity");
        done.delete(copy);
        list[list.length - 1].after(copy);
        list.push(copy);
      }
      list.forEach((node, index) => {
        if (index >= value.length) {
          if (node.style.display !== "none") node.style.display = "none";
          return;
        }
        if (node.style.display === "none") node.style.removeProperty("display");
        if (isPlain(node))
          setNodes(node, richNodes(value[index]), value[index]);
      });
    }
  });
}

/** What she hid and every style she set, as a stylesheet replacing the server's. */
export function applyLiveStyles(doc: Doc) {
  const server = document.getElementById("em-text-styles");
  if (server instanceof HTMLStyleElement) server.disabled = true;
  let live = document.getElementById("em-live-styles");
  if (!live) {
    live = document.createElement("style");
    live.id = "em-live-styles";
    document.body.appendChild(live);
  }
  live.textContent = buildStyleSheet(doc.styles, doc);
}
