// server.ts
import express from "express";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

// server/seedData.ts
var initialSeedData = {
  categories: [
    {
      id: "cat-qr",
      slug: "qr-based-technology",
      name: "QR-Based Technology",
      tier: "initial",
      summary: "High-speed optical QR authentication terminals and visitor routing hardware designed for frictionless daily entry and exit.",
      capabilities: [
        "QR attendance systems",
        "QR-based entry and exit",
        "Digital identification",
        "Visitor management"
      ],
      iconName: "QrCode"
    },
    {
      id: "cat-identity",
      slug: "digital-identity-solutions",
      name: "Digital Identity Solutions",
      tier: "initial",
      summary: "Cryptographic mobile credentials and smart institutional passes replacing fragile plastic badges across campuses and offices.",
      capabilities: [
        "Digital employee ID cards",
        "Digital student ID cards",
        "Smart identification systems"
      ],
      iconName: "CreditCard"
    },
    {
      id: "cat-biometric",
      slug: "biometric-technology",
      name: "Biometric Technology",
      tier: "initial",
      summary: "Edge-processed fingerprint and facial recognition hardware engineered for verified identity and physical access control.",
      capabilities: [
        "Fingerprint-based attendance",
        "Face recognition-based identification",
        "Smart access management"
      ],
      iconName: "ScanFace"
    },
    {
      id: "cat-gps",
      slug: "gps-tracking-solutions",
      name: "GPS & Tracking Solutions",
      tier: "initial",
      summary: "Dedicated telematics hardware delivering real-time route visibility for institutional buses, commercial fleets, and transit operations.",
      capabilities: [
        "School and college bus tracking",
        "Live vehicle tracking",
        "Fleet management",
        "Route monitoring",
        "Transportation management"
      ],
      iconName: "Navigation"
    },
    {
      id: "cat-workplace",
      slug: "smart-workplace-devices",
      name: "Smart Workplace Devices",
      tier: "future",
      summary: "Connected reception terminals, room schedulers, and environmental monitoring hardware built for multi-branch corporate spaces.",
      capabilities: [
        "Smart office terminals",
        "Digital visitor management systems",
        "Smart meeting-room devices",
        "Office access management",
        "Smart workplace monitoring"
      ],
      iconName: "Building2"
    },
    {
      id: "cat-education",
      slug: "educational-hardware",
      name: "Educational Hardware",
      tier: "future",
      summary: "Campus-wide hardware ecosystems spanning smart classroom controllers, exam verification units, and student access gates.",
      capabilities: [
        "Smart classroom devices",
        "Digital student identification",
        "Campus access management",
        "Smart examination systems",
        "Educational institution management hardware"
      ],
      iconName: "GraduationCap"
    },
    {
      id: "cat-security",
      slug: "smart-security-devices",
      name: "Smart Security Devices",
      tier: "future",
      summary: "Encrypted door controllers, multi-factor biometric terminals, and connected perimeter hardware for modern facilities.",
      capabilities: [
        "Smart door access systems",
        "Biometric security terminals",
        "Face recognition devices",
        "Smart entry systems",
        "Connected security hardware"
      ],
      iconName: "ShieldCheck"
    },
    {
      id: "cat-mobility",
      slug: "gps-mobility-hardware",
      name: "GPS & Mobility Hardware",
      tier: "future",
      summary: "Next-generation vehicle telemetry units, student boarding verification sensors, and fleet safety hardware.",
      capabilities: [
        "Vehicle tracking devices",
        "Fleet monitoring systems",
        "School bus tracking devices",
        "Smart transportation equipment"
      ],
      iconName: "Truck"
    },
    {
      id: "cat-consumer",
      slug: "smart-consumer-electronics",
      name: "Smart Consumer Electronics",
      tier: "future",
      summary: "Minimalist ambient displays, desk productivity instruments, and connected home hardware crafted for everyday life.",
      capabilities: [
        "Smart displays",
        "Personal productivity gadgets",
        "Connected home devices",
        "Smart accessories",
        "Portable technology products"
      ],
      iconName: "MonitorSmartphone"
    },
    {
      id: "cat-industrial",
      slug: "industrial-iot-solutions",
      name: "Industrial & IoT Solutions",
      tier: "future",
      summary: "Rugged telemetry nodes, automated inventory trackers, and connected industrial asset monitors built for demanding floors.",
      capabilities: [
        "Industrial monitoring devices",
        "Smart inventory tracking",
        "Asset management hardware",
        "IoT-enabled monitoring systems",
        "Connected industrial equipment"
      ],
      iconName: "Cpu"
    }
  ],
  products: [
    {
      id: "prod-nexus",
      slug: "klyro-nexus",
      name: "KLYRO NEXUS",
      tagline: "Smart workplace & institutional entrance terminal.",
      categorySlug: "qr-based-technology",
      categoryName: "QR-Based Technology",
      status: "Under Development",
      targetLaunch: "1 January 2027",
      summary: "An architectural entrance tablet terminal uniting high-speed QR check-in, digital identification, working hours telemetry, and centralised multi-branch governance.",
      description: "KLYRO NEXUS is our first flagship hardware product concept\u2014envisioned as an always-on, wall- or pedestal-mounted smart terminal deployed at the entrances of offices, schools, colleges, and institutional establishments. Built to connect seamlessly with the KLYRO cloud software platform, NEXUS transforms front-desk check-ins into real-time workforce and institutional intelligence.",
      highlights: [
        "QR-based employee check-in and check-out",
        "Digital employee identification",
        "Attendance management",
        "HR notifications",
        "Working hours monitoring",
        "Overtime tracking",
        "Multi-branch attendance management",
        "Centralised administrative dashboard"
      ],
      specs: [
        { label: "Display", value: '10.1" Anti-Glare IPS Touch Glass (1920 \xD7 1200)' },
        { label: "Optical Engine", value: "Sub-180ms Dual-Lens Wide-Angle QR Scanner" },
        { label: "Enclosure", value: "Anodized Aluminum Chassis \xB7 Matte Obsidian & Silver" },
        { label: "Connectivity", value: "PoE+ Gigabit Ethernet \xB7 Wi-Fi 6 \xB7 BLE 5.3" },
        { label: "Offline Buffer", value: "Local Encrypted Storage for 50,000+ Events" },
        { label: "Mounting", value: "Flush Wall Dock, Glass Mullion, or Pedestal Stand" }
      ],
      industries: ["Corporate Offices", "Schools", "Colleges", "Educational Institutions"],
      businessModels: [
        "Direct hardware sales",
        "Hardware and software bundles",
        "Device subscriptions",
        "Annual maintenance contracts"
      ],
      visualVariant: "nexus-terminal",
      featured: true
    },
    {
      id: "prod-pass-id",
      slug: "klyro-identity-core",
      name: "KLYRO Identity Core",
      tagline: "Cryptographic digital employee & student ID platform.",
      categorySlug: "digital-identity-solutions",
      categoryName: "Digital Identity Solutions",
      status: "Coming Soon",
      targetLaunch: "Q1 2027",
      summary: "Dynamic rotating QR and NFC-ready digital credentials issued directly to staff and student devices for instant verification across campuses.",
      description: "Designed alongside KLYRO NEXUS, Identity Core eliminates plastic badge waste and static-code spoofing. Administrators issue, suspend, or update employee and student identification cards from a single console with real-time branch synchronization.",
      highlights: [
        "Digital employee ID cards with rotating cryptographic QR",
        "Digital student ID cards for schools and colleges",
        "Smart identification systems for visitor & vendor passes",
        "Instant revocation and role-based access tiers"
      ],
      specs: [
        { label: "Token Rotation", value: "Dynamic 30-second cryptographic refresh" },
        { label: "Compatibility", value: "iOS, Android, and KLYRO NEXUS Optical Readers" },
        { label: "Verification Mode", value: "Online + Zero-Signal Offline Signature" },
        { label: "API Readiness", value: "REST & Webhook Events for HRIS / ERP Sync" }
      ],
      industries: ["Corporate Offices", "Schools", "Colleges", "Educational Institutions"],
      businessModels: ["Hardware and software bundles", "Device subscriptions", "Institutional contracts"],
      visualVariant: "digital-id"
    },
    {
      id: "prod-bio-edge",
      slug: "klyro-bioedge-s1",
      name: "KLYRO BioEdge S1",
      tagline: "Edge biometric attendance & smart access terminal.",
      categorySlug: "biometric-technology",
      categoryName: "Biometric Technology",
      status: "Under Development",
      targetLaunch: "Q2 2027",
      summary: "Dual-modality facial recognition and optical fingerprint hardware designed for high-throughput corporate lobbies and restricted facility zones.",
      description: "BioEdge S1 processes biometric templates locally inside a dedicated secure hardware enclave, verifying authorized personnel in under half a second while integrating directly with door relays and multi-branch attendance records.",
      highlights: [
        "Face recognition-based identification with liveness detection",
        "Fingerprint-based attendance verification",
        "Smart access management with relay & turnstile support",
        "On-device encrypted template storage"
      ],
      specs: [
        { label: "Biometrics", value: "3D Infrared Dual-Camera + Capacitive Fingerprint" },
        { label: "Verification Speed", value: "< 0.35 Seconds per Match" },
        { label: "Capacity", value: "Up to 25,000 Face & 50,000 Fingerprint Templates" },
        { label: "Ingress Protection", value: "IP65 Weather-Sealed Aluminum Housing" }
      ],
      industries: ["Corporate Offices", "Industries", "Educational Institutions"],
      businessModels: ["Direct hardware sales", "Corporate hardware solutions", "Annual maintenance contracts"],
      visualVariant: "biometric-node"
    },
    {
      id: "prod-fleet-pulse",
      slug: "klyro-transit-track",
      name: "KLYRO TransitTrack G4",
      tagline: "Real-time institutional bus & commercial fleet telemetry.",
      categorySlug: "gps-tracking-solutions",
      categoryName: "GPS & Tracking Solutions",
      status: "Under Development",
      targetLaunch: "Q2 2027",
      summary: "Multi-constellation GPS hardware engineered for school buses, college shuttles, and enterprise transport fleets with live route monitoring.",
      description: "TransitTrack G4 pairs ruggedized automotive-grade GNSS hardware with cloud route intelligence, delivering accurate live bus locations, geofence arrival alerts, and driver behavior telemetry for transport coordinators and parents.",
      highlights: [
        "School and college bus tracking with stop geofencing",
        "Live vehicle tracking with 5-second telemetry cadence",
        "Fleet management & route deviation alerts",
        "CAN-bus diagnostics and backup battery alert"
      ],
      specs: [
        { label: "Positioning", value: "Multi-GNSS (GPS, GLONASS, Galileo, NavIC)" },
        { label: "Cellular Link", value: "4G LTE Cat-M1 with 2G Fallback & eSIM" },
        { label: "Power Input", value: "9V\u201336V DC Automotive Surge Protected" },
        { label: "Backup Battery", value: "1,200 mAh Industrial LiPo" }
      ],
      industries: ["Schools", "Colleges", "Transportation", "Industries"],
      businessModels: ["Hardware and software bundles", "Device subscriptions", "Institutional contracts"],
      visualVariant: "gps-tracker"
    },
    {
      id: "prod-qr-gate",
      slug: "klyro-gate-qr",
      name: "KLYRO Gate QR-200",
      tagline: "Dedicated turnstile & pedestrian QR entry reader.",
      categorySlug: "qr-based-technology",
      categoryName: "QR-Based Technology",
      status: "Coming Soon",
      targetLaunch: "Q1 2027",
      summary: "Flush-mount optical QR and visitor pass scanner engineered for corporate speed-gates, campus libraries, and industrial checkpoints.",
      description: "Built for rapid pedestrian throughput, Gate QR-200 mounts directly into turnstiles or glass reception pedestals, reading mobile QR passes and printed visitor credentials from any orientation.",
      highlights: [
        "QR-based entry and exit control",
        "Visitor management pass validation",
        "Wiegand & OSDP v2 access controller bridge",
        "Tactile audio-visual confirmation ring"
      ],
      specs: [
        { label: "Scan Window", value: "Tempered Gorilla Glass Optical Dome" },
        { label: "Interfaces", value: "RS-485, Wiegand 26/34, Dry Contact Relay, Ethernet" },
        { label: "Dimensions", value: "94 \xD7 94 \xD7 24 mm Flush Profile" }
      ],
      industries: ["Corporate Offices", "Educational Institutions", "Industries"],
      businessModels: ["Direct hardware sales", "Hardware integration services"],
      visualVariant: "qr-gate"
    },
    {
      id: "prod-room-slate",
      slug: "klyro-room-slate",
      name: "KLYRO RoomSlate M1",
      tagline: "Smart meeting-room & workplace occupancy console.",
      categorySlug: "smart-workplace-devices",
      categoryName: "Smart Workplace Devices",
      status: "Concept Stage",
      targetLaunch: "Late 2027",
      summary: "Ultra-thin E-Ink and edge-LED meeting room scheduler with ambient presence sensing for modern corporate offices.",
      description: "Part of KLYRO\u2019s Smart Workplace Devices roadmap, RoomSlate M1 integrates calendar scheduling, QR check-in release, and occupancy analytics into a zero-glare architectural panel.",
      highlights: [
        "Smart meeting-room booking & instant release",
        "Office access management integration",
        "Smart workplace monitoring (CO\u2082, ambient light, occupancy)"
      ],
      specs: [
        { label: "Panel", value: '7.5" Monochrome + Indigo Accent E-Paper / TFT Hybrid' },
        { label: "Sensors", value: "mmWave Presence + Environmental Telemetry" },
        { label: "Power", value: "PoE Single-Cable or 18-Month Battery Pack" }
      ],
      industries: ["Corporate Offices"],
      businessModels: ["Corporate hardware solutions", "Device subscriptions"],
      visualVariant: "workplace-hub"
    },
    {
      id: "prod-campus-hub",
      slug: "klyro-class-hub",
      name: "KLYRO ClassHub E1",
      tagline: "Smart classroom & examination verification terminal.",
      categorySlug: "educational-hardware",
      categoryName: "Educational Hardware",
      status: "Concept Stage",
      targetLaunch: "2028 Roadmap",
      summary: "Classroom-mounted institutional hardware combining student roll-call, examination seat verification, and campus broadcast sync.",
      description: "ClassHub E1 expands KLYRO beyond campus gates into every lecture hall\u2014enabling frictionless student identification, exam hall verification, and automated timetable synchronization.",
      highlights: [
        "Smart classroom attendance & timetable status",
        "Smart examination verification workflow",
        "Digital student identification integration"
      ],
      specs: [
        { label: "Form Factor", value: '8" Wall-Dock Classroom Console' },
        { label: "Connectivity", value: "Dual-Band Wi-Fi 6 \xB7 Campus LAN PoE" },
        { label: "Verification", value: "QR + NFC Student ID Support" }
      ],
      industries: ["Schools", "Colleges", "Educational Institutions"],
      businessModels: ["Institutional contracts", "Hardware and software bundles"],
      visualVariant: "classroom-display"
    },
    {
      id: "prod-vault-lock",
      slug: "klyro-sentinel-lock",
      name: "KLYRO Sentinel Lock X1",
      tagline: "Connected biometric & digital key door controller.",
      categorySlug: "smart-security-devices",
      categoryName: "Smart Security Devices",
      status: "Concept Stage",
      targetLaunch: "2028 Roadmap",
      summary: "Architectural smart door lock and security controller combining face recognition, encrypted mobile credentials, and central audit logs.",
      description: "Sentinel Lock X1 brings KLYRO security hardware directly to executive suites, server rooms, and laboratory doors with unified permission management from the central dashboard.",
      highlights: [
        "Smart door access systems with central policy enforcement",
        "Biometric security & face recognition unlock",
        "Tamper detection & real-time entry audit trail"
      ],
      specs: [
        { label: "Material", value: "CNC Stainless Steel & Brushed Aluminum" },
        { label: "Security", value: "Hardware Secure Element (AES-256)" },
        { label: "Fail-Safe", value: "Mechanical Override + USB-C Emergency Power" }
      ],
      industries: ["Corporate Offices", "Industries", "Educational Institutions"],
      businessModels: ["Direct hardware sales", "Customised enterprise solutions"],
      visualVariant: "security-lock"
    },
    {
      id: "prod-ambient-frame",
      slug: "klyro-desk-slate",
      name: "KLYRO DeskSlate C1",
      tagline: "Ambient smart display & personal productivity instrument.",
      categorySlug: "smart-consumer-electronics",
      categoryName: "Smart Consumer Electronics",
      status: "Concept Stage",
      targetLaunch: "2028 Roadmap",
      summary: "Distraction-free connected desk display engineered for deep focus, schedule clarity, and unified smart environment control.",
      description: "Representing KLYRO\u2019s entry into Smart Consumer Electronics, DeskSlate C1 translates our industrial design discipline into everyday personal productivity hardware.",
      highlights: [
        "Smart ambient desk display with tactile rotary dial",
        "Personal productivity timer & calendar glance",
        "Connected home & office scene triggers"
      ],
      specs: [
        { label: "Body", value: "Bead-Blasted Aluminum Wedge Profile" },
        { label: "Control", value: "Capacitive Touch + Magnetic Detent Dial" },
        { label: "Connectivity", value: "Wi-Fi 6 \xB7 Thread \xB7 Matter-Ready Architecture" }
      ],
      industries: ["Consumers", "Corporate Offices"],
      businessModels: ["Direct hardware sales"],
      visualVariant: "consumer-frame"
    },
    {
      id: "prod-iot-node",
      slug: "klyro-grid-node",
      name: "KLYRO GridNode M4",
      tagline: "Industrial IoT asset monitoring & telemetry gateway.",
      categorySlug: "industrial-iot-solutions",
      categoryName: "Industrial & IoT Solutions",
      status: "Concept Stage",
      targetLaunch: "2028 Roadmap",
      summary: "Multi-protocol industrial telemetry node for smart inventory tracking, cold-chain monitoring, and connected equipment diagnostics.",
      description: "GridNode M4 bridges industrial machinery, warehouse shelves, and enterprise asset registries into the unified KLYRO hardware-software ecosystem.",
      highlights: [
        "Industrial monitoring devices for temperature, vibration, & uptime",
        "Smart inventory tracking & asset management hardware",
        "LoRaWAN, BLE Mesh, and Modbus RTU gateway support"
      ],
      specs: [
        { label: "Enclosure", value: "DIN-Rail & Magnetic Industrial IP67 Shell" },
        { label: "Protocols", value: "Modbus, MQTT, LoRaWAN, BLE 5.3" },
        { label: "Operating Temp", value: "-25\xB0C to +70\xB0C Continuous Duty" }
      ],
      industries: ["Industries", "Transportation"],
      businessModels: ["Customised enterprise solutions", "Technology partnerships", "Annual maintenance contracts"],
      visualVariant: "iot-sensor"
    }
  ],
  enquiries: [
    {
      id: "enq-101",
      type: "Quotation",
      organization: "Meridian Logistics Group",
      contactName: "Arjun Deshmukh",
      email: "arjun.d@meridianlogistics.example",
      phone: "+91 98201 44120",
      industry: "Transportation",
      productInterest: "KLYRO TransitTrack G4",
      message: "Evaluating 45 bus and cargo fleet tracking units with multi-branch route monitoring dashboard.",
      status: "Qualified",
      createdAt: "2026-11-24T09:15:00Z"
    },
    {
      id: "enq-102",
      type: "Demonstration",
      organization: "Oakridge International Academy",
      contactName: "Meera Krishnan",
      email: "m.krishnan@oakridge.example",
      phone: "+91 98450 77831",
      industry: "Schools",
      productInterest: "KLYRO NEXUS",
      message: "Interested in piloting KLYRO NEXUS at 3 campus gates ahead of the January 2027 release.",
      status: "Contacted",
      createdAt: "2026-11-27T14:40:00Z"
    },
    {
      id: "enq-103",
      type: "Partnership",
      organization: "Vanguard Systems Integrators",
      contactName: "Rohan Malhotra",
      email: "rohan@vanguardsi.example",
      phone: "+91 99100 31092",
      industry: "Corporate Offices",
      productInterest: "KLYRO BioEdge S1",
      message: "Exploring enterprise hardware integration partnership for multi-city corporate parks.",
      status: "New",
      createdAt: "2026-11-28T11:20:00Z"
    }
  ],
  demos: [
    {
      id: "demo-201",
      organization: "Crestview Engineering College",
      contactName: "Dr. Kavita Nair",
      email: "dean.ops@crestview.example",
      preferredDate: "2026-12-12",
      branchCount: "4 Campuses",
      focusProduct: "KLYRO NEXUS",
      notes: "Walkthrough of QR check-in, digital student/faculty IDs, and centralised admin reporting.",
      status: "Scheduled",
      createdAt: "2026-11-25T10:00:00Z"
    },
    {
      id: "demo-202",
      organization: "Helios Precision Manufacturing",
      contactName: "Sandeep Kulkarni",
      email: "sandeep@heliosprecision.example",
      preferredDate: "2026-12-18",
      branchCount: "2 Plants",
      focusProduct: "KLYRO NEXUS & BioEdge S1",
      notes: "Overtime tracking and shift handover demonstration for 600 floor engineers.",
      status: "Pending Confirmation",
      createdAt: "2026-11-28T16:10:00Z"
    }
  ],
  updates: [
    {
      id: "upd-1",
      slug: "klyro-nexus-january-2027-architecture",
      title: "Engineering KLYRO NEXUS for 1 January 2027 Launch",
      category: "Launch Announcement",
      publishedAt: "2026-11-18",
      summary: "Inside our aluminum chassis tolerances, sub-180ms optical QR pipeline, and multi-branch offline resilience ahead of Q1 2027 deployment.",
      content: "When we scoped KLYRO NEXUS under Belvo Ventures Group, our objective was straightforward: build an entrance terminal worthy of modern architecture that never bottlenecks a morning lobby rush. Our engineering prototypes now achieve consistent sub-180ms optical decode across backlit mobile screens while buffering up to 50,000 encrypted attendance events locally during network outages.",
      author: "KLYRO Hardware Engineering Team",
      readTime: "4 min read"
    },
    {
      id: "upd-2",
      slug: "beyond-attendance-diversified-hardware-roadmap",
      title: "Why KLYRO Is Building a Multi-Category Hardware Ecosystem",
      category: "Technology Research",
      publishedAt: "2026-11-05",
      summary: "How a shared device telemetry protocol bridges workplace terminals, school transit GPS, biometric locks, and industrial IoT nodes.",
      content: "Organizations rarely struggle with a shortage of software\u2014they struggle with fragmented hardware silos that refuse to share identity and telemetry data. KLYRO LABS is standardizing a unified hardware-software protocol so an organization adopting KLYRO NEXUS today can seamlessly add GPS fleet tracking, biometric door controllers, or industrial asset nodes tomorrow.",
      author: "Belvo Ventures Group Strategy Desk",
      readTime: "5 min read"
    },
    {
      id: "upd-3",
      slug: "edge-liveness-biometric-research-note",
      title: "KLYRO LABS Note: Sub-Second Edge Biometrics Without Cloud Latency",
      category: "Hardware Experiment",
      publishedAt: "2026-10-22",
      summary: "Benchmarking neural template matching on low-power edge NPUs for privacy-preserving office and campus access control.",
      content: "Sending raw facial geometry to remote servers introduces latency and privacy exposure. Our KLYRO LABS prototype series executes encrypted template comparison directly on the terminal NPU, maintaining zero-cloud-dependency door actuation while syncing anonymized audit logs asynchronously.",
      author: "KLYRO LABS Embedded Systems",
      readTime: "3 min read"
    }
  ],
  tickets: [
    {
      id: "tkt-301",
      organization: "Oakridge International Academy",
      email: "it.admin@oakridge.example",
      topic: "API Integration",
      subject: "Webhook payload schema for student & staff HRIS sync",
      message: "Requesting early API documentation for KLYRO NEXUS event webhooks to prepare our SIS connector.",
      status: "In Review",
      createdAt: "2026-11-26T08:30:00Z"
    }
  ]
};

