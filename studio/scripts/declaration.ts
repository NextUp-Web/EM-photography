/* Writes the schema as the one-line declaration the hosted Studio is
   deployed with, and the first document to import.
     npx tsx scripts/declaration.ts <output folder> */
import { writeFileSync } from "node:fs";
import { schemaTypes } from "../schemaTypes/texts";
import { photoTypes, photosField, addedSectionsField } from "../schemaTypes/photos";
import { seedDocument } from "../../lib/sanity/model";

const strip = (v: unknown, top = true): unknown => {
  if (Array.isArray(v)) return v.map((i) => strip(i, false));
  if (v && typeof v === "object") {
    const o: Record<string, unknown> = {};
    for (const [k, x] of Object.entries(v)) {
      if (k === "preview" || k === "validation" || k === "components") continue;
      o[k] = strip(x, false);
    }
    return o;
  }
  return v;
};
const plain = JSON.parse(JSON.stringify(schemaTypes)) as unknown[];
const decl = plain
  .map((t) => JSON.stringify(strip(t)).replace(/"([A-Za-z_][A-Za-z0-9_]*)":/g, "$1:"))
  .join("\n");
const out = process.argv[2];
writeFileSync(out + "/declaration.txt", decl);
writeFileSync(out + "/doc.json", JSON.stringify({ title: "Textes du site", ...seedDocument() }));
console.log("declaration", decl.length, "document", JSON.stringify(seedDocument()).length);

const one = (v: unknown) => JSON.stringify(strip(JSON.parse(JSON.stringify(v)))).replace(/"([A-Za-z_][A-Za-z0-9_]*)":/g, "$1:");
writeFileSync(out + "/photo-types.txt", photoTypes.map(one).join("\n"));
writeFileSync(out + "/photos-field.txt", one(photosField));
writeFileSync(out + "/sections-field.txt", one(addedSectionsField));
