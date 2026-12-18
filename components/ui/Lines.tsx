import { Fragment } from "react";
import Rich from "./Rich";

/** A title held in the dictionary as lines, set with a break between each. */
export default function Lines({ lines }: { lines: readonly string[] }) {
  return (
    <>
      {lines.map((line, index) => (
        <Fragment key={index}>
          {index > 0 ? <br /> : null}
          <Rich text={line} />
        </Fragment>
      ))}
    </>
  );
}
