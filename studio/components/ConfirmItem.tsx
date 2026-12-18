import type { ItemProps } from "sanity";

/** Removing a line, a photo or a section asks twice, and says what goes. */
export function ConfirmItem(props: ItemProps) {
  const remove = props.onRemove;
  return props.renderDefault({
    ...props,
    onRemove: () => {
      const label = props.title ? `« ${String(props.title)} »` : "cet élément";
      if (!window.confirm(`Supprimer ${label} ?`)) return;
      if (!window.confirm("Dernière confirmation : la suppression sera visible sur le site après « Sauvegarder et publier ». Continuer ?")) return;
      remove();
    },
  });
}
