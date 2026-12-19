import type { Photo } from "../data";
import {
  COLLECTIONS,
  EXPERIENCE_CLOSING,
  EXPERIENCE_COLLECTIONS,
  EXPERIENCE_HERO,
  PHOTOS,
  PORTFOLIO_CLOSING,
  PORTFOLIO_GRID,
  SELECTED_STORIES,
} from "../data";
import { storyKey } from "./editable";

/* ------------------------------------------------------------------
   The photographs the editor may replace — and only in the places the
   site already has for them.

   Every frame on the site is a fixed slot: the layout, the crop ratio
   and the monochrome treatment belong to the slot, never to the image.
   The editor can swap the picture, move its focus point, crop it, and —
   in the three galleries — hide a frame or add frames at the end. A slot
   she leaves empty keeps the photograph that is in the code.
   ------------------------------------------------------------------ */

export type SlotDef = {
  field: string;
  title: string;
  photo: Photo;
  hideable: boolean;
};

export type SlotGroup = {
  /** where the group sits in the Sanity document: photos.<path…> */
  path: string[];
  title: string;
  slots: SlotDef[];
  /** the field that holds images added after the existing ones, when the gallery allows it */
  extraField?: string;
};

const pad = (n: number) => String(n).padStart(2, "0");
const glance = (photo: Photo) => photo.alt.length > 52 ? `${photo.alt.slice(0, 50)}…` : photo.alt;

const NAMED: Record<keyof typeof PHOTOS, [group: string, label: string]> = {
  homeHeroMain: ["home", "Grande photo du haut"],
  homeHeroSide: ["home", "Petite photo du haut (posée sur la grande)"],
  approachOne: ["home", "Approche — photo 1"],
  approachTwo: ["home", "Approche — photo 2"],
  aboutPortrait: ["home", "Portrait « À propos »"],
  homeInvite: ["home", "Photo finale (invitation)"],
  aboutHero: ["about", "Photo d'ouverture"],
  aboutLead: ["about", "Portrait principal"],
  aboutLeadInset: ["about", "Petite photo posée sur le portrait"],
  aboutTrace: ["about", "Photo à côté de « Plus qu'un souvenir »"],
  aboutVertical: ["about", "Grande photo verticale"],
  contactHero: ["contact", "Photo principale"],
};

const GROUP_TITLES: Record<string, string> = {
  home: "Page Accueil — photos fixes",
  about: "Page À propos — photos fixes",
  contact: "Page Contact — photo",
};

function named(group: string): SlotGroup {
  return {
    path: [group],
    title: GROUP_TITLES[group],
    slots: (Object.keys(NAMED) as (keyof typeof PHOTOS)[])
      .filter((key) => NAMED[key][0] === group)
      .map((key) => ({
        field: key,
        title: `${NAMED[key][1]} — ${glance(PHOTOS[key])}`,
        photo: PHOTOS[key],
        hideable: false,
      })),
  };
}

export const PHOTO_GROUPS: SlotGroup[] = [
  named("home"),
  {
    path: ["selected"],
    title: "Accueil — galerie « Sélection d'histoires »",
    extraField: "extra",
    slots: SELECTED_STORIES.map((photo, i) => ({
      field: `s${pad(i)}`,
      title: `Photo ${i + 1} — ${glance(photo)}`,
      photo,
      hideable: true,
    })),
  },
  {
    path: ["experience"],
    title: "Page Experience — photos fixes",
    slots: [
      { field: "hero", title: `Photo d'ouverture — ${glance(EXPERIENCE_HERO)}`, photo: EXPERIENCE_HERO, hideable: false },
      ...EXPERIENCE_COLLECTIONS.map((photo, i) => ({
        field: `c${i + 1}`,
        title: `Collection ${i + 1} — ${glance(photo)}`,
        photo,
        hideable: false,
      })),
      { field: "closing", title: `Grande photo de fin — ${glance(EXPERIENCE_CLOSING)}`, photo: EXPERIENCE_CLOSING, hideable: false },
    ],
  },
  named("about"),
  named("contact"),
  {
    path: ["portfolio"],
    title: "Page Portfolio — grille de photos",
    extraField: "extra",
    slots: [
      ...PORTFOLIO_GRID.map((photo, i) => ({
        field: `g${pad(i)}`,
        title: `Photo ${i + 1} — ${glance(photo)}`,
        photo,
        hideable: true,
      })),
      {
        field: "closing",
        title: `Grande photo de fin — ${glance(PORTFOLIO_CLOSING)}`,
        photo: PORTFOLIO_CLOSING,
        hideable: false,
      },
    ],
  },
  ...COLLECTIONS.map<SlotGroup>((collection) => ({
    path: ["stories", storyKey(collection.slug)],
    title: `Reportage ${collection.name} — photos`,
    extraField: "extra",
    slots: collection.photos.map((photo, i) => ({
      field: `p${pad(i)}`,
      title: `${i === 0 ? "Grande photo d'ouverture" : `Photo ${i + 1}`} — ${glance(photo)}`,
      photo,
      hideable: true,
    })),
  })),
];

