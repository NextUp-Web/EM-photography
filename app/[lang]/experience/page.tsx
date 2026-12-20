import Link from "next/link";
import Figure from "@/components/ui/Figure";
import Reviews from "@/components/sections/Reviews";
import Lines from "@/components/ui/Lines";
import { EXPERIENCE_COLLECTIONS, EXPERIENCE_REVIEWS } from "@/lib/data";
import {
  alternatesFor,
  getDictionary,
  isLocale,
  localizePath,
  localizePhoto,
  type Locale,
} from "@/lib/i18n";
import Rich from "@/components/ui/Rich";
import { tx } from "@/lib/sanity/tx";
import AddedSections from "@/components/sections/AddedSections";
import styles from "./page.module.css";

type PageParams = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: PageParams) {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const { meta } = await getDictionary(lang);
  return {
    title: meta.experienceTitle,
    description: meta.experienceDescription,
    alternates: alternatesFor("/experience", lang),
  };
}

/**
 * On the site's system: one column on the shared measure, sections
 * separated by --gap-section, type from the one scale. The page opens as
 * the portfolio does — its title, centred, and the words under it — then
 * four collections, text and photograph side by side, alternating; the
 * clients' reviews over one photograph; the pricing guide; and the four
 * steps of the process in a row.
 */
export default async function ExperiencePage({ params }: PageParams) {
  const lang = (await params).lang as Locale;
  const dict = await getDictionary(lang);
  const t = dict.experience;

  return (
    <div className="page">
      {/* ---------- Opening — the title, centred, as on the portfolio ---------- */}
      <section data-b="experience.hero" className={styles.intro} aria-labelledby="experience-title">
        <h1 className={styles.introTitle} id="experience-title" {...tx("experience.title")}>
          <Rich text={t.title[0]} />
        </h1>
        <span className={styles.rule} aria-hidden="true" />
        <p className={styles.tagline} {...tx("experience.intro")}>
          <Rich text={t.intro} />
        </p>
        {t.title.slice(1).map((paragraph) => (
          <p key={paragraph} className={styles.tagline} {...tx("experience.title")}>
            <Rich text={paragraph} />
          </p>
        ))}
      </section>

      {/* ---------- The collections — text and photograph, alternating ---------- */}
      <AddedSections dict={dict} page="experience" after="experience.hero" />

      <div data-b="experience.collections" className={styles.collections}>
        {t.collections.map((collection, index) => (
          <section
            key={collection.number}
            className={`${styles.collection} ${index % 2 === 1 ? styles.reverse : ""}`}
            aria-labelledby={`collection-${collection.number}`}
          >
            <div className={styles.text}>
              <p className={`label ${styles.number}`} {...tx(`experience.collections.i${index}.number`)}>
                {collection.number}
                <span className={styles.numberRule} aria-hidden="true" />
              </p>
              <h2 className={styles.title} id={`collection-${collection.number}`} {...tx(`experience.collections.i${index}.title`)}>
                <Lines lines={collection.title} />
              </h2>
              {collection.body.map((paragraph) => (
                <p key={paragraph} className={styles.body} {...tx(`experience.collections.i${index}.body`)}>
                  <Rich text={paragraph} />
                </p>
              ))}
              <p className={styles.note} {...tx(`experience.collections.i${index}.note`)}><Rich text={collection.note} /></p>
            </div>

            <Figure
              photo={localizePhoto(EXPERIENCE_COLLECTIONS[index], dict)}
              ratio={0.96}
              mobileRatio={1.1}
              sizes="(max-width: 860px) 100vw, 50vw"
              className={styles.photo}
            />
          </section>
        ))}
      </div>

      {/* ---------- Kind words — the reviews over one photograph ---------- */}
      <AddedSections dict={dict} page="experience" after="experience.collections" />

      <section data-b="experience.reviews" className={styles.reviews} aria-label={t.reviewsLabel}>
        <Reviews
          reviews={t.reviews}
          path="experience.reviews"
          photo={localizePhoto(EXPERIENCE_REVIEWS, dict)}
          previousLabel={t.previousReview}
          nextLabel={t.nextReview}
        />
      </section>

      {/* ---------- The pricing guide ---------- */}
      <AddedSections dict={dict} page="experience" after="experience.reviews" />

      <div data-b="experience.pricing" className={styles.pricing}>
        <Link href={localizePath("/contact", lang)} className="btn btn-dark" {...tx("experience.closingCta")}>
          <Rich text={t.closingCta} />
        </Link>
      </div>

      {/* ---------- The process — four steps, side by side ---------- */}
      <AddedSections dict={dict} page="experience" after="experience.pricing" />

      <section data-b="experience.process" className={styles.process} aria-labelledby="process">
        <p className="label" id="process" {...tx("experience.processLabel")}>
          <Rich text={t.processLabel} />
        </p>
        <ol className={styles.steps}>
          {t.steps.map((step, index) => (
            <li key={step.title} className={styles.step}>
              <p className={styles.stepTitle} {...tx(`experience.steps.i${index}.title`)}>
                <span className={styles.stepNumber}>{`0${index + 1}`}</span> {"\u2014"} <Rich text={step.title} />
              </p>
              <p className={styles.stepBody} {...tx(`experience.steps.i${index}.body`)}><Rich text={step.body} /></p>
            </li>
          ))}
        </ol>
      </section>

      <AddedSections dict={dict} page="experience" after="experience.process" />
      <AddedSections dict={dict} page="experience" />
    </div>
  );
}

