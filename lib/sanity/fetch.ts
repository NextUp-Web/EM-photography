import { textsDocumentId } from "./editable";

/**
 * Reads a language's words from Sanity's public CDN (published documents
 * only). Without SANITY_PROJECT_ID — or if Sanity cannot be reached — it
 * returns null and the site simply uses the words in the code, so the site
 * never depends on Sanity being up.
 */
export async function fetchTexts(locale: string): Promise<unknown | null> {
  const projectId = process.env.SANITY_PROJECT_ID;
  if (!projectId) return null;

  const dataset = process.env.SANITY_DATASET || "production";
  const query = `*[_id == $id][0]`;
  const url =
    `https://${projectId}.apicdn.sanity.io/v2025-01-01/data/query/${dataset}` +
    `?query=${encodeURIComponent(query)}&$id=${encodeURIComponent(JSON.stringify(textsDocumentId(locale)))}`;

  try {
    const response = await fetch(url, { next: { revalidate: 60, tags: ["sanity-texts"] } });
    if (!response.ok) return null;
    const { result } = (await response.json()) as { result: unknown };
    return result ?? null;
  } catch {
    return null;
  }
}
