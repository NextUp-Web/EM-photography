import { Fragment, type ReactNode } from "react";

/**
 * A sentence with the light formatting an editor can type inside it:
 *   **bold**   *italic*   __underlined__
 * and, when she wants them:
 *   a line starting with "- " or "• "  → a bullet point
 *   a line made of "---"               → a thin horizontal rule
 *   " | " inside a line                → a thin vertical separator
 *   a line break                       → a line break
 * Anything else is plain text, exactly as before.
 */
function inline(text: string, keyBase = ""): ReactNode[] {
  const parts = text.split(/(\*\*[^*]+\*\*|\*[^*]+\*|__[^_]+__)/g);
  return parts.map((part, index) => {
    const key = `${keyBase}${index}`;
    if (part.startsWith("**") && part.endsWith("**") && part.length > 4) {
      return <strong key={key}>{part.slice(2, -2)}</strong>;
    }
    if (part.startsWith("__") && part.endsWith("__") && part.length > 4) {
      return <u key={key}>{part.slice(2, -2)}</u>;
    }
    if (part.startsWith("*") && part.endsWith("*") && part.length > 2) {
      return <em key={key}>{part.slice(1, -1)}</em>;
    }
    return <Fragment key={key}>{part}</Fragment>;
  });
}

const BULLET = /^\s*(?:[-•]\s+)(.*)$/;
const RULE = /^\s*-{3,}\s*$/;
const BAR = " | ";

function line(text: string, key: string): ReactNode[] {
  if (!text.includes(BAR)) return inline(text, key);
  const out: ReactNode[] = [];
  text.split(BAR).forEach((piece, index) => {
    if (index > 0) out.push(<span key={`${key}b${index}`} className="rich-bar" aria-hidden="true" />);
    out.push(...inline(piece, `${key}p${index}-`));
  });
  return out;
}

export default function Rich({ text }: { text: string }) {
  // Ordinary sentences: no line break, no bullet, no bar — rendered as they always were.
  if (!text.includes("\n") && !text.includes(BAR) && !BULLET.test(text) && !RULE.test(text)) {
    return <>{inline(text)}</>;
  }

  const rows = text.split("\n");
  return (
    <>
      {rows.map((row, index) => {
        const key = `r${index}-`;
        if (RULE.test(row)) return <span key={key} className="rich-rule" aria-hidden="true" />;
        const bullet = BULLET.exec(row);
        if (bullet) {
          return (
            <span key={key} className="rich-item">
              <span className="rich-dot" aria-hidden="true" />
              <span>{line(bullet[1], key)}</span>
            </span>
          );
        }
        const last = index === rows.length - 1;
        const next = rows[index + 1];
        const breakAfter = !last && !(next !== undefined && (RULE.test(next) || BULLET.test(next)));
        return (
          <Fragment key={key}>
            {line(row, key)}
            {breakAfter && !RULE.test(row) ? <br /> : null}
          </Fragment>
        );
      })}
    </>
  );
}
