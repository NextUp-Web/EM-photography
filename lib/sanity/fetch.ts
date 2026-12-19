import { cache } from "react";
import { draftMode } from "next/headers";
import { TEXTS_DOCUMENT_ID } from "./editable";

/** True only for an editor who opened the preview from the Studio (Draft Mode + a read key). */
async function previewToken(): Promise<string | null> {
  const token = process.env.SANITY_API_READ_TOKEN;
  if (!token) return null;
  try {
    return (await draftMode()).isEnabled ? token : null;
  } catch {
    return null; // outside a request (build): the published words
  }
}

/**
 * Reads the texts document from Sanity's public CDN (published version
 * only). Without SANITY_PROJECT_ID — or if Sanity cannot be reached — it
 * returns null and the site simply uses the words in the code, so the site
 * never depends on Sanity being up.
 */
export const fetchTexts = cache(async (): Promise<Record<string, unknown> | null> => {
  const projectId = process.env.SANITY_PROJECT_ID;
  if (!projectId) return null;

  const dataset = process.env.SANITY_DATASET || "production";
  const query = `*[_id == $id][0]`;
  const params = `query=${encodeURIComponent(query)}&$id=${encodeURIComponent(JSON.stringify(TEXTS_DOCUMENT_ID))}`;
  const token = await previewToken();

  try {
    // In the Studio's preview: the editor's unpublished draft, read fresh each time.
    const response = token
      ? await fetch(
          `https://${projectId}.api.sanity.io/v2025-01-01/data/query/${dataset}?${params}&perspective=drafts`,
          { headers: { Authorization: `Bearer ${token}` }, cache: "no-store" },
        )
      : await fetch(`https://${projectId}.apicdn.sanity.io/v2025-01-01/data/query/${dataset}?${params}`, {
          next: { revalidate: 60, tags: ["sanity-texts"] },
        });
    if (!response.ok) return null;
    const { result } = (await response.json()) as { result: Record<string, unknown> | null };
    return result ?? null;
  } catch {
    return null;
  }
});
