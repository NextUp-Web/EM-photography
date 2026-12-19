import Lines from "@/components/ui/Lines";
import Rich from "@/components/ui/Rich";
import { addedSections, type SectionPage } from "@/lib/sanity/sections";
import type { Dictionary } from "@/lib/i18n";
import GridSections from "./GridSections";
import { orderOfSlot } from "@/lib/sanity/layout";
import styles from "./AddedSections.module.css";

/**
 * The text sections the editor added to a page: full-width bands, read
 * from left to right, set after the page's last section.
 */
export default function AddedSections({
  dict,
  page,
  after,
}: {
  dict: Dictionary;
  page: SectionPage;
  /** The page section these bands follow; none = the bottom of the page. */
  after?: string;
}) {
  const sections = addedSections(dict, page, after);
  const order = orderOfSlot(dict.layoutDoc, page, after ?? "end");
  const grid = <GridSections layout={dict.layoutDoc} page={page} locale={dict.locale === "fr" ? "fr" : "en"} after={after} />;
  if (sections.length === 0) return grid;

  return (
    <>
      {sections.map((section) => (
        <section
          key={section.key}
          className={styles.band}
          style={{ textAlign: section.align, order }}
          data-added-section={page}
          data-b={`${page}.added.${section.key}`}
        >
          {section.label ? (
            <p className="label">
              <Rich text={section.label} />
            </p>
          ) : null}
          {section.title.length ? (
            <h2 className={styles.title}>
              <Lines lines={section.title} />
            </h2>
          ) : null}
          {section.body.map((paragraph, index) => (
            <p key={index} className={styles.body}>
              <Rich text={paragraph} />
            </p>
          ))}
        </section>
      ))}
      {grid}
    </>
  );
}
