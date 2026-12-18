import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      { source: "/patryk-skierkowski", destination: "/pl", permanent: true },
      { source: "/patryk/Patryk_Skierkowski_CV.pdf", destination: "/patryk/Patryk-Skierkowski-pl.pdf", permanent: true },
      {
        source: "/:path*",
        has: [{ type: "host", value: "www[.]patrykskierkowski[.]pl" }],
        destination: "https://patrykskierkowski.pl/:path*",
        permanent: true,
      },
    ]
  },
  images: {
    formats: ["image/avif", "image/webp"],
  },
};

export default nextConfig;
