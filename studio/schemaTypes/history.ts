/** The two earlier versions, kept by « Sauvegarder et publier ». Shown by the editor, never typed. */
export const historyField = (version: "textVersion" | "photoVersion") => ({
  name: "history",
  title: "Versions précédentes",
  type: "array",
  of: [{ type: version }],
  hidden: true,
});

