import { useState } from "react";
import { Box, Button, Card, Flex, Stack, Text } from "@sanity/ui";
import { set, unset, type ArrayOfPrimitivesInputProps, type ObjectInputProps } from "sanity";
import { BLOCKS, type BlockPage } from "../../lib/sanity/blocks";
import { COLUMNS, placementOf } from "../../lib/sanity/layout";

/* ------------------------------------------------------------------
   The grid, drawn in the Studio: 12 columns and the middle axis.
   ------------------------------------------------------------------ */

const AXIS = "1px dashed #c4503c";
const cols = Array.from({ length: COLUMNS }, (_, i) => i + 1);

/** One element's place: click a first column, then a last one. Presets for the usual places. */
export function GridPlacementInput(props: ObjectInputProps) {
  const place = placementOf(props.value);
  const [pending, setPending] = useState<number | null>(null);

  const put = (col: number, span: number, symmetric = false) =>
    props.onChange([set(col, ["col"]), set(span, ["span"]), set(symmetric, ["symmetric"]), set(place.row, ["row"])]);

  const click = (col: number) => {
    if (pending === null) {
      setPending(col);
      return;
    }
    const start = Math.min(pending, col);
    const end = Math.max(pending, col);
    setPending(null);
    put(start, end - start + 1);
  };

  const presets: [string, number, number, boolean?][] = [
    ["Pleine largeur", 1, 12],
    ["Centré (axe) · 8 col.", 3, 8, true],
    ["Centré (axe) · 6 col.", 4, 6, true],
    ["Centré (axe) · 4 col.", 5, 4, true],
    ["Moitié gauche", 1, 6],
    ["Moitié droite", 7, 6],
    ["Tiers gauche", 1, 4],
    ["Tiers milieu", 5, 4],
    ["Tiers droit", 9, 4],
  ];

  return (
    <Stack gap={3}>
      <Card padding={3} radius={2} border>
        <Stack gap={3}>
          <Text size={1} muted>
            {pending === null
              ? "Cliquez la première colonne, puis la dernière. La ligne pointillée rouge est l'axe de symétrie."
              : `Colonne ${pending} choisie : cliquez la dernière colonne.`}
          </Text>
          <div style={{ position: "relative" }}>
            <div style={{ display: "grid", gridTemplateColumns: `repeat(${COLUMNS}, 1fr)`, gap: 4 }}>
              {cols.map((c) => {
                const inside = c >= place.start && c < place.start + place.span;
                return (
                  <button
                    key={c}
                    type="button"
                    onClick={() => click(c)}
                    title={`Colonne ${c}`}
                    style={{
                      height: 36,
                      border: pending === c ? "2px solid #c4503c" : "1px solid #ccc",
                      borderRadius: 3,
                      background: inside ? "#2b2a27" : "#f4f1eb",
                      color: inside ? "#fff" : "#888",
                      fontSize: 11,
                      cursor: "pointer",
                    }}
                  >
                    {c}
                  </button>
                );
              })}
            </div>
            <div style={{ position: "absolute", top: -6, bottom: -6, left: "50%", borderLeft: AXIS, pointerEvents: "none" }} />
          </div>
          <Text size={1}>
            Colonnes {place.start} à {place.start + place.span - 1} · {place.span} col. sur 12 · ligne {place.row}
            {place.symmetric ? " · centré sur l'axe" : ""}
          </Text>
          <Flex gap={2} wrap="wrap">
            {presets.map(([label, col, span, sym]) => (
              <Button key={label} mode="ghost" fontSize={1} padding={2} text={label} onClick={() => put(col, span, sym)} />
            ))}
            <Button
              mode="bleed"
              fontSize={1}
              padding={2}
              text="Miroir (côté opposé de l'axe)"
              onClick={() => put(COLUMNS - (place.start + place.span - 1) + 1, place.span)}
            />
          </Flex>
        </Stack>
      </Card>
      {props.renderDefault(props)}
    </Stack>
  );
}

const label = (item: Record<string, unknown>) => {
  const pick = (v: unknown) => {
    const en = (v as { en?: unknown } | undefined)?.en;
    const s = Array.isArray(en) ? en[0] : en;
    return typeof s === "string" ? s.replace(/\*/g, "") : "";
  };
  switch (item._type) {
    case "gridText":
      return pick(item.title) || pick(item.label) || pick(item.body) || "Texte";
    case "gridImage":
      return "Photo";
    case "gridButton":
      return `Bouton : ${pick(item.label)}`;
    case "gridRule":
      return "Trait";
    default:
      return "Espace";
  }
};

