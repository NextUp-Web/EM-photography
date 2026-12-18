import { dirname } from "path";
import { fileURLToPath } from "url";
import { FlatCompat } from "@eslint/eslintrc";

const compat = new FlatCompat({ baseDirectory: dirname(fileURLToPath(import.meta.url)) });

const config = [
  ...compat.extends("next/core-web-vitals", "next/typescript"),
  // Les scripts de fabrication et de QA sont des outils Node en CommonJS,
  // hors du périmètre de l’application.
  { ignores: [".next/**", "node_modules/**", "scripts/**", "studio/**"] },
];

export default config;
