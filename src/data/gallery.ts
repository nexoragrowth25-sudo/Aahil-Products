export interface GalleryItem {
  id: string;
  src: string;
  title: string;
  category: "projects" | "plant" | "gallery";
  description?: string;
  location?: string;
  relatedProductHref?: string;
  relatedProductLabel?: string;
  hasBakedLabel?: boolean;
}

export const PLANT_MACHINERY: GalleryItem[] = [
  {
    id: "pmac-1",
    src: "/assets/plant/pmac-1.png",
    title: "Factory Shed & Office",
    category: "plant",
    description:
      "Main manufacturing shed, raw wire storage, and administrative office at our Khalapur, Raigad industrial facility.",
    location: "Plot No. 14 & 18, Khalapur, Raigad",
    relatedProductHref: "/about",
    relatedProductLabel: "About Our Facility",
    hasBakedLabel: false,
  },
  {
    id: "pmac-12",
    src: "/assets/plant/pmac-12.png",
    title: "Hexagon Double Twisted Gabion Wire Mesh Machine",
    category: "plant",
    description:
      "Primary automated double-twisted hexagonal steel wire mesh weaving line producing gabion boxes, revet mattresses, and rockfall netting.",
    location: "Raigad Manufacturing Unit",
    relatedProductHref: "/products/gabion",
    relatedProductLabel: "View Gabion Specs",
    hasBakedLabel: false,
  },
  {
    id: "pmac-11",
    src: "/assets/plant/pmac-11.png",
    title: "Welded Wire Mesh Fabric Machine",
    category: "plant",
    description:
      "Precision welded wire mesh fabrication line used to manufacture rigid fencing panels and structural mesh rolls.",
    location: "Raigad Manufacturing Unit",
    relatedProductHref: "/products/3d-welded-wire-mesh",
    relatedProductLabel: "View 3D Welded Mesh",
    hasBakedLabel: false,
  },
  {
    id: "pmac-8",
    src: "/assets/plant/pmac-8.png",
    title: "Chainlink Mesh Machine",
    category: "plant",
    description:
      "Dedicated automated weaving machine for hot-dip galvanized and PVC-coated chain link fencing mesh.",
    location: "Raigad Manufacturing Unit",
    relatedProductHref: "/products/chain-link-mesh",
    relatedProductLabel: "View Chain Link Mesh",
    hasBakedLabel: false,
  },
  {
    id: "pmac-7",
    src: "/assets/plant/pmac-7.png",
    title: "Wire PVC Coating Machine",
    category: "plant",
    description:
      "Inline polymer extrusion and PVC coating line applying dual corrosion protection for coastal and heavy-duty gabion and fence wires.",
    location: "Raigad Manufacturing Unit",
    relatedProductHref: "/products/zinc-pvc-coated-gabion-box",
    relatedProductLabel: "View Zinc PVC Gabion",
    hasBakedLabel: false,
  },
  {
    id: "pmac-10",
    src: "/assets/plant/pmac-10.png",
    title: "Barbed Wire Machine",
    category: "plant",
    description:
      "High-speed twisting and barb-forming line producing galvanized iron (GI) perimeter barbed wire.",
    location: "Raigad Manufacturing Unit",
    relatedProductHref: "/products/barbed-wire",
    relatedProductLabel: "View Barbed Wire",
    hasBakedLabel: false,
  },
  {
    id: "pmac-9",
    src: "/assets/plant/pmac-9.png",
    title: "Straight Wire Cutting Machine",
    category: "plant",
    description:
      "Precision wire straightening and cut-to-length machine feeding panel welding, bracing, and fabrication stations.",
    location: "Raigad Manufacturing Unit",
    hasBakedLabel: false,
  },
  {
    id: "pmac-2",
    src: "/assets/plant/pmac-2.png",
    title: "Power Press 200 MT",
    category: "plant",
    description:
      "Heavy-duty 200 metric ton mechanical power press for stamping, forming, and punching steel fabrication components.",
    location: "Raigad Manufacturing Unit",
    relatedProductHref: "/products/fabrication-products",
    relatedProductLabel: "Fabrication Division",
    hasBakedLabel: false,
  },
  {
    id: "pmac-5",
    src: "/assets/plant/pmac-5.png",
    title: "Power Press (Simran)",
    category: "plant",
    description:
      "Secondary heavy mechanical punching and forming press supporting brackets, clamps, and scaffolding fabrication.",
    location: "Raigad Manufacturing Unit",
    relatedProductHref: "/products/scaffolding",
    relatedProductLabel: "View Scaffolding",
    hasBakedLabel: false,
  },
  {
    id: "pmac-6",
    src: "/assets/plant/pmac-6.png",
    title: "Power Press (Mankoo)",
    category: "plant",
    description:
      "Industrial mechanical power press line for steel bracket fabrication and custom hardware components.",
    location: "Raigad Manufacturing Unit",
    relatedProductHref: "/products/fabrication-products",
    relatedProductLabel: "Fabrication Division",
    hasBakedLabel: false,
  },
  {
    id: "pmac-4",
    src: "/assets/plant/pmac-4.png",
    title: "Pipe Threading Machine",
    category: "plant",
    description:
      "Precision threading unit supporting scaffolding jacks, structural pipes, and perimeter post assemblies.",
    location: "Raigad Manufacturing Unit",
    relatedProductHref: "/products/scaffolding",
    relatedProductLabel: "View Scaffolding",
    hasBakedLabel: false,
  },
  {
    id: "pmac-3",
    src: "/assets/plant/pmac-3.png",
    title: "Drilling Machine",
    category: "plant",
    description:
      "Industrial pillar drilling station for base plates, mounting angles, and barrier frames.",
    location: "Raigad Manufacturing Unit",
    relatedProductHref: "/products/crowd-control-barrier",
    relatedProductLabel: "View Barriers",
    hasBakedLabel: false,
  },
  {
    id: "pmac-13",
    src: "/assets/plant/pmac-13.png",
    title: "Bandsaw Cutting Machine",
    category: "plant",
    description:
      "Heavy hollow-section and steel angle bandsaw cutting station delivering accurate fabrication lengths.",
    location: "Raigad Manufacturing Unit",
    relatedProductHref: "/products/fabrication-products",
    relatedProductLabel: "Fabrication Division",
    hasBakedLabel: false,
  },
];

