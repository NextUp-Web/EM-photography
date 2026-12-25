import ContactForm from "@/components/sections/ContactForm";
import Figure from "@/components/ui/Figure";
import Lines from "@/components/ui/Lines";
import { PHOTOS } from "@/lib/data";
import { alternatesFor, getDictionary, isLocale, localizePhoto, type Locale } from "@/lib/i18n";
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
    title: meta.contactTitle,
    description: meta.contactDescription,
    alternates: alternatesFor("/contact", lang),
  };
}

/**
 * On the home page's system: one column on the site's measure, sections
 * separated by --gap-section, type from the one scale. The photograph runs
 * the full measure; the words and the form sit on a narrower column
 * centred inside it, their left edge shared.
 */
export default async function ContactPage({ params }: PageParams) {
  const lang = (await params).lang as Locale;
  const dict = await getDictionary(lang);
  const t = dict.contact;

  return (
    <div className="page">
      {/* ---------- Get in touch ---------- */}
      <section data-b="contact.hero"
        className={`${styles.column} ${styles.centred}`}
        aria-labelledby="contact-title"
      >
        <p className="label" {...tx("contact.label")}><Rich text={t.label} /></p>
        <h1 className={`section-title ${styles.sentence}`} id="contact-title" {...tx("contact.title")}>
          <Lines lines={t.title} />
        </h1>
        <span className="rule" aria-hidden="true" />
        <p className="copy" {...tx("contact.lead")}><Rich text={t.lead} /></p>
      </section>

      <AddedSections dict={dict} page="contact" after="contact.hero" />

      <section data-b="contact.photo" aria-label={t.photoLabel}>
        <Figure
          photo={localizePhoto(PHOTOS.contactHero, dict)}
          ratio={1.97}
          mobileRatio={1.2}
          sizes="100vw"
          priority
        />
      </section>

      {/* ---------- Inquiry — the words, then the form ---------- */}
      <AddedSections dict={dict} page="contact" after="contact.photo" />

      <section data-b="contact.enquiry" className={styles.column} aria-labelledby="enquiry">
        <p className="label" {...tx("contact.formLabel")}><Rich text={t.formLabel} /></p>
        <h2 className="section-title" id="enquiry" {...tx("contact.formTitle")}>
          <Rich text={t.formTitle} />
        </h2>
        <span className="rule" aria-hidden="true" />
        {t.formBody.map((paragraph) => (
          <p key={paragraph} className="copy" {...tx("contact.formBody")}>
            <Rich text={paragraph} />
          </p>
        ))}

        <div className={styles.form}>
          <ContactForm labels={dict.form} calendar={dict.datePicker} />
        </div>
      </section>
      <AddedSections dict={dict} page="contact" />
    </div>
  );
}
