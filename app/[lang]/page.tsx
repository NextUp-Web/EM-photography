import { Fragment } from "react";
import Link from "next/link";
import Figure from "@/components/ui/Figure";
import SelectedStories from "@/components/sections/SelectedStories";
import Lines from "@/components/ui/Lines";
import { PHOTOS, SELECTED_STORIES } from "@/lib/data";
import {
  alternatesFor,
  getDictionary,
  isLocale,
  localizePath,
  galleryPhotos,
  localizePhoto,
  type Locale,
} from "@/lib/i18n";
import Rich from "@/components/ui/Rich";
import Sentences from "@/components/ui/Sentences";
import { tx } from "@/lib/sanity/tx";
import AddedSections from "@/components/sections/AddedSections";
import Reviews from "@/components/sections/Reviews";
import styles from "./page.module.css";

type PageParams = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: PageParams) {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  return {
    title: (await getDictionary(lang)).meta.siteTitle,
    alternates: alternatesFor("/", lang),
  };
}

/**
 * The place line on its two lines, on every screen: the trade, then the
 * city ("Wedding & Portrait Photographer" / "based in Lausanne…"). A break
 * the editor typed herself is kept as she wrote it.
 */
const placeLines = (text: string): string[] =>
  text.includes("\n") ? [text] : text.split(/\s+(?=(?:based|basée)\s)/i);

/**
 * The first ivory title in two halves, turned before the relative clause
 * ("…photographs" / "that reveal more…"), wherever the editor split it.
 */
const panelHalves = (lines: readonly string[]): string[] =>
  lines.join(" ").split(/\s+(?=(?:that|qui en)\s)/i);

/**
 * The home page is one column of sections on one measure: every section
 * shares the same left and right edges and the same distance to the next.
 * Titles, paragraphs, labels and ivory bands are the site's own objects
 * (globals.css); only the placement is set here.
 */
