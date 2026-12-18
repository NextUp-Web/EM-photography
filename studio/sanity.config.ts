import { defineConfig } from "sanity";
import { structureTool } from "sanity/structure";
import { schemaTypes } from "./schemaTypes/texts";
import { PairInput } from "./components/PairInput";
import { PhotoInput } from "./components/PhotoInput";
import { ConfirmItem } from "./components/ConfirmItem";
import { withHistory } from "./components/publishWithHistory";

const projectId = process.env.SANITY_STUDIO_PROJECT_ID as string;
const dataset = process.env.SANITY_STUDIO_DATASET || "production";

/* One document only — it cannot be created twice, duplicated or deleted;
   the editor opens it, corrects it, and saves. */
const SINGLETONS = new Set(["texts"]);

type Loose = Record<string, unknown> & { name?: string; of?: Loose[]; fields?: Loose[] };

/* The editing aids (previews, versions, confirmations) are attached here, so the
   schema files stay plain data. */
const INPUTS: Record<string, unknown> = {
  pairString: PairInput,
  pairText: PairInput,
  pairLines: PairInput,
  pairParas: PairInput,
  fixedPhoto: PhotoInput,
  slotPhoto: PhotoInput,
};
const ITEMS = new Set(["extraPhoto", "textSection", "altItem"]);

const confirmLines = (field: Loose): Loose =>
  field.type === "array" && Array.isArray(field.of)
    ? { ...field, of: field.of.map((member) => ({ ...member, components: { item: ConfirmItem } })) }
    : field;

const equip = (type: Loose): Loose => {
  const name = String(type.name);
  const next: Loose = { ...type };
  if (INPUTS[name]) next.components = { ...(type.components as object), input: INPUTS[name] };
  if (ITEMS.has(name)) next.components = { ...(type.components as object), item: ConfirmItem };
  if (name.startsWith("pair") && Array.isArray(type.fields)) next.fields = type.fields.map(confirmLines);
  return next;
};

export default defineConfig({
  name: "em-photography",
  title: "EM Photography — Textes et photos",
  projectId,
  dataset,
  plugins: [
    structureTool({
      structure: (S) =>
        S.list()
          .title("Site")
          .items([
            S.listItem()
              .title("Textes et photos du site (anglais | français)")
              .id("site-texts")
              .child(S.document().schemaType("texts").documentId("site-texts")),
          ]),
    }),
  ],
  schema: {
    types: (schemaTypes as unknown as Loose[]).map(equip) as never,
    templates: (templates) => templates.filter(({ schemaType }) => !SINGLETONS.has(schemaType)),
  },
  document: {
    // Save = publish, with the two earlier versions of each changed text and photo kept.
    // No delete, no unpublish, no duplicate: the one document can only be corrected.
    actions: (input, { schemaType }) =>
      SINGLETONS.has(schemaType)
        ? input
            .filter(({ action }) => action && ["publish", "discardChanges", "restore"].includes(action))
            .map((action) => (action.action === "publish" ? withHistory(action) : action))
        : input,
  },
});