// server.ts
var __filename = fileURLToPath(import.meta.url);
var __dirname = path.dirname(__filename);
var DATA_DIR = path.resolve(__dirname, "data");
var STORE_PATH = path.resolve(DATA_DIR, "klyro-store.json");
function ensureStore() {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  if (!fs.existsSync(STORE_PATH)) {
    fs.writeFileSync(STORE_PATH, JSON.stringify(initialSeedData, null, 2), "utf-8");
    return structuredClone(initialSeedData);
  }
  try {
    const raw = fs.readFileSync(STORE_PATH, "utf-8");
    return JSON.parse(raw);
  } catch {
    fs.writeFileSync(STORE_PATH, JSON.stringify(initialSeedData, null, 2), "utf-8");
    return structuredClone(initialSeedData);
  }
}
function saveStore(data) {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  fs.writeFileSync(STORE_PATH, JSON.stringify(data, null, 2), "utf-8");
}
function slugify(value) {
  return value.toLowerCase().trim().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
}
var VALID_STATUSES = [
  "Concept Stage",
  "Under Development",
  "Coming Soon",
  "Available",
  "Discontinued"
];
var VALID_LEAD_STATUSES = [
  "New",
  "Contacted",
  "Qualified",
  "Proposal Sent"
];
function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}
async function startServer() {
  const app = express();
  const PORT = Number(process.env.PORT) || 3e3;
  app.use(express.json({ limit: "1mb" }));
  app.get("/api/v1/health", (_req, res) => {
    res.json({
      status: "operational",
      service: "klyro-platform-api",
      version: "1.0",
      timestamp: (/* @__PURE__ */ new Date()).toISOString()
    });
  });
  app.get("/api/v1/store", (_req, res) => {
    const store = ensureStore();
    res.json(store);
  });
  app.get("/api/v1/categories", (_req, res) => {
    const store = ensureStore();
    res.json(store.categories);
  });
  app.post("/api/v1/categories", (req, res) => {
    const { name, tier, summary, capabilities, iconName } = req.body ?? {};
    if (!name || typeof name !== "string" || !summary || typeof summary !== "string") {
      res.status(400).json({ error: "Category name and summary are required." });
      return;
    }
    const store = ensureStore();
    const slug = slugify(name);
    if (store.categories.some((c) => c.slug === slug)) {
      res.status(409).json({ error: "A category with this name already exists." });
      return;
    }
    const newCategory = {
      id: `cat-${Date.now()}`,
      slug,
      name: name.trim(),
      tier: tier === "initial" ? "initial" : "future",
      summary: summary.trim(),
      capabilities: Array.isArray(capabilities) ? capabilities.map((item) => String(item).trim()).filter(Boolean) : [],
      iconName: typeof iconName === "string" && iconName ? iconName : "Cpu"
    };
    store.categories.push(newCategory);
    saveStore(store);
    res.status(201).json(newCategory);
  });
  app.get("/api/v1/products", (req, res) => {
    const store = ensureStore();
    const { category, status } = req.query;
    let items = store.products;
    if (typeof category === "string" && category && category !== "all") {
      items = items.filter((p) => p.categorySlug === category);
    }
    if (typeof status === "string" && status && status !== "all") {
      items = items.filter((p) => p.status === status);
    }
    res.json(items);
  });
  app.get("/api/v1/products/:slug", (req, res) => {
    const store = ensureStore();
    const found = store.products.find((p) => p.slug === req.params.slug);
    if (!found) {
      res.status(404).json({ error: "Product not found." });
      return;
    }
    res.json(found);
  });
  app.post("/api/v1/products", (req, res) => {
    const body = req.body ?? {};
    const {
      name,
      tagline,
      categorySlug,
      status,
      targetLaunch,
      summary,
      description,
      highlights,
      specs,
      industries,
      businessModels,
      visualVariant
    } = body;
    if (!name || typeof name !== "string" || !summary || typeof summary !== "string") {
      res.status(400).json({ error: "Product name and summary are required." });
      return;
    }
    const store = ensureStore();
    const categoryObj = store.categories.find((c) => c.slug === categorySlug) ?? store.categories[0];
    const baseSlug = slugify(name);
    const uniqueSlug = store.products.some((p) => p.slug === baseSlug) ? `${baseSlug}-${Date.now().toString().slice(-4)}` : baseSlug;
    const newProduct = {
      id: `prod-${Date.now()}`,
      slug: uniqueSlug,
      name: name.trim(),
      tagline: typeof tagline === "string" && tagline.trim() ? tagline.trim() : "Connected KLYRO hardware device.",
      categorySlug: categoryObj.slug,
      categoryName: categoryObj.name,
      status: VALID_STATUSES.includes(status) ? status : "Concept Stage",
      targetLaunch: typeof targetLaunch === "string" && targetLaunch.trim() ? targetLaunch.trim() : "2027 Roadmap",
      summary: summary.trim(),
      description: typeof description === "string" && description.trim() ? description.trim() : summary.trim(),
      highlights: Array.isArray(highlights) ? highlights.map((h) => String(h).trim()).filter(Boolean) : [],
      specs: Array.isArray(specs) ? specs.filter((s) => s && s.label && s.value).map((s) => ({ label: String(s.label).trim(), value: String(s.value).trim() })) : [{ label: "Architecture", value: "KLYRO Unified Cloud & Edge API" }],
      industries: Array.isArray(industries) && industries.length > 0 ? industries.map((i) => String(i).trim()).filter(Boolean) : ["Corporate Offices"],
      businessModels: Array.isArray(businessModels) && businessModels.length > 0 ? businessModels.map((b) => String(b).trim()).filter(Boolean) : ["Direct hardware sales", "Hardware and software bundles"],
      visualVariant: typeof visualVariant === "string" && visualVariant ? visualVariant : "workplace-hub"
    };
    store.products.unshift(newProduct);
    saveStore(store);
    res.status(201).json(newProduct);
  });
  app.patch("/api/v1/products/:id", (req, res) => {
    const store = ensureStore();
    const index = store.products.findIndex((p) => p.id === req.params.id);
    if (index === -1) {
      res.status(404).json({ error: "Product not found." });
      return;
    }
    const existing = store.products[index];
    const { status, targetLaunch, summary, tagline, categorySlug } = req.body ?? {};
    const categoryObj = categorySlug ? store.categories.find((c) => c.slug === categorySlug) : void 0;
    const updated = {
      ...existing,
      status: VALID_STATUSES.includes(status) ? status : existing.status,
      targetLaunch: typeof targetLaunch === "string" && targetLaunch.trim() ? targetLaunch.trim() : existing.targetLaunch,
      summary: typeof summary === "string" && summary.trim() ? summary.trim() : existing.summary,
      tagline: typeof tagline === "string" && tagline.trim() ? tagline.trim() : existing.tagline,
      categorySlug: categoryObj ? categoryObj.slug : existing.categorySlug,
      categoryName: categoryObj ? categoryObj.name : existing.categoryName
    };
    store.products[index] = updated;
    saveStore(store);
    res.json(updated);
  });
  app.delete("/api/v1/products/:id", (req, res) => {
    const store = ensureStore();
    const product = store.products.find((p) => p.id === req.params.id);
    if (!product) {
      res.status(404).json({ error: "Product not found." });
      return;
    }
    if (product.slug === "klyro-nexus") {
      res.status(400).json({ error: "Flagship KLYRO NEXUS cannot be deleted." });
      return;
    }
    store.products = store.products.filter((p) => p.id !== req.params.id);
    saveStore(store);
    res.json({ deleted: true, id: req.params.id });
  });
  app.get("/api/v1/enquiries", (_req, res) => {
    const store = ensureStore();
    res.json(store.enquiries);
  });
  app.post("/api/v1/enquiries", (req, res) => {
    const { type, organization, contactName, email, phone, industry, productInterest, message } = req.body ?? {};
    if (!organization || !contactName || !email || typeof email !== "string" || !isValidEmail(email.trim())) {
      res.status(400).json({
        error: "Please provide organization, contact name, and a valid business email."
      });
      return;
    }
    const store = ensureStore();
    const enquiry = {
      id: `enq-${Date.now().toString().slice(-5)}`,
      type: type || "Product Information",
      organization: String(organization).trim(),
      contactName: String(contactName).trim(),
      email: email.trim(),
      phone: phone ? String(phone).trim() : "Not provided",
      industry: industry ? String(industry).trim() : "Corporate Offices",
      productInterest: productInterest ? String(productInterest).trim() : "KLYRO NEXUS",
      message: message ? String(message).trim() : "",
      status: "New",
      createdAt: (/* @__PURE__ */ new Date()).toISOString()
    };
    store.enquiries.unshift(enquiry);
    saveStore(store);
    res.status(201).json(enquiry);
  });
  app.patch("/api/v1/enquiries/:id", (req, res) => {
    const store = ensureStore();
    const index = store.enquiries.findIndex((e) => e.id === req.params.id);
    if (index === -1) {
      res.status(404).json({ error: "Enquiry not found." });
      return;
    }
    const { status } = req.body ?? {};
    if (!VALID_LEAD_STATUSES.includes(status)) {
      res.status(400).json({ error: "Invalid lead status." });
      return;
    }
    store.enquiries[index] = { ...store.enquiries[index], status };
    saveStore(store);
    res.json(store.enquiries[index]);
  });
  app.get("/api/v1/demos", (_req, res) => {
    const store = ensureStore();
    res.json(store.demos);
  });
  app.post("/api/v1/demos", (req, res) => {
    const { organization, contactName, email, preferredDate, branchCount, focusProduct, notes } = req.body ?? {};
    if (!organization || !contactName || !email || !isValidEmail(String(email).trim())) {
      res.status(400).json({ error: "Organization, contact name, and valid email are required." });
      return;
    }
    const store = ensureStore();
    const booking = {
      id: `demo-${Date.now().toString().slice(-5)}`,
      organization: String(organization).trim(),
      contactName: String(contactName).trim(),
      email: String(email).trim(),
      preferredDate: preferredDate ? String(preferredDate).trim() : "Flexible",
      branchCount: branchCount ? String(branchCount).trim() : "1 Location",
      focusProduct: focusProduct ? String(focusProduct).trim() : "KLYRO NEXUS",
      notes: notes ? String(notes).trim() : "",
      status: "Pending Confirmation",
      createdAt: (/* @__PURE__ */ new Date()).toISOString()
    };
    store.demos.unshift(booking);
    saveStore(store);
    res.status(201).json(booking);
  });
  app.patch("/api/v1/demos/:id", (req, res) => {
    const store = ensureStore();
    const index = store.demos.findIndex((d) => d.id === req.params.id);
    if (index === -1) {
      res.status(404).json({ error: "Demo booking not found." });
      return;
    }
    const { status } = req.body ?? {};
    if (!["Pending Confirmation", "Scheduled", "Completed"].includes(status)) {
      res.status(400).json({ error: "Invalid demo booking status." });
      return;
    }
    store.demos[index] = { ...store.demos[index], status };
    saveStore(store);
    res.json(store.demos[index]);
  });
  app.get("/api/v1/updates", (_req, res) => {
    const store = ensureStore();
    res.json(store.updates);
  });
  app.post("/api/v1/updates", (req, res) => {
    const { title, category, summary, content, author } = req.body ?? {};
    if (!title || !summary) {
      res.status(400).json({ error: "Title and summary are required." });
      return;
    }
    const store = ensureStore();
    const newUpdate = {
      id: `upd-${Date.now().toString().slice(-5)}`,
      slug: slugify(String(title)),
      title: String(title).trim(),
      category: category || "Launch Announcement",
      publishedAt: (/* @__PURE__ */ new Date()).toISOString().slice(0, 10),
      summary: String(summary).trim(),
      content: content ? String(content).trim() : String(summary).trim(),
      author: author ? String(author).trim() : "KLYRO Editorial Desk",
      readTime: "3 min read"
    };
    store.updates.unshift(newUpdate);
    saveStore(store);
    res.status(201).json(newUpdate);
  });
  app.get("/api/v1/support", (_req, res) => {
    const store = ensureStore();
    res.json(store.tickets);
  });
  app.post("/api/v1/support", (req, res) => {
    const { organization, email, topic, subject, message } = req.body ?? {};
    if (!organization || !email || !isValidEmail(String(email).trim()) || !subject || !message) {
      res.status(400).json({ error: "Please complete all support request fields." });
      return;
    }
    const store = ensureStore();
    const ticket = {
      id: `tkt-${Date.now().toString().slice(-5)}`,
      organization: String(organization).trim(),
      email: String(email).trim(),
      topic: topic || "Deployment Guidance",
      subject: String(subject).trim(),
      message: String(message).trim(),
      status: "Open",
      createdAt: (/* @__PURE__ */ new Date()).toISOString()
    };
    store.tickets.unshift(ticket);
    saveStore(store);
    res.status(201).json(ticket);
  });
  app.patch("/api/v1/support/:id", (req, res) => {
    const store = ensureStore();
    const index = store.tickets.findIndex((t) => t.id === req.params.id);
    if (index === -1) {
      res.status(404).json({ error: "Ticket not found." });
      return;
    }
    const { status } = req.body ?? {};
    if (!["Open", "In Review", "Resolved"].includes(status)) {
      res.status(400).json({ error: "Invalid ticket status." });
      return;
    }
    store.tickets[index] = { ...store.tickets[index], status };
    saveStore(store);
    res.json(store.tickets[index]);
  });
  app.post("/api/v1/nexus/checkin", (req, res) => {
    const { employeeId, employeeName, branch, action } = req.body ?? {};
    res.json({
      accepted: true,
      terminalId: "NX-ENT-01",
      branch: branch || "Bengaluru HQ",
      employeeId: employeeId || "KLY-1042",
      employeeName: employeeName || "Ananya Sharma",
      action: action === "CHECK_OUT" ? "CHECK_OUT" : "CHECK_IN",
      recordedAt: (/* @__PURE__ */ new Date()).toISOString(),
      latencyMs: 142
    });
  });
  if (process.env.NODE_ENV !== "production") {
    const { createServer: createViteServer } = await import("vite");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa"
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, "dist");
    app.use(express.static(distDir));
    app.get("*", (_req, res) => {
      res.sendFile(path.join(distDir, "index.html"));
    });
  }
  app.listen(PORT, "0.0.0.0", () => {
    console.log(`KLYRO platform listening on http://localhost:${PORT}`);
  });
}
startServer();
