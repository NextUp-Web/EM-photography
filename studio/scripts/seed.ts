/* Puts the site's current words into Sanity, once, so the editor starts from
   the real text rather than empty fields. Run from the studio folder:
     npm run seed
   It uses the Sanity login of whoever runs it — no token is stored anywhere. */
import { getCliClient } from "sanity/cli";
import { en } from "../../lib/i18n/en";
import { fr } from "../../lib/i18n/fr";
import { pickEditable, textsDocumentId } from "../../lib/sanity/editable";

const client = getCliClient();

for (const [locale, dictionary] of [["en", en], ["fr", fr]] as const) {
  const id = textsDocumentId(locale);
  const existing = await client.getDocument(id);
  if (existing) {
    console.log(`${id}: already exists — left untouched.`);
    continue;
  }
  await client.create({ _id: id, _type: "texts", title: locale === "en" ? "Anglais (EN)" : "Français (FR)", ...pickEditable(dictionary) });
  console.log(`${id}: created and published.`);
}
