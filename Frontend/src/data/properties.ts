import type { Property } from "../types"

export const propertyPhoto =
  "https://images.unsplash.com/photo-1613490493576-7fde63acd811?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&q=85&w=1200"

export const secondaryPhoto =
  "https://images.unsplash.com/photo-1670589953882-b94c9cb380f5?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&q=85&w=900"

export const availableProperties: Property[] = [
  {
    id: 1,
    title: "Luxury Alagbaka Villa",
    location: "Alagbaka GRA, Akure",
    price: "₦85,000,000",
    yield: "14.2%",
    type: "Villa",
    beds: 4,
    baths: 4,
    area: "2,800 sq ft",
    image: propertyPhoto,
    tag: "Featured",
    landmark: "3 mins from Government House & State High Court",
    yearBuilt: 2024,
    parking: 3,
    titleDocument: "Governor's Consent & Certificate of Occupancy",
    description:
      "A masterclass in contemporary tropical architecture situated in the prestigious Alagbaka GRA zone of Akure. Boasting soaring double-volume ceilings, expansive panoramic glass facades, private landscaped pool terrace, fully automated gate, and complete 24/7 uninterrupted solar inverter backup. Ideal for families and discerning investors seeking prime capital appreciation.",
    amenities: [
      "Private Swimming Pool",
      "24/7 Solar & Inverter Power",
      "Estate Gated Security & CCTV",
      "Treated High-Pressure Water",
      "Fitted Designer Kitchen with Island",
      "3-Car Covered Parking",
      "High-speed Fiber Internet Ready",
      "Walk-in Closets & Luxury Bathrooms",
    ],
    gallery: [
      propertyPhoto,
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&q=85&w=1000",
      "https://images.unsplash.com/photo-1616594039964-ae9021a400a0?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&q=85&w=1000",
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&q=85&w=1000",
    ],
    agent: {
      id: 1,
      agentIdNumber: "AKR-101",
      name: "Engr. Damilola Alabi",
      role: "Senior Real Estate Consultant — Akure Metro",
      avatar:
        "https://images.unsplash.com/photo-1534528741775-53994a69daeb?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&q=80&w=200",
    },
  },
  {
    id: 2,
    title: "Ijapo Royal Court",
    location: "Ijapo Estate, Akure",
    price: "₦65,000,000",
    yield: "12.8%",
    type: "Villa",
    beds: 3,
    baths: 3,
    area: "2,450 sq ft",
    image: secondaryPhoto,
    tag: "High yield",
    landmark: "Direct access to Ijapo Club & Akure Recreational Park",
    yearBuilt: 2023,
    parking: 2,
    titleDocument: "Registered Conveyance & Approved Building Plan",
    description:
      "Tucked within the serene, tree-lined avenues of Ijapo Estate, this residence blends luxury living with peaceful residential charm. Features all en-suite bedrooms, open-concept living and dining spaces, private sun terrace, landscaped perimeter garden, and a dedicated facility management team.",
    amenities: [
      "Landscaped Private Garden",
      "24/7 Security Patrol",
      "Dedicated Borehole with Filtration",
      "Pre-installed Inverter Wiring",
      "Modern Open-plan Kitchen",
      "En-suite Bathrooms with Glass Enclosures",
      "Paved Compound & Security Gate",
      "Close to Top Schools & Markets",
    ],
    gallery: [
      secondaryPhoto,
      "https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&q=85&w=1000",
      "https://images.unsplash.com/photo-1616594039964-ae9021a400a0?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&q=85&w=1000",
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&q=85&w=1000",
    ],
    agent: {
      id: 2,
      agentIdNumber: "AKR-202",
      name: "Mrs. Folashade Adeyemi",
      role: "Residential Portfolio Lead — Ijapo & GRA",
      avatar:
        "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&q=80&w=200",
    },
  },
  {
    id: 3,
    title: "Modern Family Duplex",
    location: "Oda Road, Akure",
    price: "₦48,000,000",
    yield: "9.8%",
    type: "House",
    beds: 4,
    baths: 4,
    area: "3,100 sq ft",
    image:
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&q=85&w=1000",
    tag: "New",
    landmark: "5 mins from Federal Secretariat & Oda Town Center",
    yearBuilt: 2024,
    parking: 3,
    titleDocument: "Deed of Assignment & Survey Plan",
    description:
      "Spacious and sun-drenched 4-bedroom detached duplex on prime Oda Road corridor. Designed with large multi-generational living in mind, featuring family lounge on the upper floor, expansive master suite with personal balcony, chef kitchen, and generous outdoor parking for up to 4 vehicles.",
    amenities: [
      "Family Lounge & Balcony",
      "24/7 Armed Neighborhood Security",
      "Industrial Borehole System",
      "Electric Perimeter Fencing",
      "Modern LED Ambient Lighting",
      "Custom Fitted Wardrobes",
      "Guest Bedroom & Visitor Toilet",
      "Wide Access Road to Express",
    ],
    gallery: [
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&q=85&w=1000",
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&q=85&w=1000",
      "https://images.unsplash.com/photo-1616594039964-ae9021a400a0?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&q=85&w=1000",
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&q=85&w=1000",
    ],
    agent: {
      id: 3,
      agentIdNumber: "AKR-303",
      name: "Tunde Ojo",
      role: "Client Relations Manager — Oda & Suburbs",
      avatar:
        "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&q=80&w=200",
    },
  },
  {
    id: 4,
    title: "Executive Central Penthouse",
    location: "Akure Central, Ondo",
    price: "₦42,000,000",
    yield: "11.5%",
    type: "Apartment",
    beds: 3,
    baths: 2,
    area: "2,100 sq ft",
    image:
      "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&q=85&w=1000",
    tag: "Prime Central",
    landmark: "Walking distance to Akure Main Mall & Oba Adesida Road",
    yearBuilt: 2023,
    parking: 2,
    titleDocument: "Global C of O with Deed of Sublease",
    description:
      "Elevated metropolitan lifestyle at its finest. This top-floor penthouse offers unhindered skyline vistas across Akure central city, private elevator access, double-glazed soundproof glass windows, and streamlined modern finishings. Perfect for business executives, visiting professionals, or high-income short-let tenancy.",
    amenities: [
      "Panoramic Skyline City View",
      "High-speed Elevator Access",
      "Central Generator Backup",
      "Keycard Smart Door Lock",
      "Modern Fitted Kitchenette",
      "Rooftop Relaxation Deck",
      "24/7 Security Concierge",
      "Dedicated Basement Parking",
    ],
    gallery: [
      "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&q=85&w=1000",
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&q=85&w=1000",
      "https://images.unsplash.com/photo-1616594039964-ae9021a400a0?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&q=85&w=1000",
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&q=85&w=1000",
    ],
    agent: {
      id: 1,
      agentIdNumber: "AKR-101",
      name: "Engr. Damilola Alabi",
      role: "Senior Real Estate Consultant — Akure Metro",
      avatar:
        "https://images.unsplash.com/photo-1534528741775-53994a69daeb?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&q=80&w=200",
    },
  },
  {
    id: 5,
    title: "Cozy Garden Bungalow",
    location: "Ijoka, Akure",
    price: "₦32,000,000",
    yield: "10.4%",
    type: "Bungalow",
    beds: 3,
    baths: 2,
    area: "1,950 sq ft",
    image:
      "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&q=85&w=1000",
    tag: "High yield",
    landmark: "Direct route to Ijoka Junction & FUTA South Gate",
    yearBuilt: 2023,
    parking: 2,
    titleDocument: "Deed of Gift & Registered Survey",
    description:
      "Charming, low-maintenance single-level detached bungalow with flourishing fruit garden and verdant green surroundings. Offers quiet countryside tranquility while remaining just 10 minutes from central Akure. Features spacious bedrooms, kitchen store, and solar power setup ready.",
    amenities: [
      "Private Fruit & Flower Garden",
      "Clean Borehole Water Supply",
      "Low Annual Maintenance Costs",
      "Perimeter Security Wall & Gate",
      "Spacious Car Porch",
      "Large Storage Pantry",
      "Cross-ventilation Windows",
      "Quiet Residential Neighborhood",
    ],
    gallery: [
      "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&q=85&w=1000",
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&q=85&w=1000",
      "https://images.unsplash.com/photo-1616594039964-ae9021a400a0?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&q=85&w=1000",
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&q=85&w=1000",
    ],
    agent: {
      id: 3,
      agentIdNumber: "AKR-303",
      name: "Tunde Ojo",
      role: "Client Relations Manager — Oda & Suburbs",
      avatar:
        "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&q=80&w=200",
    },
  },
  {
    id: 6,
    title: "4 Bedroom Duplex",
    location: "Ilesha garage, Akure",
    price: "₦45,000,000",
    yield: "8.9%",
    type: "Villa",
    beds: 4,
    baths: 4,
    area: "2,720 sq ft",
    image:
      "https://images.unsplash.com/photo-1691425700585-c108acad6467?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&q=85&w=1000",
    tag: "New",
    landmark: "Quick access to Akure-Ilesha Expressway & Trade Fair",
    yearBuilt: 2024,
    parking: 3,
    titleDocument: "C of O & Approved Structural Plan",
    description:
      "Contemporary luxury duplex with striking geometric curb appeal. Boasts premium imported ceramic floor tiling, recessed atmospheric lighting, master bedroom with private balcony, and extensive paved outdoor compound designed for family gatherings.",
    amenities: [
      "Modern Architectural Facade",
      "24/7 Security Gatehouse",
      "High-output Solar Inverter Ready",
      "Treated Borehole System",
      "Paved Compound for 4 Cars",
      "All Bedrooms En-suite",
      "Modern Pop Ceilings & Lighting",
      "Near Transport Corridors",
    ],
    gallery: [
      "https://images.unsplash.com/photo-1691425700585-c108acad6467?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&q=85&w=1000",
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&q=85&w=1000",
      "https://images.unsplash.com/photo-1616594039964-ae9021a400a0?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&q=85&w=1000",
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&q=85&w=1000",
    ],
    agent: {
      id: 2,
      agentIdNumber: "AKR-202",
      name: "Mrs. Folashade Adeyemi",
      role: "Residential Portfolio Lead — Ijapo & GRA",
      avatar:
        "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&q=80&w=200",
    },
  },
]

// 5 Map-specific property pins mapped 1:1 to the 5 address tags on the Akure live map
export const mapProperties: Property[] = [
  {
    ...availableProperties[3], // Akure Central
    location: "Akure Central",
  },
  {
    ...availableProperties[0], // Alagbaka GRA
    location: "Alagbaka GRA",
  },
  {
    ...availableProperties[2], // Oda Road
    location: "Oda Road",
  },
  {
    ...availableProperties[1], // Ijapo Estate
    location: "Ijapo Estate",
  },
  {
    ...availableProperties[4], // Ijoka
    location: "Ijoka",
  },
]

export const markerPhotos: string[] = mapProperties.map((p) => p.image)
