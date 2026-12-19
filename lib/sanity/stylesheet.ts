import { fetchTexts } from "./fetch";
import { buildStyleSheet } from "./styles";

/** The editor's styles for a language, as a ready stylesheet ("" if none). */
export async function getStyleSheet(): Promise<string> {
  const doc = (await fetchTexts()) as { styles?: unknown; hiddenBlocks?: unknown } | null;
  return buildStyleSheet(doc?.styles, doc);
}
