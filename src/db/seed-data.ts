export interface SiteConfig {
  companyName: string;
  companyNameAr: string;
  tagline: string;
  heroTitle: string;
  heroTitleAr?: string;
  heroSubtitle: string;
  heroSubtitleAr?: string;
  heroBgImage: string;
  heroAccentImage: string;
  stat1Value: string;
  stat1ValueAr?: string;
  stat1Label: string;
  stat1LabelAr?: string;
  stat2Value: string;
  stat2ValueAr?: string;
  stat2Label: string;
  stat2LabelAr?: string;
  stat3Value: string;
  stat3ValueAr?: string;
  stat3Label: string;
  stat3LabelAr?: string;
  aboutIntro: string;
  aboutIntroAr?: string;
  vision: string;
  visionAr?: string;
  mission: string;
  missionAr?: string;
  aboutImage: string;
  complianceStandards: string;
  workforceSummary: string;
  workforceSummaryAr?: string;
  coreValues: string[];
  whyChooseUs: string[];
  approvedSuppliers: string[];
  address: string;
  addressAr?: string;
  phone: string;
  whatsapp: string;
  email: string;
  mapEmbedUrl: string;
  brochureUrl: string;
}

export const DEFAULT_SITE_CONFIG: SiteConfig = {
  companyName: "EL MASSRY STEEL",
  companyNameAr: "المصري ستيل للإنشاءات المعدنية",
  tagline: "Steel Structures & Fabrication",
  heroTitle: "Engineered for Strength.\nBuilt to Last.",
  heroSubtitle:
    "Egyptian steel fabrication and erection specialists delivering Pre-Engineered Buildings (PEB), Hot-Rolled Steel Structures, and architectural metal works for Egypt's flagship industrial and national infrastructure projects.",
  heroBgImage: "/assets/hero/hero-steel-bg.webp",
  heroAccentImage: "/assets/hero/welder-sparks.webp",
  stat1Value: "24,000 m²",
  stat1Label: "Integrated Facility",
  stat2Value: "1,000 MT/Month",
  stat2Label: "Production Capacity",
  stat3Value: "Sadat City",
  stat3Label: "Industrial Zone 8",
  aboutIntro:
    "EL Massry Steel is an Egyptian factory specialized in the fabrication and installation of steel structures and metal works for industrial, commercial, and national infrastructure projects. Committed to skilled workmanship, efficient production processes, strict quality control, and on-time delivery.",
  vision:
    "To be a trusted and preferred partner in the steel construction industry by delivering innovative, durable, and high-quality metal solutions while contributing to the development of sustainable infrastructure.",
  mission:
    "To provide reliable steel fabrication and metal construction services that meet the highest standards of quality, safety, and efficiency. We are committed to continuous improvement, developing our workforce, utilizing modern manufacturing techniques, and building lasting relationships with our clients through integrity, excellence, and on-time project delivery.",
  aboutImage: "/assets/hero/welder-sparks.webp",
  complianceStandards: "AISC · ASTM · AWS D1.1 · BS · API 650/620 · ECP",
  workforceSummary: "15 Engineers & 80 Certified Technicians",
  coreValues: [
    "Safety First",
    "Quality Commitment",
    "Integrity & Innovation",
    "Customer Focus",
    "Engineering Excellence",
    "Continuous Improvement",
  ],
  whyChooseUs: [
    "Advanced 24,000 m² Manufacturing Facility",
    "Experienced Engineering & QC Team",
    "Strict Quality Control & AWS D1.1 Qualified Welders",
    "On-Time Delivery & Reliable Logistics",
    "Customized Fabrication Solutions",
    "Uncompromising Commitment to HSE & Safety",
  ],
  approvedSuppliers: [
    "Ezz Steel (Flat Products)",
    "Tosyali Demir Çelik",
    "El Sewedy ASF Galvanizing Plant",
    "Jotun Industrial Coatings (Jotamastic 90 / Hardtop XP)",
    "European Building Systems (EBS)",
  ],
  address: "Industrial Zone 8, El Sadat City, El Menofia, Egypt",
  phone: "01033218519",
  whatsapp: "201033218519",
  email: "sales@elmassrysteel.com",
  mapEmbedUrl:
    "https://www.google.com/maps?q=Industrial+Zone+8,+Sadat+City,+Egypt&output=embed",
  brochureUrl: "",
};

