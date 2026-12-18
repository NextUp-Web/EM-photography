/* ------------------------------------------------------------------
   Versions précédentes.

   À chaque « Sauvegarder et publier », on compare le brouillon à ce qui
   est déjà en ligne. Pour chaque texte ou photo qui a changé, la version
   qui était en ligne est rangée dans son « history » (les 2 dernières
   seulement). Rien d'autre n'est touché : revenir à une ancienne version
   ne change que ce texte ou cette photo.
   ------------------------------------------------------------------ */

export const KEEP = 2;

type Obj = Record<string, unknown>;
const isObj = (v: unknown): v is Obj => !!v && typeof v === "object" && !Array.isArray(v);
const same = (a: unknown, b: unknown) => JSON.stringify(a ?? null) === JSON.stringify(b ?? null);

/** { en, fr } (+ history) — a text in both languages. */
export const isPair = (v: unknown): v is Obj => {
  if (!isObj(v)) return false;
  const keys = Object.keys(v).filter((k) => !k.startsWith("_") && k !== "history");
  return keys.length > 0 && keys.every((k) => k === "en" || k === "fr");
};

const refOf = (v: unknown): string | undefined =>
  isObj(v) && isObj(v.asset) && typeof v.asset._ref === "string" ? v.asset._ref : undefined;

/** A node that holds a photograph (it has, or had, an asset). */
const isPhoto = (d: unknown, p: unknown) => refOf(d) !== undefined || refOf(p) !== undefined;

export type Change = { path: string; value: unknown };

export type Version = Obj & { _key: string; _type: string; savedAt: string };

const key = (prefix: string, n: number) => `${prefix}${Date.now().toString(36)}${n}`;

const textValue = (v: Obj) => ({ en: v.en ?? null, fr: v.fr ?? null });

/** The text version that was online, as one history entry. */
export const textVersion = (published: Obj, now: string, n: number): Version => ({
  _key: key("t", n),
  _type: "textVersion",
  savedAt: now,
  payload: JSON.stringify(textValue(published)),
});

export const readTextVersion = (version: unknown): { en: unknown; fr: unknown } | null => {
  if (!isObj(version) || typeof version.payload !== "string") return null;
  try {
    const parsed = JSON.parse(version.payload) as Obj;
    return { en: parsed.en, fr: parsed.fr };
  } catch {
    return null;
  }
};

/** The photograph that was online, as one history entry. */
export const photoVersion = (published: Obj, now: string, n: number): Version => {
  const out: Version = { _key: key("p", n), _type: "photoVersion", savedAt: now, asset: published.asset as never };
  if (published.crop) out.crop = published.crop;
  if (published.hotspot) out.hotspot = published.hotspot;
  return out;
};

const pushVersion = (existing: unknown, entry: Version, current: (v: unknown) => boolean): Version[] => {
  const kept = (Array.isArray(existing) ? existing : []).filter((v) => !current(v));
  return [entry, ...(kept as Version[])].slice(0, KEEP);
};

const sameText = (version: unknown, text: Obj) => {
  const v = readTextVersion(version);
  return !!v && same(v, textValue(text));
};
const samePhoto = (version: unknown, photo: Obj) => refOf(version) === refOf(photo) && refOf(photo) !== undefined;

const quote = (s: string) => JSON.stringify(s);

/**
 * Everything that must be written to the draft so that the version now online
 * is kept in history before the draft replaces it.
 */
export function historyChanges(draft: unknown, published: unknown, now = new Date().toISOString()): Change[] {
  const changes: Change[] = [];
  let n = 0;

  const walk = (d: unknown, p: unknown, path: string) => {
    if (isPhoto(d, p)) {
      const before = refOf(p);
      const after = refOf(d);
      if (before && before !== after && isObj(p)) {
        const entry = photoVersion(p, now, n++);
        const draftObj = isObj(d) ? d : undefined;
        const base = draftObj?.history ?? (p as Obj).history;
        const history = pushVersion(base, entry, (v) => samePhoto(v, draftObj ?? {}));
        changes.push(draftObj ? { path: `${path}.history`, value: history } : { path, value: { history } });
      }
      return;
    }

    if (isPair(d) || isPair(p)) {
      if (isObj(p) && isObj(d) && !same(textValue(p), textValue(d))) {
        const hasOnline = p.en !== undefined || p.fr !== undefined;
        if (hasOnline && !(isTextEmpty(p.en) && isTextEmpty(p.fr))) {
          const entry = textVersion(p, now, n++);
          const base = d.history ?? p.history;
          changes.push({ path: `${path}.history`, value: pushVersion(base, entry, (v) => sameText(v, d)) });
        }
      }
      return;
    }

    if (Array.isArray(d)) {
      const before = Array.isArray(p) ? p : [];
      d.forEach((item, index) => {
        const k = isObj(item) && typeof item._key === "string" ? item._key : undefined;
        if (!k) return;
        const match = before.find((b) => isObj(b) && b._key === k);
        walk(item, match, `${path}[_key==${quote(k)}]`);
      });
      return;
    }

    if (isObj(d)) {
      const pObj = isObj(p) ? p : {};
      for (const name of Object.keys(d)) {
        if (name.startsWith("_") || name === "history") continue;
        walk(d[name], pObj[name], path ? `${path}.${name}` : name);
      }
    }

    // A photo slot that was emptied altogether: the draft no longer has the node.
    if (d === undefined && isObj(p)) {
      for (const name of Object.keys(p)) {
        if (name.startsWith("_") || name === "history") continue;
        walk(undefined, p[name], path ? `${path}.${name}` : name);
      }
    }
  };

  walk(draft, published, "");
  return changes;
}

const isTextEmpty = (v: unknown) =>
  v === undefined || v === null || v === "" || (Array.isArray(v) && v.length === 0);
