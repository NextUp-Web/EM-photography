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
 * The home page is one column of sections on one measure: every section
 * shares the same left and right edges and the same distance to the next.
 * Text uses three sizes only — title, lead and body — plus the small
 * tracked label; the two ivory panels are set as main sets them (see
 * page.module.css).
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
          sizes="(max-width: 860px) 80vw, 800px"
          priority
          className={styles.heroMain}
        />
        <Figure
          photo={photo(PHOTOS.homeHeroSide)}
          ratio={0.652}
          mobileRatio={0.63}
          sizes="(max-width: 860px) 40vw, 380px"
          priority
          className={styles.heroSide}
        />
      </section>

      {/* ---------- Philosophy ---------- */}
      <AddedSections dict={dict} page="home" after="home.hero" />

      <section data-b="home.philosophy" className={styles.intro} aria-labelledby="philosophy">
        <p className="label" {...tx("home.philosophyLabel")}><Rich text={t.philosophyLabel} /></p>
        <h1 className={`${styles.title} ${styles.caps}`} id="philosophy" {...tx("home.philosophyTitle")}>
          <Lines lines={t.philosophyTitle} />
        </h1>
        <span className={styles.rule} aria-hidden="true" />
      </section>

      {/* ---------- Place — one line between Philosophy and Approach ---------- */}
      <AddedSections dict={dict} page="home" after="home.philosophy" />

      {/* set exactly as the Philosophy title above: same face, size and capitals */}
      <p data-b="home.place" className={`${styles.title} ${styles.caps} ${styles.place}`} {...tx("home.place")}><Rich text={t.place} /></p>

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
          <h2 className={styles.title} {...tx("home.approachTitle")}>
            <Lines lines={t.approachTitle} />
          </h2>
          <span className={styles.rule} aria-hidden="true" />
          {t.approachBody.map((paragraph) => (
            <p key={paragraph} className={styles.body} {...tx("home.approachBody")}>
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

      <section data-b="home.panel1" className="panel">
        {/* Set in the second panel's face and size exactly: two lines on the
            desktop, one flowing measure on the phone. */}
        <p className={`${styles.quoteText} ${styles.quoteTextOne}`} {...tx("home.panelOneLines")}>
          <span className={styles.bandLine}><Rich text={t.panelOneLines[0]} /></span>{" "}
          <span className={styles.bandLine}><Rich text={t.panelOneLines[1]} /></span>
        </p>
        <p className={`${styles.quoteMeta} ${styles.quoteMetaOne} ${styles.quoteMetaFirst}`} {...tx("home.panelOneMeta")}>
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
          <h2 className={styles.title} {...tx("home.storiesTitle")}><Rich text={t.storiesTitle} /></h2>
          <p className={styles.body} {...tx("home.storiesBody")}><Rich text={t.storiesBody} /></p>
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
          <h2 className={styles.title} {...tx("home.aboutTitle")}>
            <Lines lines={t.aboutTitle} />
          </h2>
          <span className={styles.rule} aria-hidden="true" />
          {t.aboutBody.map((paragraph) => (
            <p key={paragraph} className={styles.body} {...tx("home.aboutBody")}>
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

      <section data-b="home.panel2" className="panel">
        {/* Set exactly as the first ivory panel above. */}
        <p className={`${styles.quoteText} ${styles.quoteTextOne}`} {...tx("home.panelTwoText")}>
          <Rich text={t.panelTwoText} />
        </p>
        <p className={`${styles.quoteMeta} ${styles.quoteMetaOne} ${styles.quoteMetaTwo}`} {...tx("home.panelTwoMeta")}>
          {/* every line the editor wrote; on the phone the last one goes
              to a line of its own */}
          {t.panelTwoMeta.length > 1 ? (
            <>
              <span className={styles.metaLine}>
                {t.panelTwoMeta.slice(0, -1).map((line, index) => (
                  <span key={index}>
                    {index > 0 ? " " : null}
                    <Rich text={line} />
                  </span>
                ))}
              </span>{" "}
              <span className={styles.metaLine}><Rich text={t.panelTwoMeta[t.panelTwoMeta.length - 1]} /></span>
            </>
          ) : (
            <span className={styles.metaLine}><Rich text={t.panelTwoMeta[0] ?? ""} /></span>
          )}
        </p>
      </section>

      {/* ---------- Kind words — the clients' reviews, one at a time,
          centred on the page ---------- */}
      <AddedSections dict={dict} page="home" after="home.panel2" />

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
          mobileRatio={0.818}
          sizes="100vw"
          className={styles.inviteFigure}
        />
        <div className={styles.inviteText}>
          <p className={`label ${styles.inviteTags} ${styles.inviteBooking}`} {...tx("home.booking")}><Rich text={t.booking} /></p>
          <h2 className={`${styles.title} ${styles.caps}`} id="invite" {...tx("home.inviteTitle")}>
            {t.inviteTitle.join(" ")}
            <br />
            <em className={styles.inviteEm} {...tx("home.inviteTitleEm")}><Rich text={t.inviteTitleEm} /></em>
          </h2>
          <p className={`label ${styles.inviteTags}`} {...tx("home.inviteText")}><Rich text={t.inviteText} /></p>
          <Link href={localizePath("/contact", lang)} className={`btn btn-light ${styles.inviteCta}`} {...tx("home.inviteCta")}>
            <Rich text={t.inviteCta} />
          </Link>
        </div>
      </section>
      <AddedSections dict={dict} page="home" />
    </div>
  );
}
