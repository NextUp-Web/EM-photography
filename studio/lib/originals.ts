import { PHOTO_GROUPS } from "../../lib/sanity/photos";

/** The site the original photographs are shown from, so the editor sees what is there now. */
export const SITE_URL = (process.env.SANITY_STUDIO_SITE_URL || "https://em-photography.vercel.app").replace(/\/$/, "");

/** "photos.home.homeHeroMain" → "/images/v3/home/hero.webp" — the photograph the code ships for that frame. */
export const ORIGINALS: Record<string, string> = {};
for (const group of PHOTO_GROUPS) {
  for (const slot of group.slots) {
    ORIGINALS[["photos", ...group.path, slot.field].join(".")] = slot.photo.src;
  }
}
