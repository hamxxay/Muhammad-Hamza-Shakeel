import type { NextConfig } from "next";

// GITHUB_PAGES=true builds a static export served from
// https://hamxxay.github.io/Muhammad-Hamza-Shakeel/.
const pages = process.env.GITHUB_PAGES === "true";
const basePath = pages ? "/Muhammad-Hamza-Shakeel" : "";

const config: NextConfig = {
  devIndicators: false,
  env: { NEXT_PUBLIC_BASE_PATH: basePath },
  ...(pages && {
    output: "export",
    basePath,
    images: { unoptimized: true },
  }),
};
export default config;
