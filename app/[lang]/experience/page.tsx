import Link from "next/link";
import Figure from "@/components/ui/Figure";
import Lines from "@/components/ui/Lines";
import { EXPERIENCE_CLOSING, EXPERIENCE_COLLECTIONS, EXPERIENCE_HERO } from "@/lib/data";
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
 * separated by --gap-section, type from the one scale. A hero with the
 * page's title, four collections — text and photograph side by side,
 * alternating — the four steps of the process in a row, and one
 * photograph with the closing invitation.
 */
export default async function ExperiencePage({ params }: PageParams) {
  const lang = (await params).lang as Locale;
  const dict = await getDictionary(lang);
  const t = dict.experience;

  return (
    <div className="page">
      {/* ---------- Hero — the title over the photograph ---------- */}
      <section data-b="experience.hero" className={styles.hero} aria-label={t.heroLabel}>
        <Figure
          photo={localizePhoto(EXPERIENCE_HERO, dict)}
          ratio={1.7}
          mobileRatio={0.8}
          sizes="100vw"
          priority
        />
        <div className={styles.heroText}>
          <h1 className={styles.heroTitle} {...tx("experience.title")}>
            <Phrases lines={t.title} className={styles.phrase} />
          </h1>
          <span className={styles.heroLine} aria-hidden="true" />
        </div>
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
              <p className={styles.from} {...tx(`experience.collections.i${index}.from`)}><Rich text={collection.from} /></p>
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

      {/* ---------- The process — four steps, side by side ---------- */}
      <AddedSections dict={dict} page="experience" after="experience.collections" />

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

      {/* ---------- The closing invitation — one photograph, margin to margin ---------- */}
      <AddedSections dict={dict} page="experience" after="experience.process" />

      <section data-b="experience.closing" className={styles.closing} aria-labelledby="experience-invite">
        <Figure
          photo={localizePhoto(EXPERIENCE_CLOSING, dict)}
          ratio={2.2}
          mobileRatio={0.95}
          sizes="100vw"
          className={styles.closingFigure}
        />
        <div className={styles.closingText}>
          <span className={styles.closingLine} aria-hidden="true" />
          <h2 className={styles.closingTitle} id="experience-invite" {...tx("experience.closingTitle")}>
            <Phrases lines={t.closingTitle} className={styles.phrase} />
          </h2>
          <p className={styles.closingBody} {...tx("experience.closingBody")}><Rich text={t.closingBody} /></p>
          <Link href={localizePath("/contact", lang)} className={`btn btn-light ${styles.closingCta}`} {...tx("experience.closingCta")}>
            <Rich text={t.closingCta} />
          </Link>
        </div>
      </section>
      <AddedSections dict={dict} page="experience" />
    </div>
  );
}

/** A title in lines: one line each on the desktop, one flowing measure on the phone. */
function Phrases({ lines, className }: { lines: readonly string[]; className: string }) {
  return lines.map((line, index) => (
    <span key={line}>
      {index > 0 ? " " : null}
      <span className={className}>{line}</span>
    </span>
  ));
}
