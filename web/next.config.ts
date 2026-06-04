import type { NextConfig } from "next";
import path from "node:path";
import { loadEnvConfig } from "@next/env";

const webDir = import.meta.dirname;
const rootDir = path.join(webDir, "..");

// Load shared keys from repo root `.env` (bot). `web/.env.local` overrides these.
loadEnvConfig(rootDir);

const nextConfig: NextConfig = {
  turbopack: {
    root: webDir,
  },
};

export default nextConfig;