export const SEED_PRODUCTS = [
  {
    slug: "steel-structures",
    name: "Steel Structures",
    category: "Structural Steel",
    shortDescription:
      "Heavy hot-rolled and built-up structural steel frameworks engineered for factories, logistics hubs, and national megaprojects.",
    fullDescription:
      "El Massry Steel fabricates and installs turnkey structural steel systems in full compliance with AISC, ASTM, AWS D1.1, BS, and Egyptian Code of Practice (ECP). Our integrated Sadat City facility handles CNC plasma cutting, automated submerged-arc welding, sand blasting, and industrial coating up to 1,000 MT/month.",
    imageUrl: "/assets/products/steel-structures.webp",
    galleryJson: JSON.stringify([
      "/assets/products/steel-structures.webp",
      "/assets/products/peb-buildings.webp",
      "/assets/projects/mohamed-naguib-4.webp",
    ]),
    typesJson: JSON.stringify([
      "Hot Rolled Steel Structures (HRSS)",
      "Built-Up Sections & Plate Girders",
      "Steel Truck Sheds & Car Sheds",
      "Industrial Hangars & Warehouses",
      "Commercial & Multi-Storey Steel Frames",
    ]),
    materialsJson: JSON.stringify([
      "ASTM A36 / A572 Gr.50 Structural Steel",
      "EN S275JR / S355JR Certified Plates & Profiles",
      "Ezz Steel & Tosyali Mill-Certified Steel",
      "Jotun Epoxy & Polyurethane Coating Systems",
    ]),
    applicationsJson: JSON.stringify([
      "Industrial Manufacturing Plants",
      "Logistics & Cold Storage Warehouses",
      "GIS Substations & Utility Facilities",
      "Agricultural & Livestock Complexes",
      "Commercial & Military Infrastructure",
    ]),
    featuresJson: JSON.stringify([
      "1,000 MT/Month integrated fabrication capacity",
      "AWS D1.1 qualified welders & calibrated QC",
      "Full shop drawings, fabrication, sandblasting & erection",
      "Cost-effective clear-span engineering",
    ]),
    specificationsJson: JSON.stringify([
      "Standards: AISC, ASTM, AWS D1.1, BS, API 650/620, ECP",
      "Surface Prep: SA 2.5 Sandblasting & Shot Blasting",
      "Coating: Hot-Dip Galvanized or Jotun Jotamastic 90 / Hardtop XP",
    ]),
    displayOrder: 1,
  },
  {
    slug: "peb-buildings",
    name: "PEB Buildings",
    category: "Structural Steel",
    shortDescription:
      "Pre-Engineered Steel Buildings optimized for rapid erection, wide clear spans, and maximum structural economy.",
    fullDescription:
      "Our Pre-Engineered Buildings (PEB) combine tapered built-up primary frames, cold-formed Z & C purlins, insulated sandwich panel or single-skin cladding, and precision metal flashing to cut construction timelines while maximizing usable interior span.",
    imageUrl: "/assets/products/peb-buildings.webp",
    galleryJson: JSON.stringify([
      "/assets/products/peb-buildings.webp",
      "/assets/projects/kemet-factory-1.webp",
      "/assets/projects/chemical-factory-1.webp",
    ]),
    typesJson: JSON.stringify([
      "Clear Span PEB Warehouses",
      "Multi-Span Industrial Plants",
      "Cold Storage & Food Logistics Buildings",
      "Lean-To & Mezzanine Expansion Systems",
    ]),
    materialsJson: JSON.stringify([
      "High-Strength Built-Up Tapered Columns & Rafters",
      "Galvanized Z, C & Omega Cold-Formed Purlins",
      "Corrugated Sheets & Insulated Sandwich Panels",
    ]),
    applicationsJson: JSON.stringify([
      "Factories & Production Halls",
      "Cold Storage & Food Processing",
      "Distribution & Logistics Centers",
      "Showrooms & Commercial Facilities",
    ]),
    featuresJson: JSON.stringify([
      "Up to 40% faster construction than conventional concrete",
      "Lightweight optimized steel tonnage",
      "Easy future bay expansion",
      "Complete weather-tight cladding & drainage accessories",
    ]),
    specificationsJson: JSON.stringify([
      "Clear Spans: Custom engineered from 12m to 60m+",
      "Secondary Members: Cold-formed galvanized Z & C sections",
      "Turnkey Supply: Primary steel, purlins, sheeting, flashing & erection",
    ]),
    displayOrder: 2,
  },
  {
    slug: "wire-mesh-fence",
    name: "Wire Mesh Fence",
    category: "Fencing Systems",
    shortDescription:
      "High-security welded wire mesh perimeter fencing systems engineered for durability and corrosion resistance.",
    fullDescription:
      "We design, manufacture, and install high-quality wire mesh fencing systems providing long-term perimeter security for residential resorts, factories, substations, and public infrastructure projects across Egypt.",
    imageUrl: "/assets/products/wire-mesh-fence.webp",
    galleryJson: JSON.stringify([
      "/assets/products/wire-mesh-fence.webp",
      "/assets/projects/substation-fence-1.webp",
    ]),
    typesJson: JSON.stringify([
      "3D V-Bend Welded Mesh Panels",
      "Anti-Climb 358 Security Mesh",
      "Framed Industrial Wire Mesh Gates",
      "Heavy-Duty Substation Enclosures",
    ]),
    materialsJson: JSON.stringify([
      "Galvanized Steel",
      "Stainless Steel 316 & 304",
      "Mild Steel",
      "PVC or Powder-Coated Finishes",
    ]),
    applicationsJson: JSON.stringify([
      "Industrial & Commercial Facilities",
      "Factories & Warehouses",
      "Residential Compounds & North Coast Resorts",
      "Public Infrastructure & Utility Substations",
      "High-Security Perimeters",
    ]),
    featuresJson: JSON.stringify([
      "High structural rigidity and corrosion resistance",
      "Custom panel heights, apertures & RAL powder-coat colors",
      "Modular fast installation and low maintenance",
      "Manufactured strictly to consultant project specifications",
    ]),
    specificationsJson: JSON.stringify([
      "Finishes: Hot-Dip Galvanized, PVC-Coated, Electrostatic Powder Coated",
      "Posts: RHS/SHS or tubular steel posts with tamper-proof fixings",
    ]),
    displayOrder: 3,
  },
  {
    slug: "chain-link-fence",
    name: "Chain Link Fence",
    category: "Fencing Systems",
    shortDescription:
      "Economical, durable, maintenance-free galvanized and PVC-coated chain link fencing for vast industrial perimeters.",
    fullDescription:
      "Chain-link fencing from El Massry Steel is sturdy, maintenance-free, and cost-effective for securing large industrial lands, GIS substations, agricultural estates, and coastal developments. Available in multiple mesh apertures, wire gauges, barbed/razor wire toppings, and polymer color coatings.",
    imageUrl: "/assets/products/chain-link-fence.webp",
    galleryJson: JSON.stringify([
      "/assets/products/chain-link-fence.webp",
      "/assets/projects/substation-fence-2.webp",
      "/assets/projects/substation-fence-3.webp",
    ]),
    typesJson: JSON.stringify([
      "Hot-Dip Galvanized Chain Link",
      "PVC-Coated Chain Link (Green, Black, Brown)",
      "Concertina Razor & Barbed Wire Security Topping",
      "Heavy-Duty Swing & Sliding Perimeter Gates",
    ]),
    materialsJson: JSON.stringify([
      "Heavy Zinc-Coated Galvanized Steel Wire",
      "UV-Stabilized Polymer / PVC Coated Wire",
      "Galvanized Tubular Line, Corner & Straining Posts",
    ]),
    applicationsJson: JSON.stringify([
      "GIS Electrical Substations & Power Plants",
      "Resort & Real Estate Boundary Perimeters",
      "Factories, Farms & Logistics Yards",
      "Construction Sites & Highways",
    ]),
    featuresJson: JSON.stringify([
      "Economical per-linear-meter perimeter coverage",
      "Flexible installation over uneven desert or coastal terrain",
      "Long corrosion-free service life in harsh climates",
      "Complete system including tension wires, struts & gates",
    ]),
    specificationsJson: JSON.stringify([
      "Mesh Sizes: 30x30mm, 50x50mm, 60x60mm custom apertures",
      "Coatings: Hot-Dip Galvanized (ASTM A123) or PVC Polymer Coated",
    ]),
    displayOrder: 4,
  },
  {
    slug: "steel-fences",
    name: "Steel Fences & Security Palisades",
    category: "Fencing Systems",
    shortDescription:
      "Heavy-duty palisade, tubular, and sheet-metal security fences engineered for industrial & government perimeters.",
    fullDescription:
      "Our architectural and high-security steel fencing systems combine robust perimeter protection with clean industrial aesthetics, fabricated to custom consultant elevations and finished with hot-dip galvanizing or electrostatic powder coating.",
    imageUrl: "/assets/products/steel-fences.webp",
    galleryJson: JSON.stringify(["/assets/products/steel-fences.webp"]),
    typesJson: JSON.stringify([
      "Tubular & Spear-Top Steel Fences",
      "Corrugated Sheet Metal Boundary Fences",
      "High-Security Palisade Fences",
      "Architectural Decorative Metal Balustrades",
    ]),
    materialsJson: JSON.stringify([
      "Hot-Dip Galvanized Structural Steel",
      "Electrostatic Powder-Coated Mild Steel",
      "Industrial Epoxy Painted Steel",
    ]),
    applicationsJson: JSON.stringify([
      "Industrial Facilities & Cement Plants",
      "Government & Military Buildings",
      "Warehouses & Logistics Parks",
      "High-Security Compounds & Coastal Projects",
    ]),
    featuresJson: JSON.stringify([
      "Maximum physical deterrence and impact strength",
      "Anti-corrosion hot-dip galvanizing at El Sewedy ASF",
      "Custom height, spike tops, and automated gate integration",
    ]),
    specificationsJson: JSON.stringify([
      "Finishes: Hot-Dip Galvanized, Powder Coated, Epoxy Painted",
      "Custom fabrication to architectural & security drawings",
    ]),
    displayOrder: 5,
  },
  {
    slug: "steel-grating",
    name: "Steel Grating",
    category: "Access & Building Components",
    shortDescription:
      "High-load industrial steel grating panels, walkways, trench covers, and stair treads with slip-resistant finishes.",
    fullDescription:
      "We manufacture and supply premium heavy-duty steel grating solutions that combine structural load capacity, drainage efficiency, and anti-slip safety for industrial platforms, power plants, water treatment facilities, and transit stations.",
    imageUrl: "/assets/products/steel-grating.webp",
    galleryJson: JSON.stringify([
      "/assets/products/steel-grating.webp",
      "/assets/products/steel-grating-2.webp",
    ]),
    typesJson: JSON.stringify([
      "Welded Steel Grating",
      "Serrated Anti-Slip Grating",
      "Plain Surface Grating",
      "Press-Locked Grating",
      "Heavy-Duty Galvanized Trench Covers",
    ]),
    materialsJson: JSON.stringify([
      "Hot-Dip Galvanized Carbon Steel",
      "Stainless Steel 304 / 316",
      "Untreated or Painted Mild Steel",
    ]),
    applicationsJson: JSON.stringify([
      "Industrial Mezzanine Platforms",
      "Catwalks & Maintenance Walkways",
      "Industrial Stair Treads",
      "Drainage Trenches & Cable Channels",
    ]),
    featuresJson: JSON.stringify([
      "High load-bearing strength-to-weight ratio",
      "Slip-resistant serrated bearing bar options",
      "Supplied with Grating Clips, Hold-Down Clamps, Fixing Brackets & Anchor Bolts",
      "Custom panel cutouts and banding to shop drawings",
    ]),
    specificationsJson: JSON.stringify([
      "Accessories: Saddle Clips, Hold-Down Clamps, Fixing Brackets, Anchor Bolts",
      "Coating: Hot-Dip Galvanized per ASTM A123",
    ]),
    displayOrder: 6,
  },
  {
    slug: "chequer-plate",
    name: "Chequer Plate",
    category: "Access & Building Components",
    shortDescription:
      "Anti-slip raised-pattern galvanized and carbon steel chequer plates for industrial floors, ramps, and trench covers.",
    fullDescription:
      "Manufactured from low-carbon steel and protected with heavy zinc coating, our chequer plates feature precision raised tread patterns for reliable anti-slip performance on industrial flooring, electrical room trench covers, ramps, and elevator platforms.",
    imageUrl: "/assets/products/chequer-plate.webp",
    galleryJson: JSON.stringify([
      "/assets/products/chequer-plate.webp",
      "/assets/projects/station-metalworks-1.webp",
    ]),
    typesJson: JSON.stringify([
      "Diamond Pattern Chequer Plate",
      "Willow Leaf / Teardrop Pattern",
      "Lentil & Five-Bar Pattern",
      "Custom Fabricated Cable Trench Covers with Lifting Handles",
    ]),
    materialsJson: JSON.stringify([
      "Low-Carbon Structural Steel",
      "Electric Galvanized Steel",
      "Hot-Dip Galvanized Steel",
    ]),
    applicationsJson: JSON.stringify([
      "Industrial Floors & Platforms",
      "Loading Ramps & Walkways",
      "Electrical Room & Substation Cable Trench Covers",
      "Elevator Floors & Heavy Vehicles",
    ]),
    featuresJson: JSON.stringify([
      "Non-slip raised tread surface for high safety",
      "Heavy zinc protection against rust and corrosion",
      "CNC cutting, bending, and hinged trench-cover fabrication",
    ]),
    specificationsJson: JSON.stringify([
      "Thickness: 2.5mm – 8.0mm",
      "Width: 100mm – 2,000mm | Length: 500mm – 12,000mm",
      "Patterns: Diamond, Willow Leaf, Lentils, T-Pattern, Round",
      "Surface: Electric Galvanized or Hot-Dip Galvanized",
    ]),
    displayOrder: 7,
  },
  {
    slug: "metal-flashing",
    name: "Metal Flashing & Cold-Formed Profiles",
    category: "Steel Products",
    shortDescription:
      "Precision CNC-bent galvanized metal flashing, Z/C/Omega purlins, roof trims, and weatherproofing profiles.",
    fullDescription:
      "El Massry Steel manufactures custom metal flashings and cold-formed steel sections (Z, C & Omega) engineered to seal roof perimeters, ridge caps, gutters, and wall penetrations against harsh weather while delivering clean architectural lines.",
    imageUrl: "/assets/products/metal-flashing.webp",
    galleryJson: JSON.stringify(["/assets/products/metal-flashing.webp"]),
    typesJson: JSON.stringify([
      "Roof Perimeter & Parapet Flashing",
      "Ridge Caps, Eave Gutters & Downspouts",
      "Corner, Door & Window Jamb Trims",
      "Cold-Formed Z, C & Omega Steel Sections",
    ]),
    materialsJson: JSON.stringify([
      "Galvanized Steel (IBC min. 0.5mm thickness & up)",
      "Pre-Painted Color-Coated Steel (PPGI)",
      "Aluminum & Stainless Steel Sheets",
    ]),
    applicationsJson: JSON.stringify([
      "PEB Warehouse & Factory Roofing",
      "Sandwich Panel Cladding Terminations",
      "Commercial Facade Weatherproofing",
      "Secondary Structural Framing (Purlins & Girts)",
    ]),
    featuresJson: JSON.stringify([
      "Hydraulic press brake precision up to 3m+ lengths",
      "Guaranteed weather tightness at roof & wall junctions",
      "Custom profiles bent strictly to project BOQ drawings",
    ]),
    specificationsJson: JSON.stringify([
      "Minimum Recommended Thickness: 0.5mm Galvanized Steel (per IBC)",
      "Custom gauges from 0.5mm to 3.0mm in RAL matched finishes",
    ]),
    displayOrder: 8,
  },
  {
    slug: "handrails-architectural-metalworks",
    name: "Handrails, Ladders & Architectural Metal Works",
    category: "Access & Building Components",
    shortDescription:
      "Stainless steel 316/304 handrails, marine/caged steel ladders, tactile strips, steel doors, and station metal works.",
    fullDescription:
      "Proven on Egypt's Monorail Stations (4 & 9), BRT stations, and major hospitality projects, our architectural metalwork division fabricates high-precision stainless steel handrails, safety-caged vertical ladders, laser-engraved room signage, tactile indicators, and heavy steel doors.",
    imageUrl: "/assets/products/handrails-metalworks.webp",
    galleryJson: JSON.stringify([
      "/assets/products/handrails-metalworks.webp",
      "/assets/projects/monorail-handrails-2.webp",
      "/assets/projects/monorail-handrails-3.webp",
      "/assets/projects/station-metalworks-2.webp",
      "/assets/projects/station-metalworks-3.webp",
    ]),
    typesJson: JSON.stringify([
      "Stainless Steel 304 / 316 Handrails & Balustrades",
      "Caged Steel Access & Marine Ladders",
      "Stainless Steel Tactile Warning Studs & Strips",
      "Fire-Rated / Heavy Steel Technical Doors & Engraved Signage",
    ]),
    materialsJson: JSON.stringify([
      "Stainless Steel Grade 316L & 304 (Brushed / Mirror)",
      "Hot-Dip Galvanized Carbon Steel",
      "Electrostatic Powder-Coated Architectural Steel",
    ]),
    applicationsJson: JSON.stringify([
      "Monorail, LRT & BRT Transit Stations",
      "Hotels, Malls & Commercial Buildings",
      "Industrial Rooftops, Tanks & Water Towers",
      "Technical Rooms & Public Facilities",
    ]),
    featuresJson: JSON.stringify([
      "Seamless TIG welding and hairline architectural polishing",
      "Approved by HILL International, Arab Contractors & Power Builders",
      "Full compliance with public-transit accessibility & safety codes",
    ]),
    specificationsJson: JSON.stringify([
      "Welding: Precision TIG welded & satin polished joints",
      "Fasteners: Stainless Steel A4 / FM-753 Seismic Anchors",
    ]),
    displayOrder: 9,
  },
];

