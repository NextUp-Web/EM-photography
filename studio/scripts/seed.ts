/* Puts the site's current words into Sanity, once, so the editor starts from
   the real text rather than empty fields. Run from the studio folder:
     npm run seed
   It uses the Sanity login of whoever runs it — no token is stored anywhere. */
import { getCliClient } from "sanity/cli";
import { TEXTS_DOCUMENT_ID } from "../../lib/sanity/editable";
import { seedDocument } from "../../lib/sanity/model";

const client = getCliClient();
const existing = await client.getDocument(TEXTS_DOCUMENT_ID);
if (existing) {
  console.log(`${TEXTS_DOCUMENT_ID}: already exists — left untouched.`);
} else {
  await client.create({ _id: TEXTS_DOCUMENT_ID, _type: "texts", title: "Textes du site", ...seedDocument() });
  console.log(`${TEXTS_DOCUMENT_ID}: created and published.`);
}
