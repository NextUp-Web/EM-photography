/** The marker a text carries, so the editor's style can find it: <p {...tx("home.approachBody")}>. */
export const tx = (path: string) => ({ "data-t": path }) as const;
