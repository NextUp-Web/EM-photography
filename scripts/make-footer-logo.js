/**
 * The footer's lockup, cut from the client's own (em-logo-black.svg):
 * the same drawing, EM a little smaller over PHOTOGRAPHY, with a little
 * more air between the two. Run: node scripts/make-footer-logo.js
 */
const fs = require("fs");
const path = require("path");

const EM_SCALE = 0.76;
const GAP = 270; // between EM and PHOTOGRAPHY, in the drawing's units

const brand = path.join(__dirname, "../public/brand");
const source = fs.readFileSync(path.join(brand, "em-logo-black.svg"), "utf8");
const d = source.match(/ d="([^"]+)"/)[1];
const shapes = d.split(/(?=M )/).map((s) => s.trim()).filter(Boolean);

const box = (list) => {
  const n = list.join(" ").match(/-?\d+(\.\d+)?/g).map(Number);
  const xs = n.filter((_, i) => i % 2 === 0);
  const ys = n.filter((_, i) => i % 2 === 1);
  const range = (v) => [v.reduce((a, b) => Math.min(a, b)), v.reduce((a, b) => Math.max(a, b))];
  return { x: range(xs), y: range(ys) };
};

if (/[^MLCZ\d\s.,-]/.test(d)) throw new Error("Only absolute M, L, C, Z are expected");

const isWord = (s) => box([s]).y[0] > 1850;
const em = shapes.filter((s) => !isWord(s));
const word = shapes.filter(isWord);
const e = box(em);
const w = box(word);

const width = 2432;
const emHeight = (e.y[1] - e.y[0]) * EM_SCALE;
const height = Math.ceil(emHeight + GAP + (w.y[1] - w.y[0]));
/* EM keeps its own place over the word: scaled about its centre. */
const cx = (e.x[0] + e.x[1]) / 2;
const dx = (cx * (1 - EM_SCALE)).toFixed(2);
const dy = (-e.y[0] * EM_SCALE).toFixed(2);
const wy = (emHeight + GAP - w.y[0]).toFixed(2);

const path_ = (list, transform) =>
  `<path fill="#191816" fill-rule="evenodd" transform="${transform}" d="${list.join(" ")}"/>`;

fs.writeFileSync(
  path.join(brand, "em-footer-black.svg"),
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}" width="${width / 4}" height="${height / 4}" role="img"><title>EM Photography</title>` +
    path_(em, `translate(${dx} ${dy}) scale(${EM_SCALE})`) +
    path_(word, `translate(0 ${wy})`) +
    "</svg>\n",
);
console.log({ em: e, word: w, shapes: [em.length, word.length], width, height });
