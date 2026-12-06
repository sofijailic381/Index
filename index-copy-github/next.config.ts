import type { NextConfig } from "next";

/**
 * Statični eksport za GitHub Pages.
 * - `npm run build` pravi gotov sajt u folderu `out/`.
 * - NEXT_PUBLIC_BASE_PATH: prazno za sopstveni domen (www.indexcopy.rs),
 *   ili "/ime-repozitorijuma" za adresu tipa korisnik.github.io/ime-repozitorijuma.
 *   GitHub Actions ovo podešava sam (vidi .github/workflows/deploy.yml).
 */
const basePath = (process.env.NEXT_PUBLIC_BASE_PATH ?? "").replace(/\/$/, "");

const nextConfig: NextConfig = {
  output: "export",
  basePath,
  trailingSlash: true,
  images: { unoptimized: true },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