export const SEED_PROJECTS = [
  {
    slug: "mostakbal-misr-gates",
    title: "Mostakbal Misr Gates (18 Monumental Gates)",
    category: "Steel Structures",
    client: "جهاز مستقبل مصر للتنمية المستدامة",
    consultant: "As Built",
    mainContractor: "El Massry Steel",
    location: "Dabaa Road, Egypt",
    scope: "Steel Structure Design, Fabrication & Erection",
    projectType: "National Infrastructure",
    description:
      "Complete structural steel fabrication and on-site installation of 18 iconic monumental entrance gates across the Mostakbal Misr Sustainable Development mega-project along Dabaa Road.",
    coverImage: "/assets/projects/mostakbal-gates-1.webp",
    galleryJson: JSON.stringify([
      "/assets/projects/mostakbal-gates-1.webp",
      "/assets/projects/mostakbal-gates-2.webp",
      "/assets/projects/mostakbal-gates-3.webp",
      "/assets/projects/mostakbal-gates-4.webp",
    ]),
    isFeatured: 1,
    displayOrder: 1,
  },
  {
    slug: "mohamed-naguib-military-warehouses",
    title: "Warehouses – Mohamed Naguib Military Base",
    category: "Steel Structures",
    client: "الهيئة الهندسية للقوات المسلحة",
    consultant: "Engineering Authority",
    mainContractor: "El Massry Steel",
    location: "El Hammam, Matrouh, Egypt",
    scope: "Steel Structure & Metal Works",
    projectType: "Industrial & Military Facility",
    description:
      "Large-scale multi-bay structural steel warehouses featuring heavy hot-rolled columns, wide-span trusses, full corrugated roof/wall cladding, and architectural steel doors.",
    coverImage: "/assets/projects/mohamed-naguib-1.webp",
    galleryJson: JSON.stringify([
      "/assets/projects/mohamed-naguib-1.webp",
      "/assets/projects/mohamed-naguib-2.webp",
      "/assets/projects/mohamed-naguib-3.webp",
      "/assets/projects/mohamed-naguib-4.webp",
    ]),
    isFeatured: 1,
    displayOrder: 2,
  },
  {
    slug: "monorail-stations-4-and-9",
    title: "Monorail Stations (Station 4 & Station 9)",
    category: "Infrastructure & Stations",
    client: "المقاولون العرب – فرع مدينة نصر",
    consultant: "HILL International",
    mainContractor: "Power Builders for Specialized Engineering",
    location: "Cairo / New Administrative Capital, Egypt",
    scope: "Stainless Steel Handrails, Walkways, Tactile & Station Metal Works",
    projectType: "National Transit Infrastructure",
    description:
      "Fabrication and precision installation of stainless steel 316/304 staircases handrails, metal walkways, cable trench chequer covers, tactile warning indicators, steel doors, and engraved station signage — awarded official Certificates of Appreciation.",
    coverImage: "/assets/projects/monorail-handrails-1.webp",
    galleryJson: JSON.stringify([
      "/assets/projects/monorail-handrails-1.webp",
      "/assets/projects/monorail-handrails-2.webp",
      "/assets/projects/monorail-handrails-3.webp",
      "/assets/projects/station-metalworks-1.webp",
      "/assets/projects/station-metalworks-2.webp",
      "/assets/projects/station-metalworks-3.webp",
    ]),
    isFeatured: 1,
    displayOrder: 3,
  },
  {
    slug: "mostakbal-misr-livestock-farm",
    title: "Livestock Production Farm Complex (مزرعة الإنتاج الحيواني)",
    category: "Steel Structures",
    client: "جهاز مستقبل مصر للتنمية المستدامة",
    consultant: "As Built",
    mainContractor: "ARCON Group / ZAIN / Al Arabia Contracting",
    location: "Dabaa Road, Egypt",
    scope: "Steel Sheds, Truck Sheds, Car Sheds & Shading Structures",
    projectType: "Agricultural & Industrial Facility",
    description:
      "Extensive structural steel shading halls, steel cattle pens, ventilated double-pitch roof structures, and utility sheds engineered for durability in harsh desert conditions.",
    coverImage: "/assets/projects/livestock-farm-1.webp",
    galleryJson: JSON.stringify([
      "/assets/projects/livestock-farm-1.webp",
      "/assets/projects/livestock-farm-2.webp",
      "/assets/projects/livestock-farm-3.webp",
    ]),
    isFeatured: 1,
    displayOrder: 4,
  },
  {
    slug: "el-wadi-cold-storage",
    title: "Fruit & Vegetable Cold Storage Facility",
    category: "Industrial & Cold Storage",
    client: "El Wadi Import & Export Group",
    consultant: "Project Consultant",
    mainContractor: "El Massry Steel",
    location: "Egypt",
    scope: "Steel Structure & Metal Works",
    projectType: "Cold Storage & Food Logistics Facility",
    description:
      "Pre-engineered clear-span steel structure designed to support insulated thermal panels and high-load refrigeration equipment for export-grade agricultural cold logistics.",
    coverImage: "/assets/projects/cold-storage-1.webp",
    galleryJson: JSON.stringify([
      "/assets/projects/cold-storage-1.webp",
      "/assets/projects/cold-storage-2.webp",
    ]),
    isFeatured: 1,
    displayOrder: 5,
  },
  {
    slug: "sadat-city-chemical-factory",
    title: "Sadat City Chemical Factory",
    category: "Industrial & Cold Storage",
    client: "Industrial Investor",
    consultant: "Engineering Consultant",
    mainContractor: "El Massry Steel",
    location: "Sadat City, Egypt",
    scope: "Steel Structure, Cladding & Metal Works",
    projectType: "Industrial Facility",
    description:
      "Heavy-duty corrosion-protected industrial steel hangar featuring high-clearance tapered frames, cross-bracing systems, and corrugated architectural wall and roof sheeting.",
    coverImage: "/assets/projects/chemical-factory-1.webp",
    galleryJson: JSON.stringify([
      "/assets/projects/chemical-factory-1.webp",
      "/assets/projects/chemical-factory-2.webp",
      "/assets/projects/chemical-factory-3.webp",
    ]),
    isFeatured: 1,
    displayOrder: 6,
  },
  {
    slug: "gis-substations-fencing-sheds",
    title: "New Delta 220/66 KV GIS Substations (ND2, ND8, ND9, NDHPS7)",
    category: "Fencing Systems",
    client: "Elsewedy T&D / Madkour / XD EGEMAC",
    consultant: "EETC / Moharram Bakhoum / EPS",
    mainContractor: "ARCON GROUP CO.",
    location: "New Delta, Egypt",
    scope: "Galvanized Chain Link Security Fencing, Steel Truck & Car Sheds",
    projectType: "Power & Energy Infrastructure",
    description:
      "Supply and installation of hot-dip galvanized high-security chain link perimeter fences, transformer enclosure fences, steel truck sheds, and utility car sheds across multiple 220/66 KV GIS substations.",
    coverImage: "/assets/projects/substation-fence-2.webp",
    galleryJson: JSON.stringify([
      "/assets/projects/substation-fence-1.webp",
      "/assets/projects/substation-fence-2.webp",
      "/assets/projects/substation-fence-3.webp",
    ]),
    isFeatured: 1,
    displayOrder: 7,
  },
  {
    slug: "mostakbal-misr-water-treatment",
    title: "Mostakbal Misr Water Treatment Plant",
    category: "Infrastructure & Stations",
    client: "جهاز مستقبل مصر للتنمية المستدامة",
    consultant: "Project Consultant",
    mainContractor: "El Massry Steel",
    location: "Dabaa Road, Egypt",
    scope: "PEB Steel Structure & Roof Cladding",
    projectType: "Water Treatment & Infrastructure",
    description:
      "Moisture-resistant steel superstructure and insulated corrugated roofing engineered for continuous operation in water treatment and pumping stations.",
    coverImage: "/assets/projects/water-treatment-1.webp",
    galleryJson: JSON.stringify([
      "/assets/projects/water-treatment-1.webp",
      "/assets/projects/water-treatment-2.webp",
    ]),
    isFeatured: 1,
    displayOrder: 8,
  },
  {
    slug: "kemet-pvc-pipes-factory",
    title: "Kemet PVC Pipes Factory",
    category: "Industrial & Cold Storage",
    client: "Kemet for Plastic Industries",
    consultant: "MAP",
    mainContractor: "El Massry Steel",
    location: "Egypt",
    scope: "Turnkey Steel Structure & Industrial Cladding",
    projectType: "Industrial Facility",
    description:
      "Multi-hall industrial manufacturing facility engineered with heavy crane-ready steel portal frames, purlins, and dual-tone industrial cladding.",
    coverImage: "/assets/projects/kemet-factory-1.webp",
    galleryJson: JSON.stringify([
      "/assets/projects/kemet-factory-1.webp",
      "/assets/projects/kemet-factory-2.webp",
    ]),
    isFeatured: 0,
    displayOrder: 9,
  },
  {
    slug: "mostakbal-feed-storage-warehouse",
    title: "Feed Storage Warehouse – Livestock Farm",
    category: "Industrial & Cold Storage",
    client: "جهاز مستقبل مصر للتنمية المستدامة",
    consultant: "As Built",
    mainContractor: "El Massry Steel",
    location: "Dabaa Road, Egypt",
    scope: "Steel Structure & Warehouse Sheeting",
    projectType: "Industrial Facility",
    description:
      "High-volume feed storage hangar combining robust steel portal frames with masonry perimeter walls and weather-sealed steel roofing.",
    coverImage: "/assets/projects/feed-warehouse-1.webp",
    galleryJson: JSON.stringify([
      "/assets/projects/feed-warehouse-1.webp",
      "/assets/projects/feed-warehouse-2.webp",
    ]),
    isFeatured: 0,
    displayOrder: 10,
  },
  {
    slug: "cleopatra-village-restaurant",
    title: "Cleopatra Village Beachfront Restaurant",
    category: "Steel Structures",
    client: "Cleopatra Village",
    consultant: "Architectural Consultant",
    mainContractor: "El Massry Steel",
    location: "Sidi Heneish, North Coast, Egypt",
    scope: "Architectural Coastal Steel Pergola & Structural Frame",
    projectType: "Hospitality & Commercial",
    description:
      "Marine-grade anti-corrosion structural steel framing supporting a sculptural undulating timber-slat coastal pergola directly overlooking Sidi Heneish shoreline.",
    coverImage: "/assets/projects/cleopatra-restaurant-1.webp",
    galleryJson: JSON.stringify([
      "/assets/projects/cleopatra-restaurant-1.webp",
    ]),
    isFeatured: 0,
    displayOrder: 11,
  },
];

