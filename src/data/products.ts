export interface SpecTable {
  title: string;
  headers: string[];
  rows: string[][];
}

export interface ProductItem {
  slug: string;
  name: string;
  shortName: string;
  categorySlug: ProductCategorySlug;
  categoryName: string;
  itemType?: "product" | "service";
  legacyUrl: string;
  tagline: string;
  description: string[];
  images: string[];
  keySpecs: { label: string; value: string }[];
  specTables?: SpecTable[];
  advantages: string[];
  features: { title: string; description: string }[];
  applications?: string[];
  relatedSlugs: string[];
  dataFlag?: string;
}

export type ProductCategorySlug =
  | "security-fencing"
  | "gabion-mesh-products"
  | "fabrication-products"
  | "roofing-products";

export interface ProductCategory {
  slug: ProductCategorySlug;
  index: string;
  name: string;
  shortTitle: string;
  description: string;
  image: string;
  legacyUrl: string;
}

export const PRODUCT_CATEGORIES: ProductCategory[] = [
  {
    slug: "security-fencing",
    index: "01",
    name: "Security Fencing",
    shortTitle: "Security Fencing",
    description: "Barbed wire, chain link mesh, 3D welded panels, and razor wire concertina coils.",
    image: "/assets/products/3D-panel.webp",
    legacyUrl: "/pro_security-fences.php",
  },
  {
    slug: "gabion-mesh-products",
    index: "02",
    name: "Gabion Mesh Products",
    shortTitle: "Gabion Mesh Products",
    description: "Double-twisted gabions, revet mattresses, rockfall netting, sack gabions, and soil units.",
    image: "/assets/products/zinccoatedgabionboxes-1.webp",
    legacyUrl: "/pro_gabion-boxes.php",
  },
  {
    slug: "fabrication-products",
    index: "03",
    name: "Fabrication Products",
    shortTitle: "Fabrication Products",
    description: "Crowd control barriers, scaffolding systems, wheelbarrows, and concrete mixing trays.",
    image: "/assets/products/scaffoldingsystems1.jpg",
    legacyUrl: "/pro_fabrication_item.php",
  },
  {
    slug: "roofing-products",
    index: "04",
    name: "Roofing Products",
    shortTitle: "Roofing Products",
    description: "Weather-resistant colour coated roofing sheets engineered for lasting durability.",
    image: "/assets/products/ccrs1.webp",
    legacyUrl: "/pro_colour-coated-roofing-sheet.php",
  },
];

