import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Placeholder art ships as local SVGs; once real photography replaces it,
  // next/image optimization applies automatically to jpg/png/webp sources.
  images: {
    dangerouslyAllowSVG: true,
    contentSecurityPolicy: "default-src 'self'; script-src 'none'; sandbox;",
  },
};

export default nextConfig;
