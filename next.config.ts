import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async rewrites() {
    return [
      // Static landing page in public/pdf-remediation/index.html
      { source: "/pdf-remediation", destination: "/pdf-remediation/index.html" },
    ];
  },
};

export default nextConfig;
