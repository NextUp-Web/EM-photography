/* ------------------------------------------------------------------
   The page's sections, by name.

   Every top-level section of a page carries data-b="page.key". The editor
   may hide any of them (the words stay stored and come back with one tick),
   and may set a new text section right after any of them. Nothing here
   moves or changes a section.
   ------------------------------------------------------------------ */

export type BlockPage = "home" | "experience" | "portfolio" | "about" | "contact";

export const BLOCKS: Record<BlockPage, { key: string; title: string }[]> = {
  home: [
    { key: "home.hero", title: "Les deux grandes images du début" },
    { key: "home.philosophy", title: "Philosophy — Where refined imagery meets genuine emotion" },
    { key: "home.place", title: "Wedding & Portrait Photographer / based in Lausanne, Switzerland (2 lignes)" },
    { key: "home.approach", title: "The approach (images et texte)" },
    { key: "home.panel1", title: "Premier panneau ivoire" },
    { key: "home.stories", title: "Selected stories" },
    { key: "home.aboutPreview", title: "Aperçu À propos" },
    { key: "home.panel2", title: "Second panneau ivoire" },
    { key: "home.experience", title: "Bouton « Discover the experience »" },
    { key: "home.kindWords", title: "Kind words (avis clients qui défilent)" },
    { key: "home.invite", title: "Invitation finale (bouton)" },
  ],
  experience: [
    { key: "experience.hero", title: "Introduction (titre et texte)" },
    { key: "experience.collections", title: "Les 4 blocs de prestations" },
    { key: "experience.reviews", title: "Avis clients sur la photo" },
    { key: "experience.pricing", title: "Bouton « Request the pricing guide »" },
    { key: "experience.process", title: "The process (4 étapes)" },
  ],
  portfolio: [
    { key: "portfolio.intro", title: "Introduction" },
    { key: "portfolio.grid", title: "Grille de photos" },
    { key: "portfolio.end", title: "Panneau ivoire sous la grille (bouton)" },
  ],
  about: [
    { key: "about.opening", title: "Behind the lens" },
    { key: "about.trace", title: "My philosophy" },
    { key: "about.panel1", title: "Panneau ivoire" },
    { key: "about.portrait", title: "Portrait vertical" },
    { key: "about.invite", title: "Invitation finale" },
  ],
  contact: [
    { key: "contact.hero", title: "Get in touch (titre)" },
    { key: "contact.photo", title: "Photo" },
    { key: "contact.enquiry", title: "Share your vision (formulaire)" },
  ],
};

export const BLOCK_PAGES = Object.keys(BLOCKS) as BlockPage[];
export const ALL_BLOCKS = BLOCK_PAGES.flatMap((page) => BLOCKS[page]);
export const BLOCK_KEYS = new Set(ALL_BLOCKS.map((block) => block.key));
