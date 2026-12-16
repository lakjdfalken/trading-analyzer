/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  output: "export",
  trailingSlash: true,
  // Don't generate AGENTS.md / upgrade instructions when running next dev
  agentRules: false,
  images: {
    unoptimized: true,
    domains: [],
  },
  experimental: {
    optimizePackageImports: ["lucide-react", "recharts"],
    agentUpgrade: false,
  },
  turbopack: {
    root: __dirname,
  },
};

module.exports = nextConfig;
