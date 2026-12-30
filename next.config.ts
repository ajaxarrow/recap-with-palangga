import type { NextConfig } from "next";

// Photos and music have a version code in their file names, so phones may keep
// them for a year. A changed file must therefore get a new name.
const forever = [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }];

const nextConfig: NextConfig = {
  async headers() {
    return [
      { source: "/photos/:file*", headers: forever },
      { source: "/music/:file*", headers: forever },
    ];
  },
};

export default nextConfig;
