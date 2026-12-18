import { Box, Button, Card, Flex, Stack, Text } from "@sanity/ui";
import { set, type ObjectInputProps } from "sanity";
import { plain, when } from "./format";
import { readTextVersion } from "../lib/history";

/** A text in both languages, with its two earlier versions underneath. */
export function PairInput(props: ObjectInputProps) {
  const value = props.value as { history?: unknown[] } | undefined;
  const versions = (value?.history ?? []).map((v) => ({ raw: v as { savedAt?: string }, text: readTextVersion(v) })).filter((v) => v.text);

  const restore = (text: { en: unknown; fr: unknown }, which: "both" | "en" | "fr") => {
    const what = which === "both" ? "les deux langues" : which === "en" ? "l'anglais" : "le français";
    if (!window.confirm(`Revenir à cette version pour ${what} ? Le texte actuel reste dans les versions précédentes après « Sauvegarder et publier ».`)) return;
    const patches = [];
    if (which !== "fr" && text.en !== undefined && text.en !== null) patches.push(set(text.en, ["en"]));
    if (which !== "en" && text.fr !== undefined && text.fr !== null) patches.push(set(text.fr, ["fr"]));
    if (patches.length) props.onChange(patches);
  };

  return (
    <Stack space={2}>
      {props.renderDefault(props)}
      {versions.length > 0 && (
        <details>
          <summary style={{ cursor: "pointer", fontSize: 12, opacity: 0.7 }}>
            Versions précédentes ({versions.length})
          </summary>
          <Stack space={2} paddingTop={2}>
            {versions.map((v, i) => (
              <Card key={i} padding={3} radius={2} border tone="transparent">
                <Stack space={3}>
                  <Text size={0} muted>
                    Version enregistrée le {when(v.raw.savedAt)}
                  </Text>
                  <Flex gap={3}>
                    <Box flex={1}>
                      <Text size={1} style={{ whiteSpace: "pre-wrap" }}>
                        <strong>EN</strong> {plain(v.text!.en)}
                      </Text>
                    </Box>
                    <Box flex={1}>
                      <Text size={1} style={{ whiteSpace: "pre-wrap" }}>
                        <strong>FR</strong> {plain(v.text!.fr)}
                      </Text>
                    </Box>
                  </Flex>
                  <Flex gap={2}>
                    <Button mode="ghost" fontSize={1} padding={2} text="Revenir à cette version" onClick={() => restore(v.text!, "both")} />
                    <Button mode="bleed" fontSize={1} padding={2} text="EN seulement" onClick={() => restore(v.text!, "en")} />
                    <Button mode="bleed" fontSize={1} padding={2} text="FR seulement" onClick={() => restore(v.text!, "fr")} />
                  </Flex>
                </Stack>
              </Card>
            ))}
          </Stack>
        </details>
      )}
    </Stack>
  );
}
