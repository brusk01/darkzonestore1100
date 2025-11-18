import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  i18n: {
    locales: ["en", "ar", "ku"],
    defaultLocale: "en",
  },
};

export default nextConfig;
