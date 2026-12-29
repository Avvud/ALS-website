export const contact = {
  phoneLabel: "+65 9893 9071",
  tel: "tel:+6598939071",
  whatsapp: "https://wa.me/6598939071",
  email: "sales@alsengineering.com",
  address: ["7 Mandai Link, #04-24", "Mandai Connection", "Singapore 728653"],
  map: "https://www.google.com/maps/search/?api=1&query=Mandai+Connection+7+Mandai+Link+Singapore+728653",
};

export const approvals = [
  "BCA CR13 Waterproofing Installation",
  "BCA CR01 Minor Construction Works",
  "MOM Approved Scaffolding Contractor",
];

export type Photo = { src: string; alt: string; pos?: string };
export type Item = { title: string; text: string; photo?: Photo };
export type Step = { title: string; text: string };
export type Service = {
  slug: string;
  name: string;
  title: string;
  description: string;
  summary: string;
  intro: string;
  hero: Photo;
  panel: Photo;
  itemsTitle: string;
  items: Item[];
  processTitle: string;
  process: Step[];
};

const p = (name: string, alt: string, pos?: string): Photo => ({ src: `/images/${name}.jpg`, alt, pos });

export const services: Service[] = [
  {
    slug: "waterproofing",
    name: "Waterproofing",
    title: "Waterproofing services",
    description:
      "Waterproofing installation, leak investigation and repair for roofs, façades, wet areas and concrete structures in Singapore. BCA CR13 registered.",
    summary:
      "New waterproofing installations and remedial works that stop water ingress, rectify leaks and protect building structures from moisture.",
    intro:
      "Our solutions prevent water ingress, rectify existing leakage and protect building structures against moisture-related deterioration. We undertake both new installations and remedial works, using application methods and materials suited to each building’s condition.",
    hero: p("flat-roof", "Green waterproofed flat roof with solar panel mounting rails, seen from above", "50% 60%"),
    panel: p("flat-roof-membrane", "Finished waterproofed flat roof with the city behind it"),
    itemsTitle: "Where is the water getting in?",
    items: [
      {
        title: "Roof",
        text: "Torch-on membrane, liquid-applied waterproofing, ridge, hip and valley gutter treatment, flashing repairs and sealing around roof penetrations and solar panel mounts. We find and rectify defective joints, cracks and deteriorated sealants.",
        photo: p("flat-roof-membrane", "Finished waterproofed flat roof with the city behind it"),
      },
      {
        title: "External wall and façade",
        text: "Crack treatment, joint resealing, replacement of deteriorated sealants and waterproof coatings for external walls, façades, concrete columns and aluminium composite panel cladding.",
        photo: p("facade-joints", "Façade panel joints being masked and resealed"),
      },
      {
        title: "Toilet, balcony and wet area",
        text: "Waterproofing for toilets, bathrooms, balconies and other wet areas, including wall-to-floor junctions, pipe penetrations and drainage outlets. Water-tightness testing is carried out where applicable before finishing works.",
        photo: p("wet-area-membrane", "Wet area walls and floor coated in blue-green waterproofing membrane"),
      },
      {
        title: "Concrete slab",
        text: "PU injection grouting for leaking cracks and joints in reinforced concrete slabs.",
        photo: p("pu-grouting-crack", "Crack along the underside of a concrete slab"),
      },
      {
        title: "Planter, podium or water feature",
        text: "Substrate preparation, membranes and treatment of construction joints, pipe penetrations and drainage outlets for planter boxes, podium decks, swimming pools and water-retaining structures.",
        photo: p("water-feature", "Curved water feature basin during waterproofing works"),
      },
      {
        title: "Glass roof or skylight",
        text: "Replacement of deteriorated sealants, treatment of glazing and framing joints, and sealing of roof connections, flashings, gutters and expansion joints.",
        photo: p("glass-roof-panels", "Glass roof panels viewed from above"),
      },
    ],
    processTitle: "Why building owners choose ALS",
    process: [
      { title: "Registered for the work", text: "BCA CR13 Waterproofing Installation contractor." },
      { title: "New and remedial", text: "Experience in new waterproofing installations and remedial leakage repairs." },
      { title: "Matched to the site", text: "Suitable materials and application methods for different site conditions." },
      { title: "We bring the access", text: "Scaffolding and access solutions for elevated waterproofing works." },
    ],
  },
  {
    slug: "scaffolding",
    name: "Scaffolding",
    title: "MOM approved scaffolding contractor",
    description:
      "MOM Approved Scaffolding Contractor in Singapore for scaffolding erection, modification, maintenance and dismantling on residential, commercial and industrial projects.",
    summary:
      "Erection, modification, maintenance and dismantling by trained personnel, with emphasis on workplace safety and structural stability.",
    intro:
      "ALS Engineering is a Ministry of Manpower (MOM) Approved Scaffolding Contractor. Our trained personnel provide safe, practical access for construction, building maintenance, waterproofing, roofing, façade painting and repair works, in line with applicable Workplace Safety and Health requirements.",
    hero: p("scaffold-canopy", "Scaffolding around a commercial building with yellow protective sheeting"),
    panel: p("scaffold-tower", "Scaffold platforms rising against the sky", "50% 40%"),
    itemsTitle: "What do you need to reach?",
    items: [
      {
        title: "Façade and external walls",
        text: "Safe access for external wall painting, waterproofing, concrete repairs, window maintenance and restoration. Arrangements are planned around building height, site access and ground conditions.",
        photo: p("scaffold-facade", "Scaffolding covering a full external wall", "50% 30%"),
      },
      {
        title: "Construction and renovation",
        text: "Independent scaffolding, working platforms and access arrangements for masonry, plastering, painting, structural repairs and ceiling works.",
        photo: p("scaffold-canopy", "Scaffolding supporting works above a commercial frontage"),
      },
      {
        title: "Roof access",
        text: "Access for roofing installation, tile replacement, waterproofing, gutter maintenance and roof structure repairs, with platforms and edge protection suited to the site.",
        photo: p("scaffold-tower", "Scaffold platforms rising to roof level"),
      },
      {
        title: "Industrial and maintenance",
        text: "Scaffolding for factories, warehouses, plant buildings and commercial maintenance, planned around working space, operational constraints and site safety.",
        photo: p("scaffold-work-bay", "Scaffolding around a covered work bay"),
      },
      {
        title: "Modification and inspection",
        text: "Adjustment of scaffold configurations, replacement of defective components and platform maintenance. Inspections are undertaken by qualified personnel before use and at required intervals.",
        photo: p("scaffold-platforms", "Workers on scaffold platforms"),
      },
      {
        title: "Temporary and specialised access",
        text: "Scaffold towers, elevated platforms and customised configurations for restricted or challenging areas, subject to planning, risk assessment and engineering design where required.",
        photo: p("scaffold-access-tower", "Scaffold tower beside a commercial building"),
      },
    ],
    processTitle: "How a scaffold goes up, and comes down",
    process: [
      { title: "Site assessment", text: "Working height, access, ground support, hazards and intended loading." },
      { title: "Risk and safety preparation", text: "Work procedures, risk control measures and access arrangements are set first." },
      { title: "Erection", text: "Trained personnel erect with proper bracing, anchorage, platforms and edge protection." },
      { title: "Modification and maintenance", text: "Carried out by authorised personnel, then inspected before continued use." },
      { title: "Dismantling and clearance", text: "Systematically dismantled, and the work area cleared." },
    ],
  },
  {
    slug: "roofing-works",
    name: "Roofing",
    title: "Roofing works",
    description:
      "Roof installation, replacement, repair and maintenance in Singapore: clay tile, metal, ACP and glass roofing, flashings, gutters and structural steel.",
    summary:
      "Clay tile, metal, ACP and glass roofing: installation, replacement, repair and the steel frames that support them.",
    intro:
      "We install, replace, repair, refurbish and maintain roofs that protect buildings against weather exposure, water ingress and structural deterioration, with suitable materials and proper installation methods for long-term performance.",
    hero: p("glass-roof-frame", "Glass roof on a dark steel frame, seen from below against the sky"),
    panel: p("glass-roof-below", "Looking up through a steel-framed glass roof"),
    itemsTitle: "What kind of roof is it?",
    items: [
      {
        title: "Clay tile",
        text: "Replacement of broken or displaced tiles, realignment, ridge and hip repair, mortar joint restoration and rectification of defective valleys and junctions.",
        photo: p("clay-roof", "Foil underlay and battens laid during a clay tile roof replacement"),
      },
      {
        title: "Metal",
        text: "Standing seam, corrugated, concealed-fixing and exposed-fastener systems. We replace corroded sheets, repair fixings and overlaps, and install new panels.",
        photo: p("metal-roof", "New metal roof sheets with the skyline beyond"),
      },
      {
        title: "ACP, canopy and cladding",
        text: "Aluminium composite panel roofing, entrance canopies and architectural cladding, including panel replacement, joint repairs, supporting frames and flashing.",
        photo: p("acp-roof", "Grey aluminium composite panel roof"),
      },
      {
        title: "Glass and skylight",
        text: "Glass roofing, skylights and canopies: panel replacement, glazing repairs, new weather seals and frame maintenance, including leaks at glass joints and perimeter flashings.",
        photo: p("glass-roof-below", "Steel-framed glass roof from below"),
      },
      {
        title: "Flashing, gutter and fascia",
        text: "Installation, repair and replacement of roof flashings, valley and rainwater gutters, fascia boards, eaves and soffit panels, with improved rainwater drainage.",
        photo: p("entrance-canopy", "Fascia and edge detail on an entrance canopy"),
      },
      {
        title: "Structural steel frames",
        text: "Fabrication, installation and repair of steel sections, beams, purlins and brackets for metal, ACP, glass and canopy roofs, with protective coatings.",
        photo: p("steel-frame-roof", "Dark steel supporting framework for a new roof"),
      },
    ],
    processTitle: "From first inspection to handover",
    process: [
      { title: "Site inspection", text: "Existing roof condition, defects, access and safety requirements." },
      { title: "Planning and materials", text: "Materials, methods and repairs chosen for the site and project." },
      { title: "Installation and rectification", text: "Installation, replacement, structural support and repair works." },
      { title: "Quality inspection", text: "Connections, joints, flashings, drainage and finishing details." },
      { title: "Completion and handover", text: "Final checks and roof maintenance recommendations." },
    ],
  },
  {
    slug: "reno-work",
    name: "Renovation",
    title: "Renovation and refurbishment",
    description:
      "Renovation and refurbishment in Singapore under BCA CR01: hacking, tiling, masonry, plumbing, partitions, ceilings, painting and building repairs.",
    summary:
      "Toilet renovation, tiling, interior refurbishment, external upgrading, painting and general building repairs.",
    intro:
      "Under BCA Workhead CR01 Minor Construction Works, we plan and carry out renovation from site preparation and demolition to waterproofing, installation, finishing and final handover.",
    hero: p("ceiling-installation", "Worker in a yellow helmet fixing a ceiling board", "50% 70%"),
    panel: p("toilet-cubicles", "Completed toilet renovation with glass cubicle doors"),
    itemsTitle: "What needs doing?",
    items: [
      {
        title: "Hacking and site preparation",
        text: "Controlled hacking, non-structural demolition and dismantling, with protection of surrounding areas, debris removal and preparation of surfaces.",
        photo: p("stripped-wall", "Wall stripped back before new finishes"),
      },
      {
        title: "Masonry, plumbing and waterproofing",
        text: "Blockwork, concrete patching, rendering, floor screeding and levelling, plumbing pipe modifications and wet area waterproofing with testing where applicable.",
        photo: p("courtyard-works", "Courtyard with new wall finish and prepared floor"),
      },
      {
        title: "Tiling and surface finishes",
        text: "Ceramic, porcelain, homogeneous and natural stone tiles for toilets, kitchens, corridors and lobbies, plus grouting, levelling, skirting and repair of hollow tiles.",
        photo: p("toilet-floor", "Newly tiled toilet floor"),
      },
      {
        title: "Interiors, partitions and ceilings",
        text: "Non-structural partitions, ceilings, doors, cabinets, countertops and sanitary fixtures, coordinated with concealed building services.",
        photo: p("ceiling-installation", "Ceiling board installation in progress", "50% 70%"),
      },
      {
        title: "Common areas and external building",
        text: "Repair of external walls and columns, walkway, staircase and corridor works, entrance upgrading, cladding replacement and common toilets.",
        photo: p("facade-repair", "External wall and columns under repair"),
      },
      {
        title: "Painting and finishing",
        text: "Surface preparation, crack filling, primers, sealers and finishing coats inside and out, then sealant, touch-up and cleaning before handover.",
        photo: p("wall-painting", "Worker rolling paint onto a large external wall"),
      },
    ],
    processTitle: "How a renovation runs",
    process: [
      { title: "Inspection and planning", text: "Existing conditions, scope, material selection and scheduling." },
      { title: "Protection and hacking", text: "Protection of surrounding areas, dismantling and debris removal." },
      { title: "Masonry and services", text: "Concrete repairs, blockwork, plumbing, rendering and preparation." },
      { title: "Waterproofing and testing", text: "Membrane installation and applicable water-tightness testing." },
      { title: "Tiling, interiors and painting", text: "Tiles, partitions, ceilings, doors, fittings and coatings." },
      { title: "Inspection and handover", text: "Quality inspection, defect rectification, cleaning and handover." },
    ],
  },
];

