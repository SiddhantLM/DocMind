import type { NextConfig } from "next";

const config: NextConfig = {
  output: process.env.DOCMIND_STANDALONE === "1" ? "standalone" : undefined,
  turbopack: { root: process.cwd() },
  agentRules: false,
};

export default config;
