import { Box, Button, Card, Flex, Stack, Text } from "@sanity/ui";
import { set, unset, useClient, type ObjectInputProps, type PatchEvent } from "sanity";
import { thumb, when } from "./format";
import { ORIGINALS, SITE_URL } from "../lib/originals";

type Photo = {
  asset?: { _ref?: string };
  crop?: unknown;
  hotspot?: unknown;
  history?: { asset?: { _ref?: string }; crop?: unknown; hotspot?: unknown; savedAt?: string }[];
};

type Patch = { type: string; path: unknown[] };
const patchesOf = (event: unknown): Patch[] =>
  Array.isArray(event) ? (event as Patch[]) : ((event as PatchEvent | undefined)?.patches as unknown as Patch[]) ?? [];

/** A photograph slot: what is on the site now, her picture, and the two earlier ones. */
export function PhotoInput(props: ObjectInputProps) {
  const client = useClient({ apiVersion: "2025-01-01" });
  const { projectId, dataset } = client.config() as { projectId: string; dataset: string };
  const cdn = { projectId, dataset };
  const value = props.value as Photo | undefined;
  const original = ORIGINALS[props.path.map(String).join(".")];
  const versions = value?.history ?? [];
  const replaced = !!value?.asset?._ref;

  const clearPicture = () => {
    const first = "Retirer cette photo ? Le cadre reviendra à la photo d'origine du site.";
    if (!window.confirm(first)) return false;
    return window.confirm("Dernière confirmation : retirer cette photo ? Elle restera dans les versions précédentes après « Sauvegarder et publier ».");
  };

  const emptied = () => props.onChange([unset(["asset"]), unset(["crop"]), unset(["hotspot"])]);

  // The picture's own "remove" asks twice, and never throws the history away.
  const onChange = (event: unknown) => {
    const patches = patchesOf(event);
    const removes = patches.some((p) => p.type === "unset" && (p.path.length === 0 || p.path[0] === "asset"));
    const replaces = patches.some((p) => p.type === "set" && p.path[0] === "asset");
    if (removes && !replaces) {
      if (clearPicture()) emptied();
      return;
    }
    props.onChange(event as never);
  };

  const restore = (v: NonNullable<Photo["history"]>[number]) => {
    if (!window.confirm("Remettre cette ancienne photo dans ce cadre ? Seule cette photo change ; la photo actuelle reste dans les versions précédentes après « Sauvegarder et publier ».")) return;
    props.onChange([
      set(v.asset, ["asset"]),
      v.crop ? set(v.crop, ["crop"]) : unset(["crop"]),
      v.hotspot ? set(v.hotspot, ["hotspot"]) : unset(["hotspot"]),
    ]);
  };

  return (
    <Stack space={3}>
      {original && (
        <Card padding={2} radius={2} border tone="transparent">
          <Flex gap={3} align="center">
            <img
              src={`${SITE_URL}${original}`}
              alt="Photo d'origine du site"
              style={{ width: 96, height: 96, objectFit: "cover", borderRadius: 3 }}
            />
            <Stack space={2}>
              <Text size={1}>
                <strong>Photo d'origine du site</strong>
              </Text>
              <Text size={0} muted>
                {replaced ? "Remplacée par votre photo ci-dessous." : "C'est la photo affichée tant que vous n'en importez pas."}
              </Text>
              {replaced && <Button mode="ghost" tone="critical" fontSize={1} padding={2} text="Revenir à la photo d'origine" onClick={() => clearPicture() && emptied()} />}
            </Stack>
          </Flex>
        </Card>
      )}

      {props.renderDefault({ ...props, onChange: onChange as never })}

      {versions.length > 0 && (
        <details>
          <summary style={{ cursor: "pointer", fontSize: 12, opacity: 0.7 }}>Photos précédentes ({versions.length})</summary>
          <Flex gap={3} paddingTop={2} wrap="wrap">
            {versions.map((v, i) => {
              const src = thumb(v.asset?._ref, cdn, 240);
              return (
                <Card key={i} padding={2} radius={2} border tone="transparent" style={{ width: 150 }}>
                  <Stack space={2}>
                    {src ? <img src={src} alt="" style={{ width: "100%", height: 100, objectFit: "cover", borderRadius: 3 }} /> : <Box style={{ height: 100 }} />}
                    <Text size={0} muted>
                      Enregistrée le {when(v.savedAt)}
                    </Text>
                    <Button mode="ghost" fontSize={1} padding={2} text="Remettre celle-ci" onClick={() => restore(v)} />
                  </Stack>
                </Card>
              );
            })}
          </Flex>
        </details>
      )}
    </Stack>
  );
}