/** A section: a small map of its elements on the grid, above the usual fields. */
export function GridSectionInput(props: ObjectInputProps) {
  const items = ((props.value as { items?: Record<string, unknown>[] } | undefined)?.items ?? []).map((item) => ({
    item,
    place: placementOf(item.placement),
  }));
  const rows = Math.max(1, ...items.map((i) => i.place.row));

  return (
    <Stack gap={3}>
      <Card padding={3} radius={2} border tone="transparent">
        <Stack gap={2}>
          <Text size={1} weight="semibold">
            Plan de la section (12 colonnes, axe de symétrie en rouge)
          </Text>
          <div style={{ position: "relative" }}>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: `repeat(${COLUMNS}, 1fr)`,
                gridTemplateRows: `repeat(${rows}, minmax(34px, auto))`,
                gap: 4,
                backgroundImage: `repeating-linear-gradient(to right, #f4f1eb 0, #f4f1eb calc((100% - 44px) / 12), transparent calc((100% - 44px) / 12), transparent calc((100% - 44px) / 12 + 4px))`,
              }}
            >
              {items.map(({ item, place }, i) => (
                <div
                  key={String(item._key ?? i)}
                  style={{
                    gridColumn: `${place.start} / span ${place.span}`,
                    gridRow: String(place.row),
                    background: item._type === "gridImage" ? "#d9d4cb" : "#2b2a27",
                    color: item._type === "gridImage" ? "#2b2a27" : "#fff",
                    borderRadius: 3,
                    padding: "6px 8px",
                    fontSize: 11,
                    overflow: "hidden",
                    whiteSpace: "nowrap",
                    textOverflow: "ellipsis",
                    opacity: place.hideOnMobile ? 0.7 : 1,
                  }}
                >
                  {label(item)}
                </div>
              ))}
            </div>
            <div style={{ position: "absolute", top: -6, bottom: -6, left: "50%", borderLeft: AXIS, pointerEvents: "none" }} />
          </div>
          {items.length === 0 && (
            <Text size={1} muted>
              Ajoutez des éléments plus bas : ils apparaîtront ici à leur place.
            </Text>
          )}
        </Stack>
      </Card>
      {props.renderDefault(props)}
    </Stack>
  );
}

/** The order of a page's sections: up and down arrows, and back to the original order. */
export function BlockOrderInput(props: ArrayOfPrimitivesInputProps) {
  const page = String(props.path[props.path.length - 1]) as BlockPage;
  const blocks = BLOCKS[page] ?? [];
  const known = blocks.map((b) => b.key);
  const saved = (Array.isArray(props.value) ? props.value : []).filter((k): k is string => typeof k === "string" && known.includes(k));
  const order = [...new Set(saved), ...known.filter((k) => !saved.includes(k))];
  const title = (key: string) => blocks.find((b) => b.key === key)?.title ?? key;

  const move = (index: number, by: number) => {
    const next = [...order];
    const [item] = next.splice(index, 1);
    next.splice(index + by, 0, item);
    props.onChange(set(next));
  };

  return (
    <Stack gap={2}>
      {order.map((key, index) => (
        <Card key={key} padding={2} radius={2} border>
          <Flex align="center" gap={2}>
            <Box flex={1}>
              <Text size={1}>
                {index + 1}. {title(key)}
              </Text>
            </Box>
            <Button mode="bleed" fontSize={1} padding={2} text="↑" disabled={index === 0} onClick={() => move(index, -1)} />
            <Button mode="bleed" fontSize={1} padding={2} text="↓" disabled={index === order.length - 1} onClick={() => move(index, 1)} />
          </Flex>
        </Card>
      ))}
      <Flex>
        <Button
          mode="ghost"
          tone="caution"
          fontSize={1}
          padding={2}
          text="Revenir à l'ordre d'origine"
          disabled={saved.length === 0}
          onClick={() => {
            if (window.confirm("Remettre les sections de cette page dans leur ordre d'origine ?")) props.onChange(unset());
          }}
        />
      </Flex>
    </Stack>
  );
}