export const FEATURED_GALLERY_CAROUSEL: GalleryItem[] = [
  {
    id: "feat-1",
    src: "/assets/gallery/gall25.jpg",
    title: "Tiered Gabion Retaining Structure",
    category: "projects",
    description:
      "Multi-tier stone-filled hexagonal double-twisted gabion retaining wall engineered for stable gravity earth retention.",
    location: "Completed Project Archive",
    relatedProductHref: "/products/gabion",
    relatedProductLabel: "View Gabion Specs",
  },
  {
    id: "feat-2",
    src: "/assets/plant/pmac-12.png",
    title: "Double-Twisted Gabion Weaving Line",
    category: "plant",
    description:
      "In-house automated hexagonal wire mesh weaving machine at our Khalapur, Raigad manufacturing unit.",
    location: "Raigad Manufacturing Unit",
    relatedProductHref: "/products/gabion",
    relatedProductLabel: "View Gabion Specs",
  },
  {
    id: "feat-3",
    src: "/assets/gallery/gall120.jpg",
    title: "3D Welded Mesh Perimeter Enclosure",
    category: "projects",
    description:
      "Rigid V-bend welded wire mesh perimeter enclosure designed for strength, visibility, and weather durability.",
    location: "Completed Project Archive",
    relatedProductHref: "/products/3d-welded-wire-mesh",
    relatedProductLabel: "View 3D Welded Mesh",
  },
  {
    id: "feat-4",
    src: "/assets/plant/pmac-7.png",
    title: "Wire PVC Coating Line",
    category: "plant",
    description:
      "Extruded polymer coating line adding secondary corrosion protection for coastal and wet environments.",
    location: "Raigad Manufacturing Unit",
    relatedProductHref: "/products/zinc-pvc-coated-gabion-box",
    relatedProductLabel: "View Zinc PVC Gabion",
  },
  {
    id: "feat-5",
    src: "/assets/gallery/gall1.jpg",
    title: "Powder-Coated V-Bend Security Fence",
    category: "gallery",
    description:
      "Architectural green powder-coated 3D welded wire mesh panel installed on structural steel posts.",
    location: "Product & Field Archive",
    relatedProductHref: "/products/3d-welded-wire-mesh",
    relatedProductLabel: "View 3D Welded Mesh",
  },
  {
    id: "feat-6",
    src: "/assets/plant/pmac-2.png",
    title: "Power Press 200 MT",
    category: "plant",
    description:
      "Heavy mechanical stamping and forming press powering in-house steel fabrication.",
    location: "Raigad Manufacturing Unit",
    relatedProductHref: "/products/fabrication-products",
    relatedProductLabel: "Fabrication Division",
  },
];

