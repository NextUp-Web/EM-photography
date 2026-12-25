import Link from "next/link";
import Figure from "@/components/ui/Figure";
import Lines from "@/components/ui/Lines";
import { PORTFOLIO_GRID, PORTFOLIO_GRID_PHONE, PORTFOLIO_GRID_WIDE, type Photo } from "@/lib/data";
import { extraPhotos, isHiddenPhoto } from "@/lib/sanity/photos";
import AddedSections from "@/components/sections/AddedSections";
import {
  alternatesFor,
  getDictionary,
  type Dictionary,
  isLocale,
  localizePath,
  localizePhoto,
  type Locale,
} from "@/lib/i18n";
import Rich from "@/components/ui/Rich";
import { tx } from "@/lib/sanity/tx";
import styles from "./page.module.css";

type PageParams = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: PageParams) {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const { meta } = await getDictionary(lang);
  return {
    title: meta.portfolioTitle,
    description: meta.portfolioDescription,
    alternates: alternatesFor("/portfolio", lang),
  };
}

/**
 * On the home page's system: one column on the site's measure, sections
 * separated by --gap-section, type from the one scale. The page opens on
 * its title, centred, then a cascade of photographs from margin to margin,
 * and closes on the ivory band.
 */
/**
 * The cascade as the editor left it: the code's frames (minus any she hid,
 * each in her picture if she replaced it), then the ones she added. The
 * code's columns keep their frames; an added one goes to the shortest column
 * on the desktop, and alternates between the two on the phone.
 */
function cascade(dict: Dictionary) {
  const photos: Photo[] = [];
  const at = new Map<number, number>();
  PORTFOLIO_GRID.forEach((photo, index) => {
    if (isHiddenPhoto(photo, dict.photoDoc)) return;
    at.set(index, photos.length);
    photos.push(localizePhoto(photo, dict));
  });

  const place = (columns: number[][]) =>
    columns.map((column) => column.flatMap((index) => (at.has(index) ? [at.get(index)!] : [])));
  const phone = place(PORTFOLIO_GRID_PHONE);
  const desktop = place(PORTFOLIO_GRID_WIDE);
  /* a column's height, in column widths */
  const height = (column: number[]) =>
    column.reduce((sum, index) => sum + 1 / (photos[index].ratio ?? 1), 0);

  extraPhotos(dict.photoDoc, ["portfolio"], dict.locale).forEach((photo, n) => {
    phone[n % 2].push(photos.length);
    desktop.reduce((a, b) => (height(b) < height(a) ? b : a)).push(photos.length);
    photos.push(photo);
  });

  /* a few pixels apart, the columns are drawn to one foot; further apart
     (frames hidden or added) each keeps its own */
  const heights = desktop.map(height);
  const level = Math.max(...heights) - Math.min(...heights) < 0.1;
  return { photos, desktop, phone, level };
}

export default async function PortfolioPage({ params }: PageParams) {
  const lang = (await params).lang as Locale;
  const dict = await getDictionary(lang);
  const t = dict.portfolio;
  const grid = cascade(dict);

  return (
    <div className="page">
      {/* ---------- Opening — the title, centred ---------- */}
      <section data-b="portfolio.intro" className={styles.intro} aria-labelledby="portfolio-title">
        <p className="label" {...tx("portfolio.label")}><Rich text={t.label} /></p>
        <h1 className={`section-title ${styles.sentence}`} id="portfolio-title" {...tx("portfolio.title")}>
          <Rich text={t.title} />
        </h1>
        <span className="rule" aria-hidden="true" />
        {t.tagline.map((paragraph) => (
          <p key={paragraph} className="copy" {...tx("portfolio.tagline")}>
            <Rich text={paragraph} />
          </p>
        ))}
      </section>

      {/* ---------- The cascade — four columns on the desktop, two on the
          phone, from margin to margin ---------- */}
      <AddedSections dict={dict} page="portfolio" after="portfolio.intro" />

      {[grid.desktop, grid.phone].map((columns, layout) => (
        <section data-b="portfolio.grid"
          key={layout}
          className={`${styles.grid} ${layout === 0 ? styles.gridWide : styles.gridNarrow} ${layout === 0 && grid.level ? styles.level : ""}`}
          aria-label={t.photographs}
        >
          {columns.map((indices, column) => (
            <div key={column} className={styles.column}>
              {indices.map((index) => {
                const photo = grid.photos[index];
                return (
                  <Figure
                    key={photo.src}
                    photo={photo}
                    ratio={photo.ratio ?? 1}
                    sizes={layout === 0 ? "25vw" : "50vw"}
                  />
                );
              })}
            </div>
          ))}
        </section>
      ))}

      {/* ---------- Ivory band — the closing words and the way to write ---------- */}
      <AddedSections dict={dict} page="portfolio" after="portfolio.grid" />

      <section data-b="portfolio.end" className="panel" aria-labelledby="portfolio-end">
        <h2 className="section-title" id="portfolio-end" {...tx("portfolio.endTitle")}>
          <Lines lines={t.endTitle} />
        </h2>
        <p className={`panel-sub ${styles.oneLine}`} {...tx("portfolio.endBody")}><Rich text={t.endBody} /></p>
        <Link href={localizePath("/contact", lang)} className="btn btn-dark" {...tx("portfolio.endCta")}>
          <Rich text={t.endCta} />
        </Link>
      </section>

      <AddedSections dict={dict} page="portfolio" after="portfolio.end" />
      <AddedSections dict={dict} page="portfolio" />
    </div>
  );
}
