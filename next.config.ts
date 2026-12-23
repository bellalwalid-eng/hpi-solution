import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Export statique (dossier `out/`) pour GitHub Pages
  output: "export",
  // Pas de serveur d'optimisation d'images sur GitHub Pages
  images: { unoptimized: true },
};

export default nextConfig;