// Curated Completed Projects — deduplicated to 1–2 crisp, unique photographs per product/system.
export const PROJECT_GALLERY_ITEMS: GalleryItem[] = [
  {
    id: "gall-6",
    src: "/assets/gallery/gall6.jpg",
    title: "3D Welded Wire Mesh Corridor Fence",
    category: "projects",
    description:
      "Powder-coated V-bend 3D welded wire mesh perimeter fencing installed along an industrial service corridor.",
    location: "Completed Project Archive",
    relatedProductHref: "/products/3d-welded-wire-mesh",
    relatedProductLabel: "View 3D Welded Mesh",
  },
  {
    id: "gall-120",
    src: "/assets/gallery/gall120.jpg",
    title: "3D Welded Mesh Courtyard Enclosure",
    category: "projects",
    description:
      "Rigid welded wire mesh enclosure delivering clear visibility, impact resistance, and long-term outdoor durability.",
    location: "Completed Project Archive",
    relatedProductHref: "/products/3d-welded-wire-mesh",
    relatedProductLabel: "View 3D Welded Mesh",
  },
  {
    id: "gall-142",
    src: "/assets/gallery/gall142.jpg",
    title: "358 High-Security Weld Mesh Fence",
    category: "projects",
    description:
      "Tight-aperture anti-climb and anti-cut high-security weld mesh perimeter installation around a sports and civic complex.",
    location: "Completed Project Archive",
    relatedProductHref: "/products/3d-welded-wire-mesh",
    relatedProductLabel: "View Welded Mesh",
  },
  {
    id: "gall-25",
    src: "/assets/gallery/gall25.jpg",
    title: "Multi-Tier Gabion Retaining Wall",
    category: "projects",
    description:
      "Multi-tier stone-filled hexagonal double-twisted gabion gravity wall built for durable earth retention and free drainage.",
    location: "Completed Project Archive",
    relatedProductHref: "/products/gabion",
    relatedProductLabel: "View Gabion Specs",
  },
  {
    id: "gall-99",
    src: "/assets/gallery/gall99.jpg",
    title: "Heavy-Duty Gabion Gravity Wall",
    category: "projects",
    description:
      "Completed large-scale gabion retaining wall seated on a reinforced concrete plinth for slope and road stability.",
    location: "Completed Project Archive",
    relatedProductHref: "/products/gabion",
    relatedProductLabel: "View Gabion Specs",
  },
  {
    id: "gall-71",
    src: "/assets/gallery/gall71.jpg",
    title: "Double-Twisted Gabion Box Unit",
    category: "projects",
    description:
      "Assembled hexagonal double-twisted wire mesh gabion basket pre-formed prior to site filling and lacing.",
    location: "Completed Project Archive",
    relatedProductHref: "/products/gabion",
    relatedProductLabel: "View Gabion Specs",
  },
  {
    id: "gall-16",
    src: "/assets/gallery/gall16.jpg",
    title: "Gabion Riverbank Revetment Mattress",
    category: "projects",
    description:
      "Curved stone-filled revetment mattress installation protecting active riverbank slopes against scour and erosion.",
    location: "Completed Project Archive",
    relatedProductHref: "/products/revet-mattress",
    relatedProductLabel: "View Revet Mattress",
  },
  {
    id: "gall-124",
    src: "/assets/gallery/gall124.jpg",
    title: "Stepped Riverbank Gabion Wall",
    category: "projects",
    description:
      "Stepped gabion embankment structure providing permanent flood-zone channel protection along a river corridor.",
    location: "Completed Project Archive",
    relatedProductHref: "/products/revet-mattress",
    relatedProductLabel: "View Revet Mattress",
  },
  {
    id: "gall-81",
    src: "/assets/gallery/gall81.jpg",
    title: "Highway Slope Rockfall Netting",
    category: "projects",
    description:
      "High-tensile hexagonal double-twisted rockfall drapery netting protecting an active highway cut slope from loose debris.",
    location: "Completed Project Archive",
    relatedProductHref: "/products/rockfall-netting",
    relatedProductLabel: "View Rockfall Netting",
  },
  {
    id: "gall-87",
    src: "/assets/gallery/gall87.jpg",
    title: "Rockfall Netting Anchor Plate Detail",
    category: "projects",
    description:
      "Close-up of rock bolt bearing plate, steel wire rope, and hexagonal mesh anchoring on a steep rock face.",
    location: "Completed Project Archive",
    relatedProductHref: "/products/rockfall-netting",
    relatedProductLabel: "View Rockfall Netting",
  },
  {
    id: "gall-83",
    src: "/assets/gallery/gall83.jpg",
    title: "Highway Tunnel Portal Retaining Wall",
    category: "projects",
    description:
      "Stone-faced retaining and slope stabilization wall flanking a major highway tunnel portal.",
    location: "Completed Project Archive",
    relatedProductHref: "/products/gabion",
    relatedProductLabel: "View Gabion Specs",
  },
  {
    id: "gall-53",
    src: "/assets/gallery/gall53.jpg",
    title: "GI Chain Link Mesh Perimeter",
    category: "projects",
    description:
      "Hot-dip galvanized chain link diamond mesh fencing installed on structural steel posts along an industrial building.",
    location: "Completed Project Archive",
    relatedProductHref: "/products/chain-link-mesh",
    relatedProductLabel: "View Chain Link Mesh",
  },
  {
    id: "gall-52",
    src: "/assets/gallery/gall52.jpg",
    title: "PVC-Coated Chain Link Mesh Rolls",
    category: "projects",
    description:
      "Finished dark-green PVC-coated chain link fencing rolls manufactured for enhanced weather and corrosion resistance.",
    location: "Completed Project Archive",
    relatedProductHref: "/products/chain-link-mesh",
    relatedProductLabel: "View Chain Link Mesh",
  },
  {
    id: "gall-40",
    src: "/assets/gallery/gall40.jpg",
    title: "Galvanized Barbed Wire Fence",
    category: "projects",
    description:
      "Multi-strand galvanized barbed wire line fencing strung across concrete perimeter posts for rural and boundary protection.",
    location: "Completed Project Archive",
    relatedProductHref: "/products/barbed-wire",
    relatedProductLabel: "View Barbed Wire",
  },
  {
    id: "gall-14",
    src: "/assets/gallery/gall14.jpg",
    title: "Razor Wire Concertina Coil Topper",
    category: "projects",
    description:
      "High-deterrent helical razor wire concertina coil installed atop a stone boundary wall on Y-arm brackets.",
    location: "Completed Project Archive",
    relatedProductHref: "/products/razor-wire-concertina-coil",
    relatedProductLabel: "View Razor Wire",
  },
  {
    id: "gall-60",
    src: "/assets/gallery/gall60.jpg",
    title: "Concertina Coil over Gabion & Chain Link",
    category: "projects",
    description:
      "Integrated perimeter defense combining a stone gabion base wall, chain link mesh fence, and top razor wire coil.",
    location: "Completed Project Archive",
    relatedProductHref: "/products/razor-wire-concertina-coil",
    relatedProductLabel: "View Razor Wire",
  },
  {
    id: "gall-74",
    src: "/assets/gallery/gall74.jpg",
    title: "Soil Reinforcement Embankment Slope",
    category: "projects",
    description:
      "Engineered soil reinforcement and stone-armored slope stabilization system supporting road embankment grading.",
    location: "Completed Project Archive",
    relatedProductHref: "/products/soil-reinforcement-units",
    relatedProductLabel: "View Soil Reinforcement",
  },
  {
    id: "gall-96",
    src: "/assets/gallery/gall96.jpg",
    title: "Sack Gabion Retaining Barrier Units",
    category: "projects",
    description:
      "Aggregate-filled modular wire-and-geotextile sack gabion units staged for rapid embankment and flood barrier deployment.",
    location: "Completed Project Archive",
    relatedProductHref: "/products/sack-gabion",
    relatedProductLabel: "View Sack Gabion",
  },
  {
    id: "gall-133",
    src: "/assets/gallery/gall133.jpg",
    title: "Geotextile-Lined Containment Cage",
    category: "projects",
    description:
      "Heavy-duty welded steel mesh unit lined with non-woven geotextile fabric for soil, sand, and debris retention.",
    location: "Completed Project Archive",
    relatedProductHref: "/products/sack-gabion",
    relatedProductLabel: "View Sack Gabion",
  },
  {
    id: "gall-63",
    src: "/assets/gallery/gall63.jpg",
    title: "Galvanized Crowd Control Barriers",
    category: "projects",
    description:
      "Interlocking hot-dip galvanized steel pedestrian and crowd control barricades ready for municipal and event dispatch.",
    location: "Completed Project Archive",
    relatedProductHref: "/products/crowd-control-barrier",
    relatedProductLabel: "View Barriers",
  },
  {
    id: "gall-65",
    src: "/assets/gallery/gall65.jpg",
    title: "Powder-Coated Crowd Control Barriers",
    category: "projects",
    description:
      "Stacked black powder-coated tubular steel crowd barriers engineered for heavy outdoor reuse.",
    location: "Completed Project Archive",
    relatedProductHref: "/products/crowd-control-barrier",
    relatedProductLabel: "View Barriers",
  },
  {
    id: "gall-90",
    src: "/assets/gallery/gall90.jpg",
    title: "Steel H-Frame Scaffolding System",
    category: "projects",
    description:
      "Assembled tubular steel H-frame scaffolding tower fabricated in-house for construction and maintenance access.",
    location: "Completed Project Archive",
    relatedProductHref: "/products/scaffolding",
    relatedProductLabel: "View Scaffolding",
  },
  {
    id: "gall-93",
    src: "/assets/gallery/gall93.jpg",
    title: "Cross-Braced Scaffolding Frame",
    category: "projects",
    description:
      "Painted structural steel scaffolding frame with diagonal cross-bracing inspected prior to dispatch.",
    location: "Completed Project Archive",
    relatedProductHref: "/products/scaffolding",
    relatedProductLabel: "View Scaffolding",
  },
  {
    id: "gall-61",
    src: "/assets/gallery/gall61.jpg",
    title: "Heavy-Duty Concrete Mixing Trays",
    category: "projects",
    description:
      "Fabricated steel concrete and mortar mixing trays built with reinforced folded edges for rugged site handling.",
    location: "Completed Project Archive",
    relatedProductHref: "/products/concrete-mixing-tray",
    relatedProductLabel: "View Mixing Tray",
  },
  {
    id: "gall-10",
    src: "/assets/gallery/gall10.jpg",
    title: "Blue Colour Coated Roofing Sheet",
    category: "projects",
    description:
      "Weather-resistant blue colour coated metal roofing sheet installation providing clean aesthetics and thermal durability.",
    location: "Completed Project Archive",
    relatedProductHref: "/products/colour-coated-roofing-sheet",
    relatedProductLabel: "View Roofing Sheets",
  },
  {
    id: "gall-73",
    src: "/assets/gallery/gall73.jpg",
    title: "Classic Colour Coated Roofing Sheet",
    category: "projects",
    description:
      "Precision-profiled light colour coated roofing sheet application suited for residential and heritage-style structures.",
    location: "Completed Project Archive",
    relatedProductHref: "/products/colour-coated-roofing-sheet",
    relatedProductLabel: "View Roofing Sheets",
  },
  {
    id: "gall-75",
    src: "/assets/gallery/gall75.jpg",
    title: "Fabricated Y-Arm Fence Brackets",
    category: "projects",
    description:
      "Welded hollow-section Y-arm base-plate brackets fabricated for mounting razor wire and barbed wire toppers.",
    location: "Completed Project Archive",
    relatedProductHref: "/products/fabrication-products",
    relatedProductLabel: "Fabrication Division",
  },
  {
    id: "gall-76",
    src: "/assets/gallery/gall76.jpg",
    title: "Galvanized Structural Fencing Posts",
    category: "projects",
    description:
      "Pre-punched galvanized steel fence posts prepared for dispatch with weld mesh and chain link perimeter orders.",
    location: "Completed Project Archive",
    relatedProductHref: "/products/security-fencing",
    relatedProductLabel: "Security Fencing",
  },
];

// Deduplicated Product & Field archive (exact duplicates gall35 and gall45 removed from disk and data)
const FIELD_ONLY_NUMS = [
  1, 2, 3, 4, 9, 28, 29, 30, 33, 34, 36, 37, 38, 39, 41, 42, 43, 44, 46, 47, 49, 50,
];

export const FIELD_GALLERY_ITEMS: GalleryItem[] = FIELD_ONLY_NUMS.map((n) => ({
  id: `gall-${n}`,
  src: `/assets/gallery/gall${n}.jpg`,
  title: `Field & Product Photo #${n}`,
  category: "gallery",
  description:
    "Original product, fabrication, and field photography from Aahil Products Co. Pvt. Ltd.",
  location: "Aahil Fence & Gabion Archive",
}));

export const ALL_GALLERY_ITEMS: GalleryItem[] = [
  ...PROJECT_GALLERY_ITEMS,
  ...FIELD_GALLERY_ITEMS,
];
