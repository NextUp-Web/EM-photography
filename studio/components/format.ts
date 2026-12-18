export type Cdn = { projectId: string; dataset: string };

const REF = /^image-([A-Za-z0-9]+)-(\d+)x(\d+)-([a-z0-9]+)$/;

/** A small picture of a stored image, for the editor's previews. */
export function thumb(ref: string | undefined, cdn: Cdn, width = 320): string | undefined {
  const m = ref ? REF.exec(ref) : null;
  if (!m) return undefined;
  return `https://cdn.sanity.io/images/${cdn.projectId}/${cdn.dataset}/${m[1]}-${m[2]}x${m[3]}.${m[4]}?w=${width}&fit=max&auto=format`;
}

export const when = (iso?: string) => {
  if (!iso) return "";
  const d = new Date(iso);
  return Number.isNaN(d.getTime())
    ? ""
    : d.toLocaleString("fr-CH", { day: "2-digit", month: "2-digit", year: "numeric", hour: "2-digit", minute: "2-digit" });
};

export const plain = (v: unknown): string =>
  Array.isArray(v) ? v.filter((x) => typeof x === "string").join("\n") : typeof v === "string" ? v : "";
