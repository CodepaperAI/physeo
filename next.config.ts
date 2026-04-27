import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    formats: ["image/avif", "image/webp"],
    // Local /assets/* images are referenced as string paths; treat them as
    // statically optimized via the default loader — no remotePatterns needed
    // until Sanity / Cloudinary lands.
  },
  async redirects() {
    return [
      // Phase 2: slug rename per client brief
      {
        source: "/services/exopod-services",
        destination: "/services/exopod-therapy",
        permanent: true,
      },
      // Phase 3: /corporate-health and /seniorcare-tele-rehab folded into tabbed /programs hub
      {
        source: "/corporate-health",
        destination: "/programs?tab=corporate",
        permanent: true,
      },
      {
        source: "/seniorcare-tele-rehab",
        destination: "/programs?tab=senior",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