export default async function HomePage({ params }: PageParams) {
  const lang = (await params).lang as Locale;
  const dict = await getDictionary(lang);
  const t = dict.home;
  const photo = <P extends Parameters<typeof localizePhoto>[0]>(p: P) => localizePhoto(p, dict);

  return (
    <div className={styles.home}>
      {/* ---------- Hero — a tall monochrome frame, a colour frame over its corner ---------- */}
      <section data-b="home.hero" className={styles.hero} aria-label={t.heroLabel}>
        <Figure
          photo={photo(PHOTOS.homeHeroMain)}
          ratio={1.05}
          mobileRatio={0.71}
          sizes="(max-width: 860px) 80vw, 66vw"
          priority
          className={styles.heroMain}
        />
        <Figure
          photo={photo(PHOTOS.homeHeroSide)}
          ratio={0.652}
          mobileRatio={0.63}
          sizes="(max-width: 860px) 40vw, 50vw"
          priority
          className={styles.heroSide}
        />
      </section>

      {/* ---------- Philosophy ---------- */}
      <AddedSections dict={dict} page="home" after="home.hero" />

      <section data-b="home.philosophy" className={styles.intro} aria-labelledby="philosophy">
        <p className="label" {...tx("home.philosophyLabel")}><Rich text={t.philosophyLabel} /></p>
        <h1 className="section-title" id="philosophy" {...tx("home.philosophyTitle")}>
          <Lines lines={t.philosophyTitle} />
        </h1>
        <span className="rule" aria-hidden="true" />
      </section>

      {/* ---------- Place — two lines between Philosophy and Approach ---------- */}
      <AddedSections dict={dict} page="home" after="home.philosophy" />

      <p data-b="home.place" className={`section-title ${styles.place}`} {...tx("home.place")}>
        <Lines lines={placeLines(t.place)} />
      </p>

      {/* ---------- Approach — two frames, then text ---------- */}
      <AddedSections dict={dict} page="home" after="home.place" />

      <section data-b="home.approach"
        className={`${styles.split} ${styles.splitReverse}`}
        aria-labelledby="approach"
      >
        <div className={styles.pair}>
          <Figure
            photo={photo(PHOTOS.approachOne)}
            ratio={0.72}
            sizes="(max-width: 860px) 50vw, 300px"
          />
          <Figure
            photo={photo(PHOTOS.approachTwo)}
            ratio={0.72}
            sizes="(max-width: 860px) 50vw, 300px"
          />
        </div>

        <div className={styles.text}>
          <p className="label" id="approach" {...tx("home.approachLabel")}>
            <Rich text={t.approachLabel} />
          </p>
          <h2 className={`section-title ${styles.sentence}`} {...tx("home.approachTitle")}>
            <Lines lines={t.approachTitle} />
          </h2>
          <span className="rule" aria-hidden="true" />
          {t.approachBody.map((paragraph) => (
            <p key={paragraph} className="copy" {...tx("home.approachBody")}>
              <Rich text={paragraph} />
            </p>
          ))}
          <Link href={localizePath("/portfolio", lang)} className={`btn btn-dark ${styles.cta}`} {...tx("home.viewPortfolio")}>
            <Rich text={t.viewPortfolio} />
          </Link>
        </div>
      </section>

      {/* ---------- Ivory statement ---------- */}
      <AddedSections dict={dict} page="home" after="home.approach" />

      <section data-b="home.panel1" className={`panel ${styles.statement}`}>
        <p className="section-title" {...tx("home.panelOneLines")}>
          {panelHalves(t.panelOneLines).map((half, index) => (
            <Fragment key={index}>
              {index > 0 ? <> <br className={styles.phoneBreak} /></> : null}
              <Rich text={half} />
            </Fragment>
          ))}
        </p>
        <p className={`panel-sub ${styles.closeSub}`} {...tx("home.panelOneMeta")}>
          <Rich text={t.panelOneMeta} />
        </p>
      </section>

      {/* ---------- Selected stories ---------- */}
      <AddedSections dict={dict} page="home" after="home.panel1" />

      <section data-b="home.stories" className={styles.stories} aria-labelledby="stories">
        <div className={styles.storiesHead}>
          <p className="label" id="stories" {...tx("home.storiesLabel")}>
            <Rich text={t.storiesLabel} />
          </p>
          <h2 className={`section-title ${styles.sentence}`} {...tx("home.storiesTitle")}><Rich text={t.storiesTitle} /></h2>
          <span className="rule" aria-hidden="true" />
          <p className="copy" {...tx("home.storiesBody")}><Rich text={t.storiesBody} /></p>
        </div>

        <SelectedStories
          photos={galleryPhotos(SELECTED_STORIES, dict, ["selected"])}
          labels={dict.gallery}
        />

        <div className={styles.storiesFoot}>
          <Link href={localizePath("/portfolio", lang)} className={`btn btn-dark ${styles.cta}`} {...tx("home.storiesCta")}>
            <Rich text={t.storiesCta} />
          </Link>
        </div>
      </section>

      {/* ---------- About — a frame, then the text ---------- */}
      <AddedSections dict={dict} page="home" after="home.stories" />

      <section data-b="home.aboutPreview" className={styles.split} aria-labelledby="about-preview">
        <Figure
          photo={photo(PHOTOS.aboutPortrait)}
          ratio={1.2}
          sizes="(max-width: 860px) 100vw, 440px"
        />

        <div className={styles.text}>
          <p className="label" id="about-preview" {...tx("home.aboutLabel")}>
            <Rich text={t.aboutLabel} />
          </p>
          <h2 className={`section-title ${styles.sentence}`} {...tx("home.aboutTitle")}>
            <Lines lines={t.aboutTitle} />
          </h2>
          <span className="rule" aria-hidden="true" />
          {t.aboutBody.map((paragraph) => (
            <p key={paragraph} className="copy" {...tx("home.aboutBody")}>
              <Rich text={paragraph} />
            </p>
          ))}
          <Link href={localizePath("/about", lang)} className={`btn btn-dark ${styles.cta}`} {...tx("home.moreAboutMe")}>
            <Rich text={t.moreAboutMe} />
          </Link>
        </div>
      </section>

      {/* ---------- Ivory statement ---------- */}
      <AddedSections dict={dict} page="home" after="home.aboutPreview" />

      <section data-b="home.panel2" className={`panel ${styles.statement}`}>
        <p className="section-title" {...tx("home.panelTwoText")}>
          <Rich text={t.panelTwoText} />
        </p>
        <p className={`panel-sub ${styles.closeSub} ${styles.trio}`} {...tx("home.panelTwoMeta")}>
          <Sentences lines={t.panelTwoMeta} />
        </p>
      </section>

      {/* ---------- On to the Experience page ---------- */}
      <AddedSections dict={dict} page="home" after="home.panel2" />

      <div data-b="home.experience" className={styles.centred}>
        <Link href={localizePath("/experience", lang)} className="btn btn-dark" {...tx("home.experienceCta")}>
          <Rich text={t.experienceCta} />
        </Link>
      </div>

      {/* ---------- Kind words — the clients' reviews, one at a time,
          centred on the page ---------- */}
      <AddedSections dict={dict} page="home" after="home.experience" />

      <section data-b="home.kindWords" className={styles.kindWords} aria-labelledby="kind-words">
        <Reviews
          reviews={t.kindWords}
          path="home.kindWords"
          label={
            <p className="label" id="kind-words" {...tx("home.kindWordsLabel")}>
              <Rich text={t.kindWordsLabel} />
            </p>
          }
        />
      </section>

      {/* ---------- The invitation — one monochrome photograph from margin
          to margin, the words over its left side, centred on its height ---------- */}
      <AddedSections dict={dict} page="home" after="home.kindWords" />

      <section data-b="home.invite" className={styles.invite} aria-labelledby="invite">
        <Figure
          photo={photo(PHOTOS.homeInvite)}
          ratio={2.2}
          mobileRatio={0.62}
          sizes="(max-width: 860px) 200vw, 100vw"
          className={styles.inviteFigure}
        />
        <div className={styles.inviteText}>
          <p className="label" {...tx("home.booking")}><Rich text={t.booking} /></p>
          <h2 className="section-title" id="invite" {...tx("home.inviteTitle")}>
            {t.inviteTitle.join(" ")}
            <br />
            <em className={styles.inviteEm} {...tx("home.inviteTitleEm")}><Rich text={t.inviteTitleEm} /></em>
          </h2>
          <p className="panel-sub" {...tx("home.inviteText")}><Rich text={t.inviteText} /></p>
          <Link href={localizePath("/contact", lang)} className="btn btn-light" {...tx("home.inviteCta")}>
            <Rich text={t.inviteCta} />
          </Link>
        </div>
      </section>
      <AddedSections dict={dict} page="home" />
    </div>
  );
}
