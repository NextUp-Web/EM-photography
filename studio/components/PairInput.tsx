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

  const hidden = (props.value as { hidden?: boolean } | undefined)?.hidden === true;
  const toggleHidden = () => {
    if (!hidden) {
      if (!window.confirm("Masquer ce texte sur le site ? Il n'est pas effacé : vous pourrez le réafficher.")) return;
      if (!window.confirm("Dernière confirmation : retirer ce texte du site après « Sauvegarder et publier » ?")) return;
      props.onChange(set(true, ["hidden"]));
    } else {
      props.onChange(set(false, ["hidden"]));
    }
  };

  const kind = props.schemaType.name;
  const current = props.value as { en?: unknown; fr?: unknown } | undefined;
  const append = (addition: string) => {
    const patches = (["en", "fr"] as const).map((code) => {
      const text = typeof current?.[code] === "string" ? (current[code] as string) : "";
      return set(`${text}${addition}`, [code]);
    });
    props.onChange(patches);
  };
  const canInsert = kind === "pairText" || kind === "pairString";

  return (
    <Stack gap={2}>
      {props.renderDefault(props)}
      {canInsert && (
        <Flex gap={2} wrap="wrap" align="center">
          <Text size={0} muted>Ajouter à la fin (EN et FR) :</Text>
          {kind === "pairText" && <Button mode="bleed" fontSize={1} padding={2} text="• Puce" onClick={() => append("\n- ")} />}
          {kind === "pairText" && <Button mode="bleed" fontSize={1} padding={2} text="— Trait" onClick={() => append("\n---\n")} />}
          <Button mode="bleed" fontSize={1} padding={2} text="| Séparateur vertical" onClick={() => append(" | ")} />
        </Flex>
      )}
      <Flex gap={2} align="center">
        <Button
          mode="ghost"
          tone={hidden ? "positive" : "critical"}
          fontSize={1}
          padding={2}
          text={hidden ? "Réafficher ce texte sur le site" : "Masquer ce texte sur le site"}
          onClick={toggleHidden}
        />
        {hidden && <Text size={1} muted>Masqué sur le site</Text>}
      </Flex>
      <details>
        <summary style={{ cursor: "pointer", fontSize: 12, opacity: 0.7 }}>Aide : gras, puces, séparateurs</summary>
        <Text size={1} muted style={{ whiteSpace: "pre-wrap" }}>
          {"**gras**  *italique*  __souligné__\nUne ligne qui commence par « - » : une puce.\nUne ligne « --- » : un trait fin.\n« mot | mot » : un séparateur vertical entre deux mots.\nUn retour à la ligne reste un retour à la ligne."}
        </Text>
      </details>
      {versions.length > 0 && (
        <details>
          <summary style={{ cursor: "pointer", fontSize: 12, opacity: 0.7 }}>
            Versions précédentes ({versions.length})
          </summary>
          <Stack gap={2} paddingTop={2}>
            {versions.map((v, i) => (
              <Card key={i} padding={3} radius={2} border tone="transparent">
                <Stack gap={3}>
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