export const SEED_TRACK_RECORD = [
  { projectName: "Solare – Ras El Hekma Residential", scopeOfWork: "Sheet Metal Fence", client: "MISR ITALIA", consultant: "ECB", mainContractor: "El Massry Steel", category: "Fencing Systems", displayOrder: 1 },
  { projectName: "Solare – Ras El Hekma Residential", scopeOfWork: "Chain Link Fence", client: "MISR ITALIA", consultant: "ECB", mainContractor: "El Massry Steel", category: "Fencing Systems", displayOrder: 2 },
  { projectName: "Arabian Cement Factory", scopeOfWork: "Sheet Metal Fence", client: "Arabian Cement Co.", consultant: "Arabian Cement Co.", mainContractor: "مصر حلوان للإنشاءات", category: "Fencing Systems", displayOrder: 3 },
  { projectName: "ND9 66/22 KV GIS Substation", scopeOfWork: "Steel Truck Shed & Car Shed", client: "XD EGEMAC", consultant: "MOHARRAM BAKHOUM", mainContractor: "ARCON GROUP CO.", category: "Energy & Substations", displayOrder: 4 },
  { projectName: "New Delta – ND2 220 KV & ND8 KV GIS Substation", scopeOfWork: "Steel Truck Shed & Car Shed", client: "MADKOUR for Projects", consultant: "EETC", mainContractor: "ARCON GROUP CO.", category: "Energy & Substations", displayOrder: 5 },
  { projectName: "NDHPS7 220/66/11 KV GIS Substation", scopeOfWork: "Steel Truck Shed & Car Shed", client: "EL Sewedy T&D", consultant: "EPS", mainContractor: "ARCON GROUP CO.", category: "Energy & Substations", displayOrder: 6 },
  { projectName: "Lift Stations – Mostakbal Misr", scopeOfWork: "Steel Truck Shed, Car Shed & Winches", client: "مستقبل مصر للتنمية المستدامة", consultant: "منتور جروب", mainContractor: "SIAC CO.", category: "National Infrastructure", displayOrder: 7 },
  { projectName: "مزرعة الإنتاج الحيواني – القوات الجوية", scopeOfWork: "Steel Truck Shed & Car Shed", client: "مستقبل مصر للتنمية المستدامة", consultant: "As Built", mainContractor: "ZAIN for Contracting Co.", category: "Steel Structure", displayOrder: 8 },
  { projectName: "مزرعة الإنتاج الحيواني – القوات الجوية", scopeOfWork: "Steel Truck Shed & Car Shed", client: "مستقبل مصر للتنمية المستدامة", consultant: "As Built", mainContractor: "ARCON GROUP CO.", category: "Steel Structure", displayOrder: 9 },
  { projectName: "مزرعة الإنتاج الحيواني – القوات الجوية", scopeOfWork: "Steel Truck Shed & Car Shed", client: "مستقبل مصر للتنمية المستدامة", consultant: "As Built", mainContractor: "Al Arabia Contracting Co.", category: "Steel Structure", displayOrder: 10 },
  { projectName: "Kemet for Plastic Industries – Factory", scopeOfWork: "Steel Structure", client: "Kemet for Plastic Industries", consultant: "MAP", mainContractor: "El Massry Steel", category: "Industrial Factories", displayOrder: 11 },
  { projectName: "Al Takamol Food Industries – Factory", scopeOfWork: "Steel Structure", client: "Al Takamol Food Industries", consultant: "Al Takamol Food Industries", mainContractor: "El Massry Steel", category: "Industrial Factories", displayOrder: 12 },
  { projectName: "Al Khaleel Factory", scopeOfWork: "Steel Structure", client: "Al Khaleel Factory", consultant: "Al Khaleel Factory", mainContractor: "El Massry Steel", category: "Industrial Factories", displayOrder: 13 },
  { projectName: "Al Nokhba NUVAC Factory", scopeOfWork: "Steel Structure", client: "Al Nokhba NUVAC Factory", consultant: "Al Nokhba NUVAC Factory", mainContractor: "El Massry Steel", category: "Industrial Factories", displayOrder: 14 },
  { projectName: "قاعدة محمد نجيب العسكرية (Mohamed Naguib Base)", scopeOfWork: "Steel Structure", client: "الهيئة الهندسية", consultant: "الهيئة الهندسية", mainContractor: "El Massry Steel", category: "National Infrastructure", displayOrder: 15 },
  { projectName: "الكلية الحربية (Egyptian Military Academy)", scopeOfWork: "Steel Structure", client: "الكلية الحربية", consultant: "—", mainContractor: "Zedac Co.", category: "National Infrastructure", displayOrder: 16 },
  { projectName: "Mostakbal Misr (18 Gates)", scopeOfWork: "Steel Structure", client: "مستقبل مصر للتنمية المستدامة", consultant: "As Built", mainContractor: "El Massry Steel", category: "National Infrastructure", displayOrder: 17 },
  { projectName: "الأتوبيس الترددي السريع – محطة الجولف (BRT)", scopeOfWork: "Handrails & Metal Works", client: "وزارة النقل والمواصلات", consultant: "الرائد", mainContractor: "المقاولون العرب", category: "Transit & Ports", displayOrder: 18 },
  { projectName: "محطة المونوريل رقم 9 (Monorail Station 9)", scopeOfWork: "Handrails & Metal Works", client: "المقاولون العرب – فرع مدينة نصر", consultant: "HILL International", mainContractor: "باور بيلدر للأعمال الهندسية المتخصصة", category: "Transit & Ports", displayOrder: 19 },
  { projectName: "محطة المونوريل رقم 4 (Monorail Station 4)", scopeOfWork: "Handrails & Metal Works", client: "المقاولون العرب – فرع مدينة نصر", consultant: "HILL International", mainContractor: "باور بيلدر للأعمال الهندسية المتخصصة", category: "Transit & Ports", displayOrder: 20 },
  { projectName: "مجزر شبين الكوم النصف آلي المطور", scopeOfWork: "Steel Structure", client: "جهاز تعمير الساحل الشمالي", consultant: "MEET Consulting", mainContractor: "El Massry Steel", category: "Industrial Factories", displayOrder: 21 },
  { projectName: "المجزر الآلي بمدينة السنبلاوين", scopeOfWork: "Steel Structure", client: "جهاز تعمير الساحل الشمالي", consultant: "MEET Consulting", mainContractor: "El Massry Steel", category: "Industrial Factories", displayOrder: 22 },
  { projectName: "المجزر الآلي بمدينة دسوق", scopeOfWork: "Steel Structure", client: "جهاز تعمير الساحل الشمالي", consultant: "MEET Consulting", mainContractor: "El Massry Steel", category: "Industrial Factories", displayOrder: 23 },
  { projectName: "The ARK Development Stores", scopeOfWork: "Steel Structure", client: "The ARK Development", consultant: "أكتيف برينز", mainContractor: "The ARK Development", category: "Steel Structure", displayOrder: 24 },
  { projectName: "القطار السريع HSR (High-Speed Rail)", scopeOfWork: "تصنيع وتوريد وتركيب PT BAR والجلفنة على الساخن", client: "إيدكس الدولية للهندسة والمقاولات (EDECS)", consultant: "سيسترا (SYSTRA)", mainContractor: "باور بيلدر للأعمال الهندسية المتخصصة", category: "Transit & Ports", displayOrder: 25 },
  { projectName: "موانئ دبي العالمية (DP World)", scopeOfWork: "تصنيع وتركيب حواجز الحماية", client: "إيدكس الدولية للهندسة والمقاولات (EDECS)", consultant: "باسر", mainContractor: "باور بيلدر للأعمال الهندسية المتخصصة", category: "Transit & Ports", displayOrder: 26 },
  { projectName: "ميناء العين السخنة (Ain Sokhna Port)", scopeOfWork: "توريد SS316 Smooth Dowels Bar 32mm", client: "حسن علام للإنشاءات", consultant: "دار الهندسة", mainContractor: "باور بيلدر للأعمال الهندسية المتخصصة", category: "Transit & Ports", displayOrder: 27 },
  { projectName: "القطار الكهربائي الخفيف (LRT)", scopeOfWork: "تركيب البالتات الخاصة بقواعد ماكينات القطار الكهربائي", client: "جاما والرواد", consultant: "خطيب وعلمي", mainContractor: "باور بيلدر للأعمال الهندسية المتخصصة", category: "Transit & Ports", displayOrder: 28 },
  { projectName: "صوامع ميناء غرب بورسعيد (West Port Said Silos)", scopeOfWork: "تصنيع بالتات تثبيت والجلفنة على الساخن", client: "رواد الهندسة الحديثة", consultant: "أكوجيم", mainContractor: "باور بيلدر للأعمال الهندسية المتخصصة", category: "Transit & Ports", displayOrder: 29 },
];

