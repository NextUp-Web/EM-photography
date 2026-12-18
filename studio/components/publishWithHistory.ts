import { useDocumentOperation, type DocumentActionComponent } from "sanity";
import { historyChanges } from "../lib/history";

/** « Sauvegarder et publier » : garde les 2 versions précédentes de chaque texte et photo modifiés. */
export const withHistory =
  (original: DocumentActionComponent): DocumentActionComponent =>
  (props) => {
    const base = original(props);
    const { patch } = useDocumentOperation(props.id, props.type);
    if (!base) return base;
    return {
      ...base,
      label: "Sauvegarder et publier",
      onHandle: () => {
        const changes = historyChanges(props.draft, props.published);
        if (changes.length) patch.execute(changes.map((c) => ({ set: { [c.path]: c.value } })));
        base.onHandle?.();
      },
    };
  };
