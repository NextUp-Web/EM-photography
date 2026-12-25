import Rich from "@/components/ui/Rich";

/**
 * Short sentences run on one after the other, each kept whole: a line only
 * ever turns between two of them, never inside one that fits.
 */
export default function Sentences({ lines }: { lines: readonly string[] }) {
  return lines.map((line, index) => (
    <span key={index}>
      {index > 0 ? " " : null}
      <span style={{ display: "inline-block" }}>
        <Rich text={line} />
      </span>
    </span>
  ));
}
