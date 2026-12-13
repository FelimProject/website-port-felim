import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  // nodemailer uses Node's net/tls APIs directly, so it must not be bundled.
  serverExternalPackages: ["nodemailer"],
};

export default nextConfig;
