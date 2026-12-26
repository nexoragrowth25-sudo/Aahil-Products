import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    formats: ["image/avif", "image/webp"],
    qualities: [75, 90, 95],
    unoptimized: false,
  },
  async redirects() {
    return [
      // Core pages
      { source: "/index.php", destination: "/", permanent: true },
      { source: "/index.html", destination: "/", permanent: true },
      { source: "/about.php", destination: "/about", permanent: true },
      { source: "/team.php", destination: "/about#leadership", permanent: true },
      { source: "/rnd.php", destination: "/about#rnd", permanent: true },
      { source: "/completed-projects.php", destination: "/gallery?tab=projects", permanent: true },
      { source: "/gallery.php", destination: "/gallery", permanent: true },
      { source: "/pmgallery.php", destination: "/gallery?tab=plant", permanent: true },
      { source: "/contact.php", destination: "/contact", permanent: true },
      // Downloads
      { source: "/drawings.php", destination: "/downloads?tab=drawings", permanent: true },
      { source: "/certificates.php", destination: "/downloads?tab=certificates", permanent: true },
      { source: "/material-certificates.php", destination: "/downloads?tab=material-tests", permanent: true },
      { source: "/iscode.php", destination: "/downloads?tab=bis-is", permanent: true },
      // Product Categories
      { source: "/pro_security-fences.php", destination: "/products/security-fencing", permanent: true },
      { source: "/pro_gabion-boxes.php", destination: "/products/gabion-mesh-products", permanent: true },
      { source: "/gabion-boxes.php", destination: "/products/gabion-mesh-products", permanent: true },
      { source: "/pro_fabrication_item.php", destination: "/products/fabrication-products", permanent: true },
      // Individual Products — Security Fencing
      { source: "/pro_gi-barbed-wire.php", destination: "/products/barbed-wire", permanent: true },
      { source: "/pro_chainlink.php", destination: "/products/chain-link-mesh", permanent: true },
      { source: "/pro_3d-welded-mesh.php", destination: "/products/3d-welded-wire-mesh", permanent: true },
      { source: "/pro_razor-tape-concertina-coil.php", destination: "/products/razor-wire-concertina-coil", permanent: true },
      // Individual Products — Gabion Mesh Products
      { source: "/pro_zinc-coated-gabion-boxes.php", destination: "/products/gabion", permanent: true },
      { source: "/pro_rivet_mattress.php", destination: "/products/revet-mattress", permanent: true },
      { source: "/pro_rockfall-netting.php", destination: "/products/rockfall-netting", permanent: true },
      { source: "/pro_sack-gabion.php", destination: "/products/sack-gabion", permanent: true },
      { source: "/pro_soil_reinforcement.php", destination: "/products/soil-reinforcement-units", permanent: true },
      { source: "/pro_welded-wire-gabion.php", destination: "/products/welded-wire-gabion", permanent: true },
      { source: "/pro_zinc-pvc-coated-gabion-box.php", destination: "/products/zinc-pvc-coated-gabion-box", permanent: true },
      { source: "/pro_stabilization-service.php", destination: "/products/gabion-wall-design-construction", permanent: true },
      // Individual Products — Fabrication Products
      { source: "/pro_crowd-control-barrier.php", destination: "/products/crowd-control-barrier", permanent: true },
      { source: "/pro_scaffolding-systems.php", destination: "/products/scaffolding", permanent: true },
      { source: "/pro_wheelbarrow.php", destination: "/products/wheelbarrow", permanent: true },
      { source: "/pro_cmt.php", destination: "/products/concrete-mixing-tray", permanent: true },
      // Individual Products — Roofing Products
      { source: "/pro_colour-coated-roofing-sheet.php", destination: "/products/colour-coated-roofing-sheet", permanent: true },
      { source: "/colour-coated-roofing-sheet.php", destination: "/products/colour-coated-roofing-sheet", permanent: true },
      { source: "/pro_jsw-metal-roofing-sheet.php", destination: "/products/roofing-products", permanent: true },
      { source: "/pro_tata-metal-roofing-sheet.php", destination: "/products/roofing-products", permanent: true },
    ];
  },
};

export default nextConfig;
