export interface Product {
  id: string;
  name: string;
  category: string;
  model: string;
  image: string;
  images: string[];
  description: string;
  specifications: Array<{ label: string; value: string }>;
  features: string[];
  applications: string[];
  isHot: boolean;
  price?: string;
  minOrder?: string;
  keyAttributes?: Array<{ label: string; value: string }>;
  packagingAndDelivery?: {
    packagingDetails?: string;
    port?: string;
    leadTime?: string;
  };
  leadTimeSteps?: Array<{ step: number; title: string; description: string }>;
  productImages?: string[];
  packingImages?: string[];
  exhibitionImages?: string[];
  exhibitionDescription?: string;
  certificates?: Array<{ name: string; image: string }>;
  faqs?: Array<{ question: string; answer: string }>;
}

export const products: Product[] = [
  {
    id: "co2-storage-tank-5m3",
    name: "Cryogenic Liquid CO₂ Storage Tank 5m³-100m³",
    category: "Storage Tanks",
    model: "5m³-100m³",
    image: "/images/products/tanks/1_1.jpg",
    images: [
      "/images/products/tanks/1_1.jpg",
      "/images/products/tanks/2_1.jpg",
      "/images/products/tanks/3_1.jpg",
      "/images/products/tanks/4_1.jpg"
    ],
    description: "Professional cryogenic liquid CO₂ storage tank designed for industrial applications. Features high vacuum multi-layer insulation, low daily evaporation rate, and full compliance with international standards including ASME and GB.",
    specifications: [
      { label: "Capacity", value: "5m³ - 100m³" },
      { label: "Design Pressure", value: "0.8 MPa / 1.6 MPa" },
      { label: "Working Pressure", value: "0.6 MPa / 1.4 MPa" },
      { label: "Design Temperature", value: "-196°C" },
      { label: "Insulation", value: "Vacuum Powder" },
      { label: "Standard", value: "ASME / GB" },
      { label: "Material", value: "Stainless Steel 304/316L" },
      { label: "Daily Evaporation Rate", value: "≤0.5%" }
    ],
    features: [
      "High vacuum multi-layer insulation for superior thermal performance",
      "Low daily evaporation rate reduces operational costs",
      "Full compliance with ASME and GB international standards",
      "Robust construction with stainless steel 304/316L",
      "Easy installation and maintenance",
      "Suitable for LO2, LN2, LAr, LCO2 storage"
    ],
    applications: [
      "Industrial gas production and distribution",
      "Medical facilities and hospitals",
      "Food and beverage industry",
      "Chemical processing plants",
      "Research laboratories"
    ],
    isHot: true,
    price: "$1,299.00",
    minOrder: "1 Piece",
    keyAttributes: [
      { label: "ASME", value: "Standard" },
      { label: "ISO", value: "Certified" },
      { label: "5+", value: "Years Warranty" },
      { label: "24/7", value: "Support" }
    ],
    packagingAndDelivery: {
      packagingDetails: "Standard export wooden case or customized packaging according to customer requirements",
      port: "Shanghai / Ningbo / Qingdao",
      leadTime: "15-30 working days after receiving deposit"
    },
    leadTimeSteps: [
      { step: 1, title: "Order Confirmation", description: "1-2 working days" },
      { step: 2, title: "Production", description: "10-20 working days" },
      { step: 3, title: "Quality Inspection", description: "2-3 working days" },
      { step: 4, title: "Shipping", description: "5-10 working days" }
    ],
    productImages: [
      "/images/products/tanks/1_1.jpg",
      "/images/products/tanks/2_1.jpg"
    ],
    packingImages: [
      "/images/products/packing.jpg",
      "/images/products/delivery.jpg"
    ],
    exhibitionImages: [
      "/images/zhanlan/H091f34fb830b4328a3d0c9b509d11b9ag.avif"
    ],
    exhibitionDescription: "We actively participate in various domestic and international industry exhibitions to showcase our latest products and technologies, and to engage in face-to-face exchanges with customers.",
    certificates: [
      { name: "ASME", image: "/images/certificates/asme.jpg" },
      { name: "ISO 9001", image: "/images/certificates/iso.jpg" },
      { name: "CE", image: "/images/certificates/ce.jpg" },
      { name: "PED", image: "/images/certificates/ped.jpg" }
    ],
    faqs: [
      { question: "What is warranty period?", answer: "We offer a 5-year warranty on all our cryogenic storage tanks. The warranty covers manufacturing defects and material failures under normal operating conditions." },
      { question: "What is lead time for delivery?", answer: "Standard lead time is 15-30 working days after receiving deposit. Custom orders may require additional time." },
      { question: "Do you provide installation services?", answer: "Yes, we provide professional installation services and technical support. Our team can assist with on-site installation and commissioning." },
      { question: "What payment methods do you accept?", answer: "We accept T/T, L/C, and other payment methods. A 30% deposit is required to start production, with balance due before shipment." }
    ]
  },
  {
    id: "lng-storage-tank-horizontal",
    name: "LNG Horizontal Storage Tank (ASME)",
    category: "Storage Tanks",
    model: "50m³-200m³",
    image: "/images/products/tanks/5_1.jpg",
    images: [
      "/images/products/tanks/5_1.jpg",
      "/images/products/tanks/6_1.jpg",
      "/images/products/tanks/7_1.jpg",
      "/images/products/tanks/8_1.jpg"
    ],
    description: "ASME certified LNG horizontal storage tank designed for safe and efficient liquefied natural gas storage. Features advanced insulation technology and meets all international safety standards.",
    specifications: [
      { label: "Capacity", value: "50m³ - 200m³" },
      { label: "Design Pressure", value: "1.6 MPa" },
      { label: "Working Pressure", value: "1.4 MPa" },
      { label: "Design Temperature", value: "-162°C" },
      { label: "Insulation", value: "Vacuum Powder" },
      { label: "Standard", value: "ASME" },
      { label: "Material", value: "Stainless Steel 304/316L" },
      { label: "Daily Evaporation Rate", value: "≤0.3%" }
    ],
    features: [
      "ASME certified for international markets",
      "Advanced vacuum powder insulation technology",
      "Ultra-low daily evaporation rate",
      "Horizontal design for space optimization",
      "Multiple safety valves and pressure relief systems",
      "Suitable for LNG storage and transportation"
    ],
    applications: [
      "LNG fueling stations",
      "Natural gas distribution centers",
      "Industrial facilities",
      "Marine applications",
      "Remote energy supply"
    ],
    isHot: false,
    price: "$2,499.00",
    minOrder: "1 Piece"
  },
  {
    id: "dewar-cylinder-175l",
    name: "Welded Insulated Cylinder DPL-175",
    category: "Dewar Cylinders",
    model: "175L",
    image: "/images/products/cylinder.jpg",
    images: [
      "/images/products/cylinder.jpg",
      "/images/products/tanks/9_1.jpg",
      "/images/products/tanks/10_1.jpg",
      "/images/products/tanks/11_1.jpg"
    ],
    description: "Professional welded insulated dewar cylinder for cryogenic liquid storage. Features high vacuum insulation, durable construction, and easy handling design for various industrial applications.",
    specifications: [
      { label: "Capacity", value: "175L" },
      { label: "Design Pressure", value: "1.6 MPa" },
      { label: "Working Pressure", value: "1.4 MPa" },
      { label: "Design Temperature", value: "-196°C" },
      { label: "Insulation", value: "High Vacuum" },
      { label: "Standard", value: "GB / ISO" },
      { label: "Material", value: "Stainless Steel 304" },
      { label: "Daily Evaporation Rate", value: "≤1.0%" }
    ],
    features: [
      "High vacuum insulation for long-term storage",
      "Durable welded construction",
      "Easy to transport and handle",
      "Multiple valve configurations available",
      "Suitable for various cryogenic liquids",
      "Cost-effective solution for small-scale storage"
    ],
    applications: [
      "Medical oxygen supply",
      "Laboratory research",
      "Industrial gas distribution",
      "Food processing",
      "Metal fabrication"
    ],
    isHot: true,
    price: "$899.00",
    minOrder: "1 Piece"
  },
  {
    id: "microbulk-1000l",
    name: "Microbulk Storage System 1000L",
    category: "Microbulk Tanks",
    model: "1000L",
    image: "/images/products/microbulk.jpg",
    images: [
      "/images/products/microbulk.jpg",
      "/images/products/tanks/12_1.jpg",
      "/images/products/tanks/13_1.jpg",
      "/images/products/tanks/14_1.jpg"
    ],
    description: "Compact microbulk storage system designed for efficient cryogenic liquid storage. Features advanced insulation technology and integrated vaporizer for continuous gas supply.",
    specifications: [
      { label: "Capacity", value: "1000L" },
      { label: "Design Pressure", value: "1.6 MPa" },
      { label: "Working Pressure", value: "1.4 MPa" },
      { label: "Design Temperature", value: "-196°C" },
      { label: "Insulation", value: "Vacuum Powder" },
      { label: "Standard", value: "ASME / GB" },
      { label: "Material", value: "Stainless Steel 304" },
      { label: "Daily Evaporation Rate", value: "≤0.8%" }
    ],
    features: [
      "Compact design for space-constrained applications",
      "Integrated vaporizer for continuous gas supply",
      "High vacuum powder insulation",
      "Easy installation and operation",
      "Low maintenance requirements",
      "Cost-effective alternative to traditional cylinders"
    ],
    applications: [
      "Medical facilities",
      "Research laboratories",
      "Small industrial operations",
      "Food and beverage industry",
      "Electronics manufacturing"
    ],
    isHot: true,
    price: "$1,599.00",
    minOrder: "1 Piece"
  },
  {
    id: "microbulk-2000l",
    name: "Microbulk Storage System 2000L",
    category: "Microbulk Tanks",
    model: "2000L",
    image: "/images/products/microbulk.jpg",
    images: [
      "/images/products/microbulk.jpg",
      "/images/products/tanks/15_1.jpg",
      "/images/products/tanks/1_1.jpg",
      "/images/products/tanks/2_1.jpg"
    ],
    description: "Large capacity microbulk storage system for medium-scale cryogenic liquid storage. Features enhanced insulation and extended storage duration for demanding applications.",
    specifications: [
      { label: "Capacity", value: "2000L" },
      { label: "Design Pressure", value: "1.6 MPa" },
      { label: "Working Pressure", value: "1.4 MPa" },
      { label: "Design Temperature", value: "-196°C" },
      { label: "Insulation", value: "Vacuum Powder" },
      { label: "Standard", value: "ASME / GB" },
      { label: "Material", value: "Stainless Steel 304" },
      { label: "Daily Evaporation Rate", value: "≤0.6%" }
    ],
    features: [
      "Large capacity for extended operation",
      "Enhanced vacuum powder insulation",
      "Integrated vaporizer system",
      "Robust construction for industrial use",
      "Extended storage duration",
      "Reduced refill frequency"
    ],
    applications: [
      "Hospitals and medical centers",
      "Industrial manufacturing",
      "Research institutions",
      "Food processing plants",
      "Chemical industry"
    ],
    isHot: false,
    price: "$2,199.00",
    minOrder: "1 Piece"
  }
];