export const PRODUCTS: ProductItem[] = [
  // A. SECURITY FENCING
  {
    slug: "barbed-wire",
    name: "Barbed Wire",
    shortName: "Barbed Wire",
    categorySlug: "security-fencing",
    categoryName: "Security Fencing",
    legacyUrl: "/pro_gi-barbed-wire.php",
    tagline: "Galvanized Iron (GI) twisted perimeter wire with sharp barbs for cost-effective security.",
    description: [
      "Galvanized Iron (GI) Barbed Wire is a cost-effective and widely used fencing material. It consists of two strands of steel wire twisted together, with sharp barbs at regular intervals.",
      "The wires are galvanized to enhance their resistance to rust and environmental wear, making them ideal for outdoor boundary protection.",
    ],
    images: [
      "/assets/products/gi-barbed-wire1.webp",
      "/assets/products/gi-barbed-wire2.jpg",
    ],
    keySpecs: [
      { label: "Barb Spacing", value: "Standard spacing of 3–5 inches, customizable based on application" },
      { label: "Wire Diameter", value: "Core wire: 2.5 mm to 2.8 mm; barb wire: 2 mm to 2.4 mm" },
      { label: "Zinc Coating", value: "Minimum 40 gsm to 300 gsm for enhanced durability" },
    ],
    advantages: [
      "Affordable Security: Low-cost solution for large-scale fencing needs.",
      "Weather-Resistant: Galvanization ensures a long lifespan in outdoor environments.",
      "Flexible Use: Easily adaptable to different terrains and boundary types.",
      "Lightweight and Portable: Easy to handle, transport, and install.",
    ],
    features: [
      { title: "Corrosion Resistance", description: "Galvanization protects against rust and ensures durability in harsh weather conditions." },
      { title: "High Security", description: "Sharp barbs deter trespassers and provide effective perimeter control." },
      { title: "Versatility", description: "Suitable for a wide range of applications, including agricultural and industrial fencing." },
      { title: "Customizable Options", description: "Available in various heights, wire diameters, and coatings (galvanized, PVC, or powder-coated)." },
      { title: "Low Maintenance", description: "Requires minimal upkeep due to its anti-corrosion properties." },
      { title: "Easy Installation", description: "Can be used with fence posts, concrete walls, or existing barriers." },
    ],
    applications: ["Agricultural boundaries", "Industrial perimeters", "Concrete compound walls", "High-security top extensions"],
    relatedSlugs: ["chain-link-mesh", "razor-wire-concertina-coil", "3d-welded-wire-mesh"],
  },
  {
    slug: "chain-link-mesh",
    name: "Chain Link Mesh",
    shortName: "Chain Link Mesh",
    categorySlug: "security-fencing",
    categoryName: "Security Fencing",
    legacyUrl: "/pro_chainlink.php",
    tagline: "Hot-dip galvanized zinc-coated steel wire mesh built for longevity and corrosion resistance.",
    description: [
      "Our Chain Links (Galvanized Iron Wire) are zinc-coated steel wires used for applications that demand longevity.",
      "Our GI wires are manufactured in a state-of-the-art facility using Hot Dip technology to ensure durability and long-lasting resistance to corrosion.",
    ],
    images: [
      "/assets/products/chainlink.jpeg",
      "/assets/products/chainlink3.png",
    ],
    keySpecs: [
      { label: "Wire Material", value: "Galvanized Iron (GI) zinc-coated steel wire" },
      { label: "Coating Process", value: "Hot-dip galvanized technology" },
    ],
    advantages: [
      "Durable zinc coating resists rust and outdoor exposure.",
      "Manufactured in-house on dedicated chainlink mesh machinery.",
      "Compatible with standard fencing post fixing and gate assemblies.",
    ],
    features: [
      { title: "Hot-Dip Galvanized Finish", description: "Long-lasting corrosion resistance for exposed perimeter applications." },
      { title: "In-House Production", description: "Produced using our own Chainlink Mesh Machine at the Raigad facility." },
    ],
    applications: ["Boundary fencing", "Industrial compounds", "Sports and institutional enclosures", "Highway and railway perimeters"],
    relatedSlugs: ["barbed-wire", "3d-welded-wire-mesh", "razor-wire-concertina-coil"],
    dataFlag: "Additional detailed mesh aperture/gauge table was not listed on the original website page; request full specs via quotation.",
  },
  {
    slug: "3d-welded-wire-mesh",
    name: "3D Welded Wire Mesh",
    shortName: "3D Welded Mesh",
    categorySlug: "security-fencing",
    categoryName: "Security Fencing",
    legacyUrl: "/pro_3d-welded-mesh.php",
    tagline: "High-strength welded steel panels reinforced with V-shaped bends for rigidity and clean aesthetics.",
    description: [
      "3D Welded Mesh is a high-strength, modern fencing solution designed for durability and visual appeal. It is constructed using low-carbon steel wires welded at intersections to form a rigid and uniform mesh structure.",
      "The \"3D\" in its name refers to the unique V-shaped bends incorporated into the mesh design, providing added reinforcement and an architectural edge.",
    ],
    images: [
      "/assets/products/3D-panel.webp",
      "/assets/products/3d-welded-mesh.jpg",
      "/assets/products/3D-panel2.webp",
    ],
    keySpecs: [
      { label: "Wire Diameter", value: "3 mm to 6 mm" },
      { label: "Mesh Size", value: "Commonly 50 mm × 200 mm or customized as per need" },
      { label: "Panel Height", value: "Typically 1.2 m to 2.4 m, extendable based on requirements" },
      { label: "Coating Options", value: "Galvanized, PVC-coated, or powder-coated in various colours" },
      { label: "V-Bends", value: "2 to 4 bends depending on panel height for added strength" },
    ],
    advantages: [
      "Aesthetic Appeal: Clean and modern design enhances property appearance.",
      "Long Lifespan: With anti-corrosion coatings, it remains functional for decades.",
      "Low Maintenance: Requires minimal cleaning or upkeep over time.",
      "Environmentally Friendly: Steel is recyclable, reducing environmental impact.",
      "Easy to install with pre-fabricated panels.",
    ],
    features: [
      { title: "High Durability", description: "Resistant to wear, corrosion, and deformation, ensuring long-term performance." },
      { title: "Enhanced Security", description: "Provides a robust barrier for residential, industrial, and commercial applications." },
      { title: "Easy Installation", description: "Lightweight and pre-fabricated panels simplify the installation process." },
      { title: "Customizable Options", description: "Available in various heights, wire diameters, and coatings (galvanized, PVC, or powder-coated)." },
      { title: "Low Maintenance", description: "Requires minimal upkeep due to its anti-corrosion properties." },
    ],
    applications: ["Residential campuses", "Industrial facilities", "Commercial complexes", "Infrastructure boundaries"],
    relatedSlugs: ["chain-link-mesh", "razor-wire-concertina-coil", "barbed-wire"],
  },
  {
    slug: "razor-wire-concertina-coil",
    name: "Razor Wire Concertina Coil",
    shortName: "Concertina Coil",
    categorySlug: "security-fencing",
    categoryName: "Security Fencing",
    legacyUrl: "/pro_razor-tape-concertina-coil.php",
    tagline: "High-tensile expanding razor blade coils for maximum perimeter intrusion deterrence.",
    description: [
      "Razor Wire Concertina Coil is a high-security fencing solution designed to provide maximum protection against intruders. This fencing type consists of high-tensile steel wire with razor-sharp blades fixed at precise intervals.",
      "These coils can be installed as standalone barriers or added to walls, fences, and gates for heightened security. The concertina coil design expands to cover large areas efficiently while maintaining a compact storage form.",
    ],
    images: [
      "/assets/products/razor-tape-concertina-coil.jpg",
      "/assets/products/Razortapeconcertinacoil-1.webp",
      "/assets/products/Razortapeconcertinacoil-2.webp",
    ],
    keySpecs: [
      { label: "Blade Type", value: "Flat, short, or medium blades depending on security needs" },
      { label: "Coil Diameter", value: "450 mm to 1050 mm" },
      { label: "Material", value: "High-tensile steel with zinc or stainless-steel finish" },
      { label: "Coil Coverage", value: "Typically 8–15 meters per coil when expanded" },
      { label: "Corrosion Resistance", value: "Coated with zinc or stainless steel for harsh environments" },
    ],
    advantages: [
      "Ultimate Security: Razor-sharp edges and coiled structure deter and prevent trespassing.",
      "Easy Installation: Quick to deploy and requires minimal tools.",
      "Compact Storage: Coils collapse for efficient transportation and storage.",
      "Weatherproof: Built to withstand extreme temperatures, rain, and UV exposure.",
      "Customizable: Available in various blade sizes and coil diameters.",
    ],
    features: [
      { title: "Superior Security", description: "Razor-sharp blades and coiled structure provide an imposing and effective barrier." },
      { title: "Durable Construction", description: "Made from high-tensile, corrosion-resistant steel for long-lasting performance." },
      { title: "Easy Deployment", description: "The concertina design allows for quick installation and compact storage." },
      { title: "Weather Resistance", description: "Designed to withstand extreme environmental conditions without degrading." },
    ],
    applications: ["High-security walls", "Industrial plants", "Warehouse compounds", "Standalone perimeter barriers"],
    relatedSlugs: ["barbed-wire", "3d-welded-wire-mesh", "chain-link-mesh"],
  },

  // B. GABION MESH PRODUCTS
  {
    slug: "gabion",
    name: "Gabion",
    shortName: "Gabion",
    categorySlug: "gabion-mesh-products",
    categoryName: "Gabion Mesh Products",
    legacyUrl: "/pro_zinc-coated-gabion-boxes.php",
    tagline: "Double-twisted hexagonal steel wire mesh cages for gravity retaining walls and erosion control.",
    description: [
      "A Gabion structure is prepared from pre-assembled rectangular cages made of double-twisted hexagonal steel woven wire mesh. These are uniformly partitioned into internal cells, interconnected with other similar units, and filled with stone at the project site to form flexible, permeable monolithic structures.",
      "It is a simple gravity retaining structure that retains soil with its weight and is widely used for retaining walls, sea walls, channel linings, revetments, offshore bunds, dykes, and weirs.",
    ],
    images: [
      "/assets/products/zinccoatedgabionboxes-1.webp",
      "/assets/products/zinccoatedgabionboxes-2.webp",
      "/assets/products/zinccoatedgabionboxes-3.jpg",
    ],
    keySpecs: [
      { label: "Mesh Aperture Options", value: "100 × 120 mm and 80 × 100 mm" },
      { label: "Mesh Wire Diameter", value: "2.7 mm / 3.0 mm (Zinc) or 2.7/3.7 mm (Zinc + Polymer)" },
      { label: "Polymer Coating", value: "Nominal 0.50 mm, Minimum 0.40 mm" },
      { label: "Tolerance", value: "Length & Width ±5%; Height >0.3 m ±5%, <0.3 m ±10%" },
    ],
    specTables: [
      {
        title: "Mesh and Box Characteristics for Gabions",
        headers: [
          "Characteristics",
          "100×120 mm (Zinc / Alloy)",
          "100×120 mm (Zinc + Polymer)",
          "80×100 mm (Zinc / Alloy)",
          "80×100 mm (Zinc + Polymer)",
        ],
        rows: [
          ["Mesh Wire dia (mm)", "2.7 / 3.0", "2.7 / 3.7", "2.7 / 3.0", "2.7 / 3.7"],
          ["Edge / Selvedge Wire dia (mm)", "3.4 / 3.9", "3.4 / 4.4", "3.4 / 3.9", "3.4 / 4.4"],
          ["Lacing Wire dia (mm)", "2.2 / 2.2", "2.2 / 3.2", "2.2 / 2.2", "2.2 / 3.2"],
          ["Polymer Coating Thickness (mm)", "N.A.", "Nom 0.50 / Min 0.40", "N.A.", "Nom 0.50 / Min 0.40"],
        ],
      },
      {
        title: "Typical Sizes — Length × Width × Height (m) (Number of Diaphragms)",
        headers: ["Size (L × W × H)", "Diaphragms", "Size (L × W × H)", "Diaphragms"],
        rows: [
          ["4 × 1 × 1 m", "3 Nos.", "3 × 1 × 0.5 m", "2 Nos."],
          ["3 × 1 × 1 m", "2 Nos.", "4 × 1 × 0.5 m", "3 Nos."],
          ["2 × 1 × 1 m", "1 No.", "2 × 1 × 0.3 m", "1 No."],
          ["1.5 × 1 × 1 m", "0 No.", "3 × 1 × 0.3 m", "2 Nos."],
          ["2 × 1 × 0.5 m", "1 No.", "4 × 1 × 0.3 m", "3 Nos."],
        ],
      },
    ],
    advantages: [
      "The porosity of gabions prevents pore-water pressure development behind retaining walls.",
      "Structures blend with surroundings and allow vegetation to take root, enhancing structural life.",
      "Reduced carbon footprint compared to conventional rigid retaining solutions.",
    ],
    features: [
      { title: "Permeable Monolithic Structure", description: "Relieves hydrostatic pressure naturally behind walls and embankments." },
      { title: "Flexible Design", description: "Accommodates differential settlement without structural cracking." },
      { title: "Eco-Integration", description: "Allows native vegetation growth across stone-filled compartments." },
    ],
    applications: ["Retaining walls", "Sea walls", "Channel linings", "Revetments", "Offshore bunds, dykes & weirs"],
    relatedSlugs: ["revet-mattress", "rockfall-netting", "sack-gabion", "soil-reinforcement-units"],
  },
  {
    slug: "revet-mattress",
    name: "Revet Mattress",
    shortName: "Revet Mattress",
    categorySlug: "gabion-mesh-products",
    categoryName: "Gabion Mesh Products",
    legacyUrl: "/pro_rivet_mattress.php",
    tagline: "Low-profile partitioned wire mesh mattresses for riverbank protection and channel linings.",
    description: [
      "Revet mattress is a wire mesh container uniformly partitioned into internal cells with relatively smaller height in relation to its other dimensions, featuring smaller mesh openings than those used for standard gabions.",
      "Revet mattresses are generally used for riverbank protection, erosion control, and channel linings.",
    ],
    images: [
      "/assets/products/pro_rivet_mattress0.jpg",
      "/assets/products/pro_rivet_mattress2.webp",
      "/assets/products/pro_rivet_mattress3.jpg",
    ],
    keySpecs: [
      { label: "Mesh Aperture", value: "60 × 80 mm" },
      { label: "Mesh Wire Diameter", value: "2.2 mm (Zinc) or 2.2/3.2 mm (Zinc + Polymer)" },
      { label: "Edge / Selvedge Wire", value: "2.7 mm (Zinc) or 2.7/3.7 mm (Zinc + Polymer)" },
      { label: "Polymer Coating", value: "Nominal 0.50 mm, Minimum 0.40 mm" },
    ],
    specTables: [
      {
        title: "Mesh and Box Characteristics for Revet Mattresses (60 × 80 mm)",
        headers: ["Characteristics", "Only Zinc / Zinc Alloy Coated", "Zinc / Zinc Alloy + Polymer Coated"],
        rows: [
          ["Mesh Wire dia (mm)", "2.2", "2.2 / 3.2"],
          ["Edge / Selvedge Wire dia (mm)", "2.7", "2.7 / 3.7"],
          ["Lacing Wire dia (mm)", "2.2", "2.2 / 3.2"],
          ["Polymer Coating Thickness (mm)", "N.A.", "Nominal 0.50 / Minimum 0.40"],
          ["Size Tolerance", "L & W: ±5%; Height >0.3 m: ±5%, Height <0.3 m: ±10%", "L & W: ±5%; Height >0.3 m: ±5%, Height <0.3 m: ±10%"],
        ],
      },
      {
        title: "Typical Sizes — Length × Width × Height (m)",
        headers: ["Size (L × W × H)", "Diaphragms", "Size (L × W × H)", "Diaphragms"],
        rows: [
          ["4 × 2 × 0.17 m", "3 Nos.", "3 × 2 × 0.23 m", "2 Nos."],
          ["3 × 2 × 0.17 m", "2 Nos.", "2 × 2 × 0.23 m", "1 No."],
          ["2 × 2 × 0.17 m", "1 No.", "4 × 2 × 0.30 m", "3 Nos."],
          ["4 × 2 × 0.23 m", "3 Nos.", "3 × 2 × 0.30 m", "2 Nos."],
          ["2 × 2 × 0.30 m", "1 No.", "—", "—"],
        ],
      },
    ],
    advantages: [
      "Low-profile geometry ideal for stabilizing beds, banks, and slopes.",
      "Smaller 60 × 80 mm mesh retains finer stone fill effectively.",
      "Available in both Zinc / Zinc Alloy and dual Zinc + Polymer coatings.",
    ],
    features: [
      { title: "Uniform Internal Cells", description: "Partitioned with internal diaphragms to hold stone fill securely during high water velocity." },
      { title: "Hydraulic Flexibility", description: "Conforms smoothly to riverbank contours and channel beds." },
    ],
    applications: ["Riverbank protection", "Channel linings", "Culvert outlet aprons", "Slope scour protection"],
    relatedSlugs: ["gabion", "sack-gabion", "rockfall-netting"],
  },
  {
    slug: "rockfall-netting",
    name: "Rockfall Netting",
    shortName: "Rockfall Netting",
    categorySlug: "gabion-mesh-products",
    categoryName: "Gabion Mesh Products",
    legacyUrl: "/pro_rockfall-netting.php",
    tagline: "Double-twisted hexagonal wire mesh rolls preventing rocks and debris from reaching roads and railways.",
    description: [
      "Rockfall Netting is a wire mesh supplied in the form of rolls used to prevent rocks and debris from falling onto roads, railways, or any other area requiring slope protection.",
    ],
    images: [
      "/assets/products/rockfallnetting0.jpeg",
      "/assets/products/rockfallnetting1.jpeg",
      "/assets/products/rockfallnetting2.jpg",
    ],
    keySpecs: [
      { label: "Mesh Apertures", value: "100 × 120 mm, 80 × 100 mm, 60 × 80 mm" },
      { label: "Typical Roll Sizes (L × W)", value: "25 × 2 m, 25 × 3 m, and 25 × 4 m" },
      { label: "Polymer Coating", value: "Nominal 0.50 mm, Minimum 0.40 mm" },
      { label: "Roll Tolerance", value: "Length +1.0 m to −0.0 m; Width ±5% (per original spec table)" },
    ],
    specTables: [
      {
        title: "Mesh and Roll Characteristics for Rockfall Netting",
        headers: [
          "Characteristics",
          "100×120 (Zn)",
          "100×120 (Zn+Poly)",
          "80×100 (Zn)",
          "80×100 (Zn+Poly)",
          "60×80 (Zn)",
          "60×80 (Zn+Poly)",
        ],
        rows: [
          ["Mesh Wire dia (mm)", "2.7 / 3.0", "2.7 / 3.7", "2.7 / 3.0", "2.7 / 3.7", "2.2", "2.2 / 3.2"],
          ["Selvedge Wire dia (mm)", "3.4 / 3.9", "3.4 / 4.4", "3.4 / 3.9", "3.4 / 4.4", "2.7", "2.7 / 3.7"],
          ["Lacing Wire dia (mm)", "2.2", "2.2 / 3.2", "2.2", "2.2 / 3.2", "2.2", "2.2 / 3.2"],
          ["Polymer Thickness (mm)", "N.A.", "Nom 0.50 / Min 0.40", "N.A.", "Nom 0.50 / Min 0.40", "N.A.", "Nom 0.50 / Min 0.40"],
        ],
      },
    ],
    advantages: [
      "Supplied in long continuous rolls for rapid slope draping installation.",
      "Double-twisted hexagonal wire mesh prevents unraveling if localized damage occurs.",
      "Protects highways, railway cuttings, and steep rock faces.",
    ],
    features: [
      { title: "Debris Containment", description: "Guides loose stones and debris safely down to the base ditch." },
      { title: "Coating Options", description: "Available in Zinc / Zinc Alloy or dual Zinc + Polymer coating for aggressive climates." },
    ],
    applications: ["Highways & mountain roads", "Railway cuttings", "Landslide mitigation zones", "Mine & quarry slopes"],
    relatedSlugs: ["gabion", "soil-reinforcement-units", "gabion-wall-design-construction"],
  },
  {
    slug: "sack-gabion",
    name: "Sack Gabion",
    shortName: "Sack Gabion",
    categorySlug: "gabion-mesh-products",
    categoryName: "Gabion Mesh Products",
    legacyUrl: "/pro_sack-gabion.php",
    tagline: "Cylindrical double-twisted wire mesh units with lateral openings for rapid emergency & underwater fill.",
    description: [
      "A cylindrical double-twist steel wire mesh unit with a lateral opening allowing stone filling or geotextile-encased sand filling at site.",
    ],
    images: [
      "/assets/products/sack-gabions1.jpg",
      "/assets/products/sack-gabions2.jpg",
    ],
    keySpecs: [
      { label: "Mesh Apertures", value: "100 × 120 mm and 80 × 100 mm" },
      { label: "Typical Sizes (Length × Diameter)", value: "1.5 × 0.74 m and 2 × 0.96 m" },
      { label: "Mesh Wire Diameter", value: "2.7 / 3.0 mm (Zinc) or 2.7/3.7 mm (Zinc + Polymer)" },
      { label: "Polymer Coating", value: "Nominal 0.50 mm, Minimum 0.40 mm" },
    ],
    specTables: [
      {
        title: "Mesh and Box Characteristics for Sack Gabions",
        headers: [
          "Characteristics",
          "100×120 (Zinc / Alloy)",
          "100×120 (Zinc + Polymer)",
          "80×100 (Zinc / Alloy)",
          "80×100 (Zinc + Polymer)",
        ],
        rows: [
          ["Mesh Wire dia (mm)", "2.7 / 3.0", "2.7 / 3.7", "2.7 / 3.0", "2.7 / 3.7"],
          ["Edge / Selvedge Wire dia (mm)", "3.4 / 3.9", "3.4 / 4.4", "3.4 / 3.9", "3.4 / 4.4"],
          ["Lacing Wire dia (mm)", "2.2", "2.2 / 3.2", "2.2", "2.2 / 3.2"],
          ["Polymer Thickness (mm)", "N.A.", "Nom 0.50 / Min 0.40", "N.A.", "Nom 0.50 / Min 0.40"],
          ["Typical Sizes (L × Dia)", "1.5 × 0.74 m, 2 × 0.96 m", "1.5 × 0.74 m, 2 × 0.96 m", "1.5 × 0.74 m, 2 × 0.96 m", "1.5 × 0.74 m, 2 × 0.96 m"],
        ],
      },
    ],
    advantages: [
      "Lateral opening supports convenient stone or geotextile-encased sand filling.",
      "Cylindrical profile adapts readily to underwater, scour, and emergency riverbank works.",
    ],
    features: [
      { title: "Flexible Cylindrical Unit", description: "Conforms easily to uneven foundations and riverbeds." },
      { title: "Corrosion Protection", description: "Zinc / Zinc Alloy or dual Polymer-coated wire construction." },
    ],
    applications: ["River scour protection", "Underwater foundations", "Emergency flood control", "Toe stabilization"],
    relatedSlugs: ["gabion", "revet-mattress", "rockfall-netting"],
    dataFlag: "One original gallery photo (sack-gabions3.jpg) returned HTTP 422 on the source server and is listed in MISSING_CONTENT_REPORT.md.",
  },
  {
    slug: "soil-reinforcement-units",
    name: "Soil Reinforcement Units for Retaining Structures",
    shortName: "Soil Reinforcement Units",
    categorySlug: "gabion-mesh-products",
    categoryName: "Gabion Mesh Products",
    legacyUrl: "/pro_soil_reinforcement.php",
    tagline: "Double-twisted steel wire mesh units for vertical and inclined reinforced soil retaining structures.",
    description: [
      "Double-twisted steel wire mesh units used for reinforced soil structures and slope consolidation.",
      "For structures with vertical facing, units are made with hexagonal wire mesh continuous base panels forming both the reinforcement and the facing portion of the structure.",
      "For structures with inclined vegetative facing, units are made with hexagonal wire mesh base reinforcement, supplied with a welded mesh panel for facing, a geotextile for soil retention, and metallic ties for installation procedures.",
    ],
    images: ["/assets/products/poprecni.png"],
    keySpecs: [
      { label: "Mesh Apertures", value: "100 × 120 mm and 80 × 100 mm" },
      { label: "Wire Type", value: "Zinc / Zinc Alloy + Polymer coated" },
      { label: "Mesh Wire Diameter", value: "2.2 / 3.2 mm" },
      { label: "Selvedge Wire Diameter", value: "2.7 / 3.7 mm" },
      { label: "Polymer Coating", value: "Nominal 0.50 mm, Minimum 0.40 mm" },
    ],
    specTables: [
      {
        title: "Vertical Facing Units — Mesh & Size Characteristics",
        headers: ["Characteristics", "100 × 120 mm (Zn+Poly)", "80 × 100 mm (Zn+Poly)"],
        rows: [
          ["Mesh Wire dia (mm)", "2.2 / 3.2", "2.2 / 3.2"],
          ["Edge / Selvedge Wire dia (mm)", "2.7 / 3.7", "2.7 / 3.7"],
          ["Lacing Wire dia (mm)", "2.2 / 3.2", "2.2 / 3.2"],
          ["Polymer Coating Thickness (mm)", "Nom 0.50 / Min 0.40", "Nom 0.50 / Min 0.40"],
          [
            "Typical Sizes L×W×H (m) (Diaphragms)",
            "3×2×0.5 (1), 3×3×0.5 (2), 4×2×0.5 (1), 4×3×0.5 (2), 5×2×0.5 (1), 5×3×0.5 (2), 6×2×0.5 (1), 6×3×0.5 (2), 3×2×0.8 (1), 3×3×0.8 (2), 4×2×0.8 (1), 4×3×0.8 (2), 5×2×0.8 (2), 5×3×0.8 (2), 6×3×0.8 (2), 3×2×1 (1), 3×3×1 (2), 4×2×1 (1), 4×3×1 (2), 5×2×1 (2), 5×3×1 (2), 6×3×1 (2)",
            "Same standard range (customizable)",
          ],
          ["Tolerance", "L & W ±5%; Height >0.3 m ±5%, <0.3 m ±10%", "L & W ±5%; Height >0.3 m ±5%, <0.3 m ±10%"],
        ],
      },
      {
        title: "Inclined Vegetative Facing Units — Typical Sizes (L×W×H m, Face Angle°)",
        headers: ["Length × Width", "Face Angles & Heights Available"],
        rows: [
          ["3 × 2 m", "0.63 m (45°), 0.76 m (60°), 0.83 m (70°)"],
          ["3 × 3 m", "0.63 m (45°), 0.76 m (60°), 0.80 m (65°), 0.83 m (70°)"],
          ["4 × 2 m", "0.63 m (45°), 0.76 m (60°), 0.80 m (65°), 0.83 m (70°)"],
          ["4 × 3 m", "0.63 m (45°), 0.76 m (65°), 0.83 m (70°)"],
          ["5 × 2 m", "0.63 m (45°), 0.76 m (60°), 0.80 m (65°), 0.83 m (70°)"],
          ["5 × 3 m", "0.63 m (60°), 0.80 m (65°), 0.83 m (70°)"],
          ["6 × 2 m", "0.63 m (45°), 0.76 m (60°), 0.80 m (65°), 0.83 m (70°)"],
          ["6 × 3 m", "0.63 m (45°), 0.80 m (65°), 0.83 m (70°)"],
        ],
      },
    ],
    advantages: [
      "Continuous base panel integrates soil reinforcement directly with wall facing.",
      "Inclined units support vegetation growth with integrated geotextile soil retention.",
      "Engineered for high retaining embankments and slope consolidation.",
    ],
    features: [
      { title: "Vertical Facing Configuration", description: "Hexagonal woven wire mesh continuous base and facing unit." },
      { title: "Inclined Vegetative Facing", description: "Supplied with welded mesh panel, geotextile liner, and metallic ties." },
    ],
    applications: ["Reinforced soil embankments", "Highway approach walls", "Steep slope consolidation", "Green vegetative retaining walls"],
    relatedSlugs: ["gabion", "rockfall-netting", "gabion-wall-design-construction"],
  },
  {
    slug: "welded-wire-gabion",
    name: "Welded Wire Gabion",
    shortName: "Welded Wire Gabion",
    categorySlug: "gabion-mesh-products",
    categoryName: "Gabion Mesh Products",
    legacyUrl: "/pro_welded-wire-gabion.php",
    tagline: "Rigid prefabricated welded mesh gabion panels for architectural walls and noise barriers.",
    description: [
      "Welded Wire Gabions are prefabricated mesh panels joined together to create rigid boxes for retaining walls, noise barriers, and decorative structures.",
      "Unlike woven gabions, welded wire gabions offer higher rigidity and structural integrity, making them ideal for architectural and load-bearing applications with a clean, modern appearance.",
    ],
    images: [
      "/assets/products/welded-wire-gabion1.jpg",
      "/assets/products/welded-wire-gabion2.webp",
      "/assets/products/welded-wire-gabion3.webp",
    ],
    keySpecs: [
      { label: "Wire Diameter", value: "3 mm to 6 mm" },
      { label: "Mesh Size", value: "50 × 50 mm, 75 × 75 mm, or as specified" },
      { label: "Coating Options", value: "Galvanized, PVC-coated, or stainless steel" },
      { label: "Panel Size", value: "Modular panels for customized assembly" },
      { label: "Tensile Strength", value: "40–55 kN/m" },
    ],
    advantages: [
      "Structural Strength: Welded design provides higher stability and resistance to deformation.",
      "Ease of Assembly: Prefabricated panels simplify installation.",
      "Aesthetic Appeal: Ideal for architectural and decorative applications.",
      "Durability: Resistant to weathering and mechanical stress.",
    ],
    features: [
      { title: "Precision-Welded Joints", description: "Ensures clean geometry and maximum rigidity." },
      { title: "Modular Sizing", description: "Customizable panel dimensions and mesh designs." },
    ],
    applications: ["Architectural retaining walls", "Noise barriers", "Decorative landscaping", "Boundary cladding"],
    relatedSlugs: ["gabion", "zinc-pvc-coated-gabion-box", "gabion-wall-design-construction"],
  },
  {
    slug: "zinc-pvc-coated-gabion-box",
    name: "Zinc PVC Coated Gabion Box",
    shortName: "Zinc PVC Gabion",
    categorySlug: "gabion-mesh-products",
    categoryName: "Gabion Mesh Products",
    legacyUrl: "/pro_zinc-pvc-coated-gabion-box.php",
    tagline: "Dual-layer zinc + PVC coated gabion boxes engineered for coastal and corrosive environments.",
    description: [
      "Zinc PVC Coated Gabion Boxes are advanced gabions featuring a dual-layer protection system: a zinc coating for rust resistance and an additional PVC coating for added durability and aesthetic appeal.",
      "These gabions are ideal for projects requiring high durability in challenging environments, including coastal areas and regions with fluctuating weather conditions.",
    ],
    images: [
      "/assets/products/zinc-pvc-coated-gabion-box1.jpeg",
      "/assets/products/zinc-pvc-coated-gabion-box2.jpg",
      "/assets/products/zinc-pvc-coated-gabion-box3.jpeg",
    ],
    keySpecs: [
      { label: "Wire Diameter", value: "Core wire: 2.5–4 mm; PVC coating adds 0.5–0.8 mm thickness" },
      { label: "Mesh Size", value: "Standard 80 × 100 mm, customizable upon request" },
      { label: "Coating Thickness", value: "Zinc coating (230 gsm) + PVC layer" },
      { label: "Standard Dimensions", value: "2 m × 1 m × 1 m or customized" },
      { label: "Colour Options", value: "Green, black, grey, or other colours" },
    ],
    advantages: [
      "Enhanced Durability: Dual-layer coating resists corrosion, abrasion, and UV damage.",
      "Improved Aesthetics: PVC coating available in multiple colours to blend with surroundings.",
      "Longevity: Ideal for long-term use in harsh conditions.",
      "Versatility: Suitable for marine, industrial, and architectural applications.",
    ],
    features: [
      { title: "Marine-Grade Protection", description: "Superior performance in coastal, wet, and chemically aggressive conditions." },
      { title: "Colour Flexibility", description: "Available in customizable sizes and PVC colour finishes." },
    ],
    applications: ["Coastal & marine protection", "Riverbanks", "Industrial retaining structures", "Architectural landscaping"],
    relatedSlugs: ["gabion", "welded-wire-gabion", "revet-mattress"],
  },
  {
    slug: "gabion-wall-design-construction",
    name: "Gabion Wall Design & Construction",
    shortName: "Wall Design & Construction",
    categorySlug: "gabion-mesh-products",
    categoryName: "Gabion Mesh Products",
    itemType: "service",
    legacyUrl: "/pro_stabilization-service.php",
    tagline: "Turnkey design and construction of stable, permeable gabion retaining walls and stabilization works.",
    description: [
      "Gabion Wall Design & Construction involves creating stable and durable retaining walls using gabion boxes filled with stones or aggregates.",
      "These walls are widely used for soil retention, erosion control, noise barriers, and decorative landscaping — designed to integrate with natural surroundings while offering structural strength and flexibility.",
    ],
    images: [
      "/assets/products/zinc-pvc-coated-gabion-box1.jpeg",
      "/assets/products/zinccoatedgabionboxes-3.jpg",
    ],
    keySpecs: [
      { label: "Wall Height", value: "Typically up to 5 m for standard applications; larger walls require engineering design" },
      { label: "Base Width", value: "Proportional to wall height, usually 1/3rd of total height" },
      { label: "Filling Materials", value: "Rocks or aggregates of 80–200 mm size range" },
      { label: "Design Life", value: "50+ years with proper materials and installation" },
      { label: "Wall Types", value: "Vertical, stepped, or inclined depending on project needs" },
    ],
    advantages: [
      "Environmentally Friendly: Allows vegetation growth through gaps, blending into the landscape.",
      "Flexible Design: Adjusts to ground movement without cracking.",
      "Cost-Effective: Utilizes locally available stone fill with minimal maintenance.",
      "Highly Durable: Resistant to weathering and mechanical forces.",
    ],
    features: [
      { title: "Permeable Structure", description: "Reduces hydrostatic pressure behind retaining walls." },
      { title: "Modular Scalability", description: "Constructed in vertical, stepped, or inclined configurations." },
    ],
    applications: ["Highway embankments", "Hillside & landslide mitigation", "Property retaining walls", "Noise & privacy barriers"],
    relatedSlugs: ["gabion", "soil-reinforcement-units", "rockfall-netting"],
  },

  // C. FABRICATION PRODUCTS
  {
    slug: "crowd-control-barrier",
    name: "Crowd Control Barrier",
    shortName: "Crowd Control Barrier",
    categorySlug: "fabrication-products",
    categoryName: "Fabrication Products",
    legacyUrl: "/pro_crowd-control-barrier.php",
    tagline: "Heavy-duty steel barriers for managing events, traffic flow, and public gatherings.",
    description: [
      "Sturdy steel crowd control barriers manufactured by Aahil Fence & Gabion for managing events, public gatherings, construction zones, and pedestrian flow in public and private spaces.",
      "Engineering drawing PDF (BARRIER DRAWING.pdf) is available directly in our Document Library below.",
    ],
    images: [
      "/assets/products/crowd-barrier-0.jpg",
      "/assets/products/crowd-barrier-1.jpg",
      "/assets/products/crowd-barrier-2.jpg",
    ],
    keySpecs: [
      { label: "Product Type", value: "Interlocking steel crowd control barrier" },
      { label: "Technical Drawing", value: "Available as BARRIER DRAWING.pdf in Downloads" },
    ],
    advantages: [
      "Sturdy fabricated steel frame built for repeated deployment.",
      "Enables safe pedestrian guidance and temporary zone separation.",
    ],
    features: [
      { title: "Fabricated In-House", description: "Cut, formed, and welded at our Raigad manufacturing unit." },
      { title: "CAD Reference Available", description: "Download the verified barrier drawing directly from this page." },
    ],
    applications: ["Public events & gatherings", "Construction site perimeters", "Road & traffic diversions", "Civic & industrial facilities"],
    relatedSlugs: ["scaffolding", "concrete-mixing-tray", "wheelbarrow"],
    dataFlag:
      "The original live page contained template placeholder copy ('Basement Plumbing') instead of barrier specs. It has been removed; please supply official barrier specifications (dimensions, tube OD, finish, weight) to complete this page.",
  },
  {
    slug: "scaffolding",
    name: "Scaffolding Systems",
    shortName: "Scaffolding",
    categorySlug: "fabrication-products",
    categoryName: "Fabrication Products",
    legacyUrl: "/pro_scaffolding-systems.php",
    tagline: "Systems, tube & fitting, and frame scaffolding solutions for construction and industrial access.",
    description: [
      "A scaffold provides temporary support for construction and industrial access, working, and shoring. There are 3 main types: systems scaffold, tube and fitting scaffold, and frame scaffolding.",
      "System (modular) scaffolding uses prefabricated fixed-size components — standards, horizontals, diagonal braces, base jacks, planks, brackets, and stairs — including ringlock, cuplock, kwikstage, quick lock, crab shoring, and tube lock systems.",
      "Tube and fitting scaffolding utilizes OD 48.3 mm standard tubes in 6 m (20') or 6.4 m (21') lengths (custom cut to 5 m, 4 m, 3 m, 2.5 m, 2 m, 1.5 m, 1.0 m, 0.5 m, or 0.3 m) fixed with couplers and fittings.",
      "Frame scaffolding features double posts with a welded horizontal tube in standard designed widths of 3 feet (36\"), 4 feet, and 5 feet.",
    ],
    images: [
      "/assets/products/scaffoldingsystems1.jpg",
      "/assets/products/scaffoldingsystems2.jpg",
      "/assets/products/scaffoldingsystems3.jpg",
    ],
    keySpecs: [
      { label: "Main Types", value: "System (modular), Tube & Fitting, Frame Scaffolding" },
      { label: "System Variants", value: "Ringlock, Cuplock, Kwikstage, Quick Lock, Crab Shoring, Tube Lock" },
      { label: "Standard Tube OD", value: "48.3 mm (lengths: 6 m / 6.4 m or custom cut 0.3–5 m)" },
      { label: "Frame Widths", value: "3 ft (36\"), 4 ft, 5 ft" },
    ],
    advantages: [
      "Supports modular access, heavy shoring, and custom site geometries.",
      "Multiple system options matched to civil and industrial project requirements.",
    ],
    features: [
      { title: "Modular Components", description: "Standards, ledgers, braces, transoms, base jacks, planks, and brackets." },
      { title: "Custom Cut Lengths", description: "Tubes cut accurately to project elevation and spacing requirements." },
    ],
    applications: ["Building construction", "Industrial maintenance", "Civil shoring & formwork", "Bridge & infrastructure access"],
    relatedSlugs: ["crowd-control-barrier", "concrete-mixing-tray", "wheelbarrow"],
  },
  {
    slug: "wheelbarrow",
    name: "Wheelbarrow",
    shortName: "Wheelbarrow",
    categorySlug: "fabrication-products",
    categoryName: "Fabrication Products",
    legacyUrl: "/pro_wheelbarrow.php",
    tagline: "Heavy-duty industrial material-handling wheelbarrow under Aahil Fabrication Products.",
    description: [
      "Built as part of Aahil Fence & Gabion's Fabrication Products division for reliable on-site material handling across construction projects, civil works, and industrial yards.",
      "Please contact our sales desk for current tray capacity, sheet gauge, wheel configuration, and bulk project pricing.",
    ],
    images: [],
    keySpecs: [
      { label: "Category", value: "Fabrication Products" },
      { label: "Availability", value: "Standard & bulk orders — full datasheet on enquiry" },
    ],
    advantages: [
      "Direct manufacturing support from our Raigad fabrication facility.",
      "Available for bulk site and contractor enquiries.",
    ],
    features: [
      { title: "Custom Fabrication Enquiry", description: "Reach out for tray gauge, capacity, wheel configuration, and bulk pricing." },
    ],
    applications: ["Construction sites", "Material movement", "Industrial yards", "Landscaping"],
    relatedSlugs: ["concrete-mixing-tray", "scaffolding", "crowd-control-barrier"],
    dataFlag:
      "The original pro_wheelbarrow.php page erroneously displayed Zinc Coated Gabion Box text and images. Those mismatched items were intentionally excluded; please supply authentic Wheelbarrow photos and specs.",
  },
  {
    slug: "concrete-mixing-tray",
    name: "Concrete Mixing Tray",
    shortName: "Concrete Mixing Tray",
    categorySlug: "fabrication-products",
    categoryName: "Fabrication Products",
    legacyUrl: "/pro_cmt.php",
    tagline: "On-site mortar and concrete mixing tray that prevents soil and mud contamination.",
    description: [
      "Concrete Mixing Tray is widely used on construction sites for mixing mortar and concrete cleanly.",
      "Its efficient usage prevents soil and mud from mixing into mortar during manual preparation, helping maintain consistent concrete mix quality on site.",
    ],
    images: [
      "/assets/products/concrete-mixing-tray1.jpeg",
      "/assets/products/concrete-mixing-tray2.webp",
      "/assets/products/concrete-mixing-tray3.jpeg",
    ],
    keySpecs: [
      { label: "Application", value: "On-site manual mortar and concrete mixing" },
      { label: "Primary Benefit", value: "Prevents soil and mud contamination in mix" },
    ],
    advantages: [
      "Keeps concrete and mortar free from ground soil and mud.",
      "Practical and reusable across active construction sites.",
    ],
    features: [
      { title: "Clean Site Mixing", description: "Contains cement slurry and aggregate for cleaner masonry work." },
    ],
    applications: ["Building construction", "Masonry & plastering", "Civil repair works", "Infrastructure sites"],
    relatedSlugs: ["wheelbarrow", "scaffolding", "crowd-control-barrier"],
    dataFlag: "Tray dimensions, sheet gauge, and capacity were not listed on the original page; request full sheet via quotation.",
  },

  // D. ROOFING PRODUCTS
  {
    slug: "colour-coated-roofing-sheet",
    name: "Colour Coated Roofing Sheet",
    shortName: "Colour Coated Roofing Sheet",
    categorySlug: "roofing-products",
    categoryName: "Roofing Products",
    legacyUrl: "/pro_colour-coated-roofing-sheet.php",
    tagline: "Durable, weather-resistant colour coated roofing sheets available in multiple finishes.",
    description: [
      "Add value and durability to your building with our colour coated roofing sheets, available in multiple finishes and designed to resist harsh weather conditions for years.",
    ],
    images: [
      "/assets/products/ccrs1.webp",
      "/assets/hero/hero_bg_1_6.jpg",
    ],
    keySpecs: [
      { label: "Product Type", value: "Colour coated profile roofing sheet" },
      { label: "Finishes", value: "Available in multiple finishes (per website overview)" },
    ],
    advantages: [
      "Weather-resistant finish designed for long service life.",
      "Suitable for industrial sheds, warehouses, and commercial buildings.",
    ],
    features: [
      { title: "Multiple Finishes", description: "Available to match industrial and architectural building envelopes." },
      { title: "Harsh Weather Resistance", description: "Engineered to protect buildings against sun and heavy monsoon rain." },
    ],
    applications: ["Industrial sheds", "Warehouses", "Commercial buildings", "Institutional roofing"],
    relatedSlugs: ["scaffolding", "3d-welded-wire-mesh", "crowd-control-barrier"],
    dataFlag:
      "The original pro_colour-coated-roofing-sheet.php page contained placeholder plumbing copy & fake testimonials (removed). Two images (ccrs2.jpg, ccrs3.jpg) also returned HTTP 422 on the source server. Please supply official thickness/profile/brand specs (e.g. JSW/Tata if applicable).",
  },
];

export const MAIN_NAV_PRODUCT_SLUGS = new Set([
  "barbed-wire",
  "chain-link-mesh",
  "3d-welded-wire-mesh",
  "razor-wire-concertina-coil",
  "gabion",
  "revet-mattress",
  "rockfall-netting",
  "sack-gabion",
  "soil-reinforcement-units",
  "crowd-control-barrier",
  "scaffolding",
  "wheelbarrow",
  "concrete-mixing-tray",
  "colour-coated-roofing-sheet",
]);

export function getProductsByCategory(categorySlug: ProductCategorySlug): ProductItem[] {
  return PRODUCTS.filter((p) => p.categorySlug === categorySlug);
}

export function getProductBySlug(slug: string): ProductItem | undefined {
  return PRODUCTS.find((p) => p.slug === slug);
}

export function getCategoryBySlug(slug: string): ProductCategory | undefined {
  return PRODUCT_CATEGORIES.find((c) => c.slug === slug);
}
