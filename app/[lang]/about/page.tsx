import Link from "next/link";
import Figure from "@/components/ui/Figure";
import Lines from "@/components/ui/Lines";
import { PHOTOS } from "@/lib/data";
import {
  alternatesFor,
  getDictionary,
  isLocale,
  localizePath,
  localizePhoto,
  type Locale,
} from "@/lib/i18n";
import Rich from "@/components/ui/Rich";
import Sentences from "@/components/ui/Sentences";
import { tx } from "@/lib/sanity/tx";
import AddedSections from "@/components/sections/AddedSections";
import styles from "./page.module.css";

type PageParams = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: PageParams) {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const { meta } = await getDictionary(lang);
  return {
    title: meta.aboutTitle,
    description: meta.aboutDescription,
    alternates: alternatesFor("/about", lang),
  };
}

/**
 * On the home page's system: sections separated by --gap-section, type
 * and ivory bands from globals.css. Each text stands beside one vertical
 * photograph, both photographs cut to the same size.
 */
export default async function AboutPage({ params }: PageParams) {
  const lang = (await params).lang as Locale;
  const dict = await getDictionary(lang);
  const t = dict.about;

  return (
    <div className="page">
      {/* ---------- A quiet attention — text, then one vertical photograph ---------- */}
      <section data-b="about.opening" className={styles.pair} aria-labelledby="about-title">
        <div className={styles.text}>
          <p className="label" {...tx("about.label")}><Rich text={t.label} /></p>
          <h1 className={`section-title ${styles.sentence}`} id="about-title" {...tx("about.title")}>
            <Lines lines={t.title} />
          </h1>
          <span className="rule" aria-hidden="true" />
          <p className="copy" {...tx("about.lead")}>
            {/* one line or several, as the editor wrote them */}
            {t.lead.map((line, index) => (
              <span key={index}>
                {index > 0 ? (
                  <>
                    <br className={styles.wide} />{" "}
                  </>
                ) : null}
                <Rich text={line} />
              </span>
            ))}
          </p>
          {t.body.map((paragraph) => (
            <p key={paragraph} className="copy" {...tx("about.body")}>
              <Rich text={paragraph} />
            </p>
          ))}
        </div>

        <Figure
          photo={localizePhoto(PHOTOS.aboutLead, dict)}
          ratio={0.8}
          sizes="(max-width: 860px) 100vw, 25.5rem"
          priority
        />
      </section>

      {/* ---------- More than a record — the same pair, mirrored ---------- */}
      <AddedSections dict={dict} page="about" after="about.opening" />

      <section data-b="about.trace" className={`${styles.pair} ${styles.mirrored}`} aria-labelledby="about-trace">
        <Figure
          photo={localizePhoto(PHOTOS.aboutTrace, dict)}
          ratio={0.8}
          sizes="(max-width: 860px) 100vw, 25.5rem"
        />

        <div className={styles.text}>
          <h2 className={`section-title ${styles.sentence}`} id="about-trace" {...tx("about.traceTitle")}>
            <Lines lines={t.traceTitle} />
          </h2>
          <span className="rule" aria-hidden="true" />
          {t.traceBody.map((paragraph) => (
            <p key={paragraph} className="copy" {...tx("about.traceBody")}>
              <Rich text={paragraph} />
            </p>
          ))}
        </div>
      </section>

      {/* ---------- Ivory statement ---------- */}
      <AddedSections dict={dict} page="about" after="about.trace" />

      <section data-b="about.panel1" className="panel">
        <p className="section-title" {...tx("about.panelText")}><Rich text={t.panelText} /></p>
        {/* every line the editor wrote, one after the other on one line */}
        <p className={`panel-sub ${styles.closeSub}`} {...tx("about.panelMeta")}>
          <Sentences lines={t.panelMeta} />
        </p>
      </section>

      {/* ---------- One large vertical frame, centred ---------- */}
      <AddedSections dict={dict} page="about" after="about.panel1" />

      <section data-b="about.portrait" className={styles.portrait} aria-label={t.verticalLabel}>
        <Figure
          photo={localizePhoto(PHOTOS.aboutVertical, dict)}
          ratio={0.75}
          sizes="(max-width: 860px) 100vw, 50vw"
        />
      </section>

      {/* ---------- The invitation ---------- */}
      <AddedSections dict={dict} page="about" after="about.portrait" />

      <section data-b="about.invite" className="panel" aria-labelledby="about-invite">
        <h2 className={`section-title ${styles.inviteTitle}`} id="about-invite" {...tx("about.inviteTitle")}>
          <span className={styles.phrase}><Rich text={t.inviteTitle[0]} /></span>{" "}
          <span className={styles.phrase}><Rich text={t.inviteTitle[1] ?? ""} /></span>
        </h2>
        {/* any further line is the note under the title, before the button */}
        {t.inviteTitle.slice(2).map((note) => (
          <p key={note} className={`panel-sub ${styles.inviteNote}`} {...tx("about.inviteTitle")}>
            <Rich text={note} />
          </p>
        ))}
        <Link href={localizePath("/contact", lang)} className="btn btn-dark" {...tx("about.cta")}>
          <Rich text={t.cta} />
        </Link>
      </section>
      <AddedSections dict={dict} page="about" />
    </div>
  );
}
