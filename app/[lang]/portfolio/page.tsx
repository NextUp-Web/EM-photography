import Link from "next/link";
import Figure from "@/components/ui/Figure";
import Lines from "@/components/ui/Lines";
import { PORTFOLIO_CLOSING, PORTFOLIO_GRID, PORTFOLIO_GRID_PHONE, type Photo } from "@/lib/data";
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
 * and one photograph with the invitation that closes it.
 */
/**
 * The cascade as the editor left it: the code's frames (minus any she hid,
 * each in her picture if she replaced it), then the ones she added. On the
 * desktop item i goes to column i mod 3; on the phone the code's two
 * columns keep their frames and added ones alternate between them.
 */
function cascade(dict: Dictionary) {
  const photos: Photo[] = [];
  const at = new Map<number, number>();
  PORTFOLIO_GRID.forEach((photo, index) => {
    if (isHiddenPhoto(photo, dict.photoDoc)) return;
    at.set(index, photos.length);
    photos.push(localizePhoto(photo, dict));
  });

  const phone = PORTFOLIO_GRID_PHONE.map((column) =>
    column.flatMap((index) => (at.has(index) ? [at.get(index)!] : [])),
  );
  extraPhotos(dict.photoDoc, ["portfolio"], dict.locale).forEach((photo, n) => {
    phone[n % 2].push(photos.length);
    photos.push(photo);
  });

  const desktop = [0, 1, 2].map((column) =>
    photos.flatMap((_, index) => (index % 3 === column ? [index] : [])),
  );
  return { photos, desktop, phone };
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
        <h1 className={styles.title} id="portfolio-title" {...tx("portfolio.title")}>
          <Rich text={t.title} />
        </h1>
        <span className={styles.rule} aria-hidden="true" />
        {t.tagline.map((paragraph) => (
          <p key={paragraph} className={styles.tagline} {...tx("portfolio.tagline")}>
            <Rich text={paragraph} />
          </p>
        ))}
      </section>

      {/* ---------- The stories — three words under the title ---------- */}
      <AddedSections dict={dict} page="portfolio" after="portfolio.intro" />

      <section data-b="portfolio.stories" className={styles.stories} aria-labelledby="portfolio-stories">
        <p className="label" id="portfolio-stories" {...tx("portfolio.storiesLabel")}>
          <Rich text={t.storiesLabel} />
        </p>
        <ul className={styles.storyList}>
          {t.stories.map((story) => (
            <li key={story} {...tx("portfolio.stories")}>
              <Rich text={story} />
            </li>
          ))}
        </ul>
      </section>

      {/* ---------- The cascade — three columns on the desktop, two on the
          phone, from margin to margin ---------- */}
      <AddedSections dict={dict} page="portfolio" after="portfolio.stories" />

      {[grid.desktop, grid.phone].map((columns, layout) => (
        <section data-b="portfolio.grid"
          key={layout}
          className={`${styles.grid} ${layout === 0 ? styles.gridWide : styles.gridNarrow}`}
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
                    sizes={layout === 0 ? "33vw" : "50vw"}
                  />
                );
              })}
            </div>
          ))}
        </section>
      ))}

      {/* ---------- The invitation — one rectangle, margin to margin ---------- */}
      <AddedSections dict={dict} page="portfolio" after="portfolio.grid" />

      <section data-b="portfolio.closing" className={styles.closing} aria-labelledby="portfolio-invite">
        <Figure
          photo={localizePhoto(PORTFOLIO_CLOSING, dict)}
          ratio={2.2}
          mobileRatio={0.8}
          sizes="100vw"
          className={styles.closingFigure}
        />
        <div className={styles.closingText}>
          <p className={`label ${styles.closingLabel}`} {...tx("portfolio.closingLabel")}><Rich text={t.closingLabel} /></p>
          <h2 className={styles.closingTitle} id="portfolio-invite" {...tx("portfolio.closingTitle")}>
            <Lines lines={t.closingTitle} />
          </h2>
          <Link
            href={localizePath("/contact", lang)}
            className={`btn btn-light ${styles.closingCta}`}
            {...tx("common.enquire")}
          >
            {dict.common.enquire}
          </Link>
        </div>
      </section>
      <AddedSections dict={dict} page="portfolio" />
    </div>
  );
}
