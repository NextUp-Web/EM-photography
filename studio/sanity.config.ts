import { defineConfig } from "sanity";
import { structureTool } from "sanity/structure";
import { schemaTypes } from "./schemaTypes/texts";

const projectId = process.env.SANITY_STUDIO_PROJECT_ID as string;
const dataset = process.env.SANITY_STUDIO_DATASET || "production";

/* Two documents only — the English words and the French words. They cannot
   be created twice or deleted; the editor just opens one and corrects it. */
const SINGLETONS = new Set(["texts"]);

export default defineConfig({
  name: "em-photography",
  title: "EM Photography — Textes",
  projectId,
  dataset,
  plugins: [
    structureTool({
      structure: (S) =>
        S.list()
          .title("Site")
          .items([
            S.listItem()
              .title("Textes du site (anglais | français)")
              .id("site-texts")
              .child(S.document().schemaType("texts").documentId("site-texts")),
          ]),
    }),
  ],
  schema: {
    types: schemaTypes,
    templates: (templates) => templates.filter(({ schemaType }) => !SINGLETONS.has(schemaType)),
  },
  document: {
    actions: (input, { schemaType }) =>
      SINGLETONS.has(schemaType)
        ? input.filter(({ action }) => action && ["publish", "discardChanges", "restore"].includes(action))
        : input,
  },
});