export const SEED_CLIENTS = [
  { name: "Mostakbal Misr", role: "National Authority", logoUrl: "/assets/clients/mostakbal-misr.webp", displayOrder: 1 },
  { name: "Arab Contractors", role: "Main Contractor", logoUrl: "/assets/clients/arab-contractors.webp", displayOrder: 2 },
  { name: "Elsewedy Electric", role: "Energy & Industrial", logoUrl: "/assets/clients/elsewedy-electric.webp", displayOrder: 3 },
  { name: "Misr Italia Properties", role: "Real Estate Developer", logoUrl: "/assets/clients/misr-italia.webp", displayOrder: 4 },
  { name: "SIAC Construction", role: "Main Contractor", logoUrl: "/assets/clients/siac-construction.webp", displayOrder: 5 },
  { name: "EDECS", role: "Marine & Infrastructure", logoUrl: "/assets/clients/edecs.webp", displayOrder: 6 },
  { name: "Madkour Group", role: "Energy & Utilities", logoUrl: "/assets/clients/madkour.webp", displayOrder: 7 },
  { name: "XD EGEMAC", role: "Power Substations", logoUrl: "/assets/clients/xd-egemac.webp", displayOrder: 8 },
  { name: "ARCON Group", role: "Main Contractor", logoUrl: "/assets/clients/arcon-group.webp", displayOrder: 9 },
  { name: "Power Builders", role: "Specialized Engineering", logoUrl: "/assets/clients/power-builders.webp", displayOrder: 10 },
  { name: "ECB Engineering", role: "Engineering Consultant", logoUrl: "/assets/clients/ecb.webp", displayOrder: 11 },
  { name: "ACE Moharram Bakhoum", role: "Consulting Engineers", logoUrl: "/assets/clients/ace-moharram-bakhoum.webp", displayOrder: 12 },
  { name: "New AsBuilt", role: "Engineering Consultant", logoUrl: "/assets/clients/new-asbuilt.webp", displayOrder: 13 },
  { name: "Egyptian Electricity Holding Co.", role: "Ministry of Electricity", logoUrl: "/assets/clients/eehc.webp", displayOrder: 14 },
  { name: "Central Agency for Reconstruction", role: "Government Authority", logoUrl: "/assets/clients/central-agency-reconstruction.webp", displayOrder: 15 },
];

