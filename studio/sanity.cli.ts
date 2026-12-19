import { defineCliConfig } from "sanity/cli";

export default defineCliConfig({
  api: {
    projectId: process.env.SANITY_STUDIO_PROJECT_ID || "m9rfspm2",
    dataset: process.env.SANITY_STUDIO_DATASET || "production",
  },
  // The address the editor is published at: https://em-photography-editeur.sanity.studio
  studioHost: "em-photography-editeur",
});
