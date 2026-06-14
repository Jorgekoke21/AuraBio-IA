import type { NextConfig } from "next";
import { loadEnvConfig } from "@next/env";
import { dirname, resolve } from "path";
import { fileURLToPath } from "url";

const monorepoRoot = resolve(dirname(fileURLToPath(import.meta.url)), "../..");
const isDevelopment = process.env.NODE_ENV === "development";

// Next loads env from apps/web before evaluating this config, so reload from the monorepo root.
loadEnvConfig(monorepoRoot, isDevelopment, console, true);

const nextConfig: NextConfig = {
  devIndicators: false,
  transpilePackages: ["@aurabio/ai", "@aurabio/core", "@aurabio/db", "@aurabio/ui"],
};

export default nextConfig;