export const SEED_CAPABILITIES = [
  // 10 Production Capabilities (Profile Page 6)
  { kind: "capability", title: "Raw Material Storage", subtitle: "Stage 01", description: "Organized segregated storage bays for certified coils, plates, and hot-rolled profiles with mill test traceability.", meta: "Traceable Steel", displayOrder: 1 },
  { kind: "capability", title: "Material Processing", subtitle: "Stage 02", description: "CNC plasma cutting, shearing, punching, and precision plate drilling straight from Tekla/CAD shop drawings.", meta: "CNC Precision", displayOrder: 2 },
  { kind: "capability", title: "Fabrication & Assembly", subtitle: "Stage 03", description: "Built-up section assembly lines and heavy structural jigging for tight dimensional tolerances.", meta: "PEB & HRSS", displayOrder: 3 },
  { kind: "capability", title: "Welding Operations", subtitle: "Stage 04", description: "Automated welding systems and AWS D1.1 qualified MIG/TIG/ARC welders inspected under strict ITPs.", meta: "AWS D1.1", displayOrder: 4 },
  { kind: "capability", title: "Surface Preparation", subtitle: "Stage 05", description: "Industrial sand blasting and shot blasting chambers achieving SA 2.5 surface cleanliness.", meta: "SA 2.5 Standard", displayOrder: 5 },
  { kind: "capability", title: "Sand Blasting & Painting", subtitle: "Stage 06", description: "Controlled spray painting booths applying Jotun epoxy mastic and polyurethane systems to ISO standards.", meta: "ISO Coating", displayOrder: 6 },
  { kind: "capability", title: "Z & C Profile Manufacturing", subtitle: "Stage 07", description: "Dedicated cold-formed roll-forming lines producing structural Z, C, and Omega secondary members.", meta: "Cold-Formed", displayOrder: 7 },
  { kind: "capability", title: "Corrugated Sheets & Flashing", subtitle: "Stage 08", description: "Hydraulic press brake bending and cladding fabrication for weather-tight industrial envelopes.", meta: "IBC Compliant", displayOrder: 8 },
  { kind: "capability", title: "Storage Tanks & Piping Fabrication", subtitle: "Stage 09", description: "Fabrication of steel storage tanks and industrial piping supports per API 650 & API 620 standards.", meta: "API 650/620", displayOrder: 9 },
  { kind: "capability", title: "Packing & Dispatch", subtitle: "Stage 10", description: "Protective bundling, marking, and dedicated fleet logistics ensuring damage-free on-time site delivery.", meta: "Nationwide Fleet", displayOrder: 10 },

  // 8 Machines & Equipment (Profile Page 7 + Qualifications Equipment List Pages 99-101)
  { kind: "machine", title: "CNC Plasma Cutting Machines", subtitle: "High-precision plate cutting", description: "Computer-controlled thermal cutting for complex gusset plates, base plates, and built-up web profiles.", meta: "CNC Automated", displayOrder: 1 },
  { kind: "machine", title: "CNC & Magnetic Drilling Machines", subtitle: "Assembly hole precision", description: "High-accuracy CNC, bench, and magnetic drilling systems for bolted structural connections.", meta: "3+ Units · Excellent", displayOrder: 2 },
  { kind: "machine", title: "Built-Up Section Assembly Lines", subtitle: "PEB & heavy girder lines", description: "Dedicated H-beam and tapered portal-frame assembly lines supporting up to 1,000 MT/month output.", meta: "1,000 MT/mo Line", displayOrder: 3 },
  { kind: "machine", title: "Automatic & MIG/TIG/ARC Welding", subtitle: "10+ Industrial Welding Units", description: "Automated welding systems alongside 10 industrial MIG, TIG, and ARC welding machines operated by AWS D1.1 welders.", meta: "10 Units · AWS D1.1", displayOrder: 4 },
  { kind: "machine", title: "Hydraulic Press Brake (3m)", subtitle: "Precision sheet bending", description: "Heavy hydraulic press brake for metal flashing, chequer trench covers, and custom folded profiles up to 3m length.", meta: "Up to 3m Length", displayOrder: 5 },
  { kind: "machine", title: "Band Saw, Punching & Shearing", subtitle: "Profile & bar processing", description: "Industrial band saw cutting machines, hydraulic punching, and plate shearing equipment for clean edge prep.", meta: "High Throughput", displayOrder: 6 },
  { kind: "machine", title: "Plate Processing Equipment", subtitle: "Heavy plate fabrication", description: "Dedicated rolling, bevelling, and edge preparation machinery with 15 portable grinders & dual air compressors.", meta: "Full Workshop", displayOrder: 7 },
  { kind: "machine", title: "Sand Blasting & Coating Booth", subtitle: "Surface prep & ISO painting", description: "In-house sand blasting unit and dedicated industrial spray painting booth for Jotun epoxy & polyurethane systems.", meta: "ISO Finishing", displayOrder: 8 },

  // 4 Real Appreciation Certificates from Qualifications PDF (Pages 150-156)
  { kind: "certificate", title: "Misr Italia Properties", subtitle: "Solare Ras El Hekma – Wire Mesh Fence", description: "Official Letter of Appreciation recognizing El Massry Steel's commitment, professionalism, technical compliance, and execution quality in supplying and installing wire mesh fencing at Solare Ras El Hekma.", meta: "May 2026", displayOrder: 1 },
  { kind: "certificate", title: "Power Builders for Construction", subtitle: "Monorail Station No. 9 – Handrails Supply & Installation", description: "Certificate of Appreciation signed by CEO Maged Mohamed recognizing outstanding contribution, safety, quality, and timely execution of handrail works at Monorail Station No. 9.", meta: "Dec 2025", displayOrder: 2 },
  { kind: "certificate", title: "Power Builders Specialized Engineering", subtitle: "Monorail Station No. 4 – Metal Walkways", description: "Official Certificate of Appreciation attesting that El Massry Steel completed supply and installation of metal walkways per approved technical specs, quality, safety, and project schedule.", meta: "Monorail Station 4", displayOrder: 3 },
  { kind: "certificate", title: "Kattameya Mall & ND7 220/66 KV Substation", subtitle: "Job Completion & Appreciation Certificates", description: "Certified completion of architectural metal works for Kattameya Mall and outstanding execution on Contract 115NK for ND7 220/66 KV GIS Substation.", meta: "2021 – 2023", displayOrder: 4 },
];