export type Project = Photo & { service: string; w: number; h: number };
const g = (name: string, alt: string, service: string, w: number, h: number): Project => ({
  src: `/images/${name}.jpg`, alt, service, w, h,
});

export const projects: Project[] = [
  g("scaffold-facade", "Façade scaffolding", "scaffolding", 651, 1448),
  g("roof-steelwork", "Roof steelwork", "roofing-works", 1284, 1706),
  g("facade-joints", "Façade joint resealing", "waterproofing", 1600, 1113),
  g("toilet-cubicles", "Toilet renovation", "reno-work", 942, 1600),
  g("glass-roof-above", "Glass roof installation", "roofing-works", 2048, 1536),
  g("entrance-canopy", "Entrance canopy", "roofing-works", 1600, 1200),
  g("wall-painting", "External wall painting", "reno-work", 1280, 963),
  g("scaffold-canopy", "Scaffolding to a commercial building", "scaffolding", 1600, 720),
  g("flat-roof-membrane", "Flat roof waterproofing", "waterproofing", 1600, 1200),
  g("steel-pergola", "Steel canopy framework", "roofing-works", 1600, 736),
  g("swimming-pool", "Swimming pool", "waterproofing", 1204, 1600),
  g("washroom", "Washroom refurbishment", "reno-work", 1200, 1482),
  g("metal-roof", "Metal roofing", "roofing-works", 1200, 1600),
  g("scaffold-tower", "Scaffolding to roof level", "scaffolding", 1200, 1600),
];
