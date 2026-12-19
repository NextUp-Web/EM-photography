import Image from "next/image";
import Link from "next/link";
import Lines from "@/components/ui/Lines";
import Rich from "@/components/ui/Rich";
import { localizePath, type Locale } from "@/lib/i18n/config";
import { orderOfSlot, placementOf, type LayoutDoc } from "@/lib/sanity/layout";
import { resolveImage } from "@/lib/sanity/photos";
import type { BlockPage } from "@/lib/sanity/blocks";
import styles from "./GridSections.module.css";

/* The free sections the editor set on the 12-column grid of a page, after one
   of its sections. Nothing of the page's own sections is touched. */

type Doc = Record<string, unknown>;

const pick = (value: unknown, locale: string): unknown =>
  value && typeof value === "object" ? (value as Doc)[locale] : undefined;
const text = (value: unknown) => (typeof value === "string" ? value.trim() : "");
const list = (value: unknown) => (Array.isArray(value) ? value.map(text).filter(Boolean) : []);

const LINKS = new Set(["/", "/experience", "/portfolio", "/about", "/contact"]);
const RATIOS: Record<string, number> = { square: 1, portrait: 4 / 5, tall: 2 / 3, landscape: 3 / 2, wide: 16 / 9 };
const SPACES: Record<string, string> = { s: "var(--step-l)", m: "var(--gap-section)", l: "calc(var(--gap-section) * 2)" };

function Item({ item, locale }: { item: Doc; locale: Locale }) {
  switch (item._type) {
    case "gridText": {
      const label = text(pick(item.label, locale));
      const title = list(pick(item.title, locale));
      const body = list(pick(item.body, locale));
      if (!label && !title.length && !body.length) return null;
      const size = item.size === "large" ? styles.titleLarge : item.size === "small" ? styles.titleSmall : "";
      return (
        <div className={styles.text}>
          {label ? (
            <p className="label">
              <Rich text={label} />
            </p>
          ) : null}
          {title.length ? (
            <h2 className={`${styles.title} ${size}`}>
              <Lines lines={title} />
            </h2>
          ) : null}
          {body.map((paragraph, index) => (
            <p key={index} className={styles.body}>
              <Rich text={paragraph} />
            </p>
          ))}
        </div>
      );
    }
    case "gridImage": {
      const image = resolveImage(item.image);
      if (!image) return null;
      const ratio = RATIOS[String(item.ratio)] ?? 4 / 5;
      return (
        <div className={styles.photo} style={{ aspectRatio: String(ratio) }}>
          <Image
            src={image.src}
            alt={text(pick(item.alt, locale))}
            fill
            sizes="(max-width: 860px) 100vw, 60vw"
            style={{ objectFit: "cover", objectPosition: image.position }}
          />
        </div>
      );
    }
    case "gridButton": {
      const label = text(pick(item.label, locale));
      const href = typeof item.link === "string" && LINKS.has(item.link) ? item.link : "/contact";
      if (!label) return null;
      return (
        <Link href={localizePath(href, locale)} className={`btn ${item.tone === "light" ? "btn-light" : "btn-dark"}`}>
          <Rich text={label} />
        </Link>
      );
    }
    case "gridRule":
      return <span className={styles.rule} aria-hidden="true" />;
    case "gridSpace":
      return <span className={styles.space} style={{ height: SPACES[String(item.height)] ?? SPACES.m }} aria-hidden="true" />;
    default:
      return null;
  }
}

export default function GridSections({
  layout,
  page,
  locale,
  after = "end",
}: {
  layout: LayoutDoc | undefined;
  page: BlockPage;
  locale: Locale;
  after?: string;
}) {
  const all = (layout?.gridSections as Doc | undefined)?.[page];
  if (!Array.isArray(all)) return null;
  const sections = (all as Doc[]).filter((section) => {
    const anchor = typeof section?.after === "string" && section.after.startsWith(`${page}.`) ? section.after : "end";
    return anchor === after && Array.isArray(section.items) && section.items.length > 0;
  });
  if (sections.length === 0) return null;
  const order = orderOfSlot(layout, page, after);

  return (
    <>
      {sections.map((section, index) => {
        const items = (section.items as Doc[])
          .map((item) => ({ item, place: placementOf(item.placement) }))
          .sort((a, b) => a.place.row - b.place.row || a.place.start - b.place.start);
        const tone = section.background === "ivory" ? styles.ivory : section.background === "dark" ? styles.dark : "";
        const spacing = section.spacing === "compact" ? styles.compact : section.spacing === "large" ? styles.large : "";
        const key = typeof section._key === "string" ? section._key : String(index);
        return (
          <section
            key={key}
            className={`${styles.section} ${tone} ${spacing}`}
            style={order === undefined ? undefined : { order: order + index * 0.01 }}
            data-b={`${page}.grid.${key}`}
            data-grid-section=""
          >
            <div className={styles.grid}>
              {items.map(({ item, place }, i) => (
                <div
                  key={typeof item._key === "string" ? item._key : i}
                  className={`${styles.cell} ${place.hideOnMobile ? styles.hideMobile : ""}`}
                  style={
                    {
                      gridColumn: `${place.start} / span ${place.span}`,
                      gridRow: String(place.row),
                      alignSelf: place.vAlign,
                      textAlign: item.align === "center" || item.align === "right" ? item.align : undefined,
                    } as React.CSSProperties
                  }
                >
                  <Item item={item} locale={locale} />
                </div>
              ))}
            </div>
          </section>
        );
      })}
    </>
  );
}
