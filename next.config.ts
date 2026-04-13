import type { NextConfig } from "next";
import withPWAInit from "@ducanh2912/next-pwa";

const withPWA = withPWAInit({
  dest: "public",
  disable: process.env.NODE_ENV === "development",
  // Service worker will be registered automatically
});

const nextConfig: NextConfig = {
  /* config options here */
};

export default withPWA(nextConfig);
