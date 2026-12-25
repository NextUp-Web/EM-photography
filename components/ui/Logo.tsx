import Image from "next/image";
import styles from "./Logo.module.css";

/**
 * Intrinsic sizes of the supplied lockup and of the monogram cut from it —
 * both vector tracings of the client's artwork, sharp at any size.
 */
const SIZES = {
  lockup: { width: 608, height: 543 },
  mark: { width: 480, height: 560 },
  footer: { width: 608, height: 444 },
};

type LogoProps = {
  variant?: "black" | "white";
  /** `lockup` is EM over PHOTOGRAPHY; `mark` is the monogram alone; `footer`
      is the lockup with a smaller EM (scripts/make-footer-logo.js), black only. */
  shape?: keyof typeof SIZES;
  /** CSS height; defaults to the header token */
  height?: string;
  priority?: boolean;
  className?: string;
};

/**
 * The EM monogram is the supplied brand asset — never re-typed with a font.
 */
export default function Logo({
  variant = "black",
  shape = "lockup",
  height,
  priority = false,
  className,
}: LogoProps) {
  const { width, height: intrinsicHeight } = SIZES[shape];
  const file = { lockup: "em-logo", mark: "em-mark", footer: "em-footer" }[shape];
  const style = height ? ({ "--logo-h": height } as React.CSSProperties) : undefined;

  return (
    <span className={[styles.logo, className].filter(Boolean).join(" ")} style={style}>
      <Image
        src={`/brand/${file}-${variant}.svg`}
        alt="EM Photography"
        width={width}
        height={intrinsicHeight}
        priority={priority}
        className={styles.image}
      />
    </span>
  );
}