/** Which slot a photograph of the code belongs to. */
const SLOT_OF = new Map<Photo, { group: SlotGroup; slot: SlotDef }>();
for (const group of PHOTO_GROUPS) for (const slot of group.slots) SLOT_OF.set(slot.photo, { group, slot });

/* ------------------------------------------------------------------
   Reading the document
   ------------------------------------------------------------------ */

type Doc = Record<string, unknown> | undefined | null;

const dig = (value: unknown, path: string[]): unknown =>
  path.reduce<unknown>(
    (node, key) => (node && typeof node === "object" ? (node as Record<string, unknown>)[key] : undefined),
    value,
  );

const REF = /^image-([A-Za-z0-9]+)-(\d+)x(\d+)-([a-z0-9]+)$/;
const clamp = (n: number) => Math.min(1, Math.max(0, n));

export type Resolved = { src: string; position: string };

/** A Sanity image (with its crop and focus point) as an address the site can print. */
export function resolveImage(image: unknown): Resolved | null {
  const projectId = process.env.SANITY_PROJECT_ID;
  if (!projectId || !image || typeof image !== "object") return null;
  const img = image as {
    asset?: { _ref?: string };
    crop?: { top?: number; bottom?: number; left?: number; right?: number };
    hotspot?: { x?: number; y?: number };
  };
  const match = REF.exec(img.asset?._ref ?? "");
  if (!match) return null;

  const [, id, width, height, ext] = match;
  const W = Number(width);
  const H = Number(height);
  const dataset = process.env.SANITY_DATASET || "production";

  const left = clamp(img.crop?.left ?? 0);
  const right = clamp(img.crop?.right ?? 0);
  const top = clamp(img.crop?.top ?? 0);
  const bottom = clamp(img.crop?.bottom ?? 0);
  const cropW = Math.max(0.05, 1 - left - right);
  const cropH = Math.max(0.05, 1 - top - bottom);

  const params: string[] = [];
  if (left || right || top || bottom) {
    params.push(
      `rect=${Math.round(left * W)},${Math.round(top * H)},${Math.round(cropW * W)},${Math.round(cropH * H)}`,
    );
  }
  params.push("w=2400", "fit=max", "auto=format", "q=85");

  const hx = img.hotspot?.x;
  const hy = img.hotspot?.y;
  const position =
    typeof hx === "number" && typeof hy === "number"
      ? `${Math.round(clamp((hx - left) / cropW) * 100)}% ${Math.round(clamp((hy - top) / cropH) * 100)}%`
      : "center";

  return {
    src: `https://cdn.sanity.io/images/${projectId}/${dataset}/${id}-${width}x${height}.${ext}?${params.join("&")}`,
    position,
  };
}

const slotImage = (photoDoc: Doc, group: SlotGroup, slot: SlotDef) =>
  dig(photoDoc, [...group.path, slot.field]) as { hidden?: boolean } | undefined;

/** The photograph as the editor left it: her picture in the same frame, or the code's own. */
export function withEditorPhoto<P extends Photo>(photo: P, photoDoc: Doc): P {
  const found = SLOT_OF.get(photo);
  if (!found) return photo;
  const resolved = resolveImage(slotImage(photoDoc, found.group, found.slot));
    // Her picture is shown as it is: in colour, even where the original frame was monochrome.
  return resolved ? { ...photo, src: resolved.src, position: resolved.position, bw: false } : photo;
}

/** True when the editor chose to hide this frame (galleries only). */
export function isHiddenPhoto(photo: Photo, photoDoc: Doc): boolean {
  const found = SLOT_OF.get(photo);
  if (!found || !found.slot.hideable) return false;
  return slotImage(photoDoc, found.group, found.slot)?.hidden === true;
}

const SHAPES: Record<string, number> = { tall: 0.75, square: 1, wide: 1.33 };

/** Photographs the editor added at the end of a gallery, in her order. */
export function extraPhotos(photoDoc: Doc, path: string[], locale: string): Photo[] {
  const list = dig(photoDoc, [...path, "extra"]);
  if (!Array.isArray(list)) return [];
  const out: Photo[] = [];
  for (const item of list as Record<string, unknown>[]) {
    const resolved = resolveImage(item?.image);
    if (!resolved) continue;
    const alt = item?.alt as Record<string, unknown> | undefined;
    const shape = typeof item?.shape === "string" ? SHAPES[item.shape] : undefined;
    out.push({
      src: resolved.src,
      position: resolved.position,
      alt: typeof alt?.[locale] === "string" ? (alt[locale] as string) : "",
      ...(shape ? { ratio: shape } : {}),
    });
  }
  return out;
}
