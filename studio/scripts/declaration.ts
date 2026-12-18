import { writeFileSync } from "node:fs";
import { schemaTypes } from "../schemaTypes/texts";
import { en } from "../../lib/i18n/en";
import { fr } from "../../lib/i18n/fr";
import { pickEditable } from "../../lib/sanity/editable";

const base = JSON.parse(JSON.stringify(schemaTypes[0]));
const plain = [base];
const strip = (v: unknown, top = true): unknown => {
  if (Array.isArray(v)) return v.map((i) => strip(i, false));
  if (v && typeof v === "object") {
    const o: Record<string, unknown> = {};
    for (const [k, x] of Object.entries(v)) {
      if ((k === "preview" && !(top && o.type === "document")) || k === "validation" || k === "components") continue;
      o[k] = strip(x, false);
    }
    return o;
  }
  return v;
};
const decl = (plain as unknown[])
  .map((t) => JSON.stringify(strip(t)).replace(/"([A-Za-z_][A-Za-z0-9_]*)":/g, "$1:"))
  .join("\n");
writeFileSync(process.argv[2] + "/declaration.txt", decl);
writeFileSync(process.argv[2] + "/doc-en.json", JSON.stringify({ title: "Anglais (EN)", ...pickEditable(en) }));
writeFileSync(process.argv[2] + "/doc-fr.json", JSON.stringify({ title: "Français (FR)", ...pickEditable(fr) }));
console.log(decl.length);
