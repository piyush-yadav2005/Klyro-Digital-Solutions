/**
 * Centralized, scalable KLYRO hardware & ecosystem data configuration.
 * Add new hardware categories, products, lifecycle stages, or industries here
 * without modifying UI components.
 */

export const LIFECYCLE_STATUSES = [
  {
    id: 'Available',
    label: 'Available',
    badgeClass: 'emerald',
    description: 'In commercial production and ready for deployment.',
  },
  {
    id: 'Coming Soon',
    label: 'Coming Soon',
    badgeClass: 'amber',
    description: 'Final engineering validation ahead of scheduled commercial launch.',
  },
  {
    id: 'Under Development',
    label: 'Under Development',
    badgeClass: 'violet',
    description: 'Active hardware prototyping, firmware bring-up, and pilot testing.',
  },
  {
    id: 'Concept Stage',
    label: 'Concept Stage',
    badgeClass: 'slate',
    description: 'Exploratory industrial design and systems architecture inside KLYRO LABS.',
  },
  {
    id: 'Discontinued',
    label: 'Discontinued',
    badgeClass: 'rose',
    description: 'Legacy hardware superseded by newer KLYRO generations.',
  },
];

export const BELVO_HQ_INFO = {
  parentCompany: 'Belvo Ventures Group (BVG)',
  brandName: 'KLYRO Hardware Technologies',
  hqCity: 'Mumbai, India',
  hqAddress: '1st Floor, 271 Business Park, Model Industrial Estate, Near Virwani Industrial Estate, Off Western Express Highway, Vishveshwar Nagar, Goregaon East, Mumbai, Maharashtra 400063.',
  enterpriseEmail: 'enterprise@klyrotech.com',
  alliancesEmail: 'alliances@belvoventures.com',
  supportEmail: 'support@klyrotech.com',
  nexusLaunchDate: '1 January 2027',
};

export const INDUSTRIES_DATA = [
  {
    slug: 'corporate-offices',
    name: 'Corporate Offices',
    headline: 'Unified entrance telemetry, visitor workflows, and multi-branch attendance.',
    summary:
      'Replace fragmented punch clocks and paper visitor registers with architectural terminals that sync real-time check-ins, working hours, overtime rules, and meeting-room access across every branch.',
    challengesSolved: [
      'Multi-branch attendance synchronization and HR escalation alerts',
      'Contactless QR & digital employee ID verification at speed gates',
      'Automated visitor pre-registration and host arrival notifications',
      'Working hours and overtime compliance tracking without manual spreadsheets',
    ],
    recommendedHardware: ['KLYRO NEXUS', 'KLYRO Identity Core', 'KLYRO BioEdge S1', 'KLYRO RoomSlate M1'],
    deploymentOutcome: 'Single administrative pane across regional headquarters and satellite offices.',
  },
  {
    slug: 'schools',
    name: 'Schools',
    headline: 'Campus-gate accountability paired with live school bus visibility.',
    summary:
      'Connect entrance check-ins, digital student identification, and school bus GPS telemetry so administrators and transport teams maintain verified visibility from morning pickup to campus dismissal.',
    challengesSolved: [
      'Live school bus route monitoring and stop-level arrival tracking',
      'Instant staff check-in/out records at primary campus entrances',
      'Digital student ID verification and authorized pickup workflows',
      'Centralised daily attendance summaries for school leadership',
    ],
    recommendedHardware: ['KLYRO NEXUS', 'KLYRO TransitTrack G4', 'KLYRO Identity Core'],
    deploymentOutcome: 'Coordinated gate security and transport transparency across school campuses.',
  },
  {
    slug: 'colleges',
    name: 'Colleges',
    headline: 'High-throughput campus identity and department-level attendance.',
    summary:
      'Built for multi-building university environments where thousands of students, faculty members, and visitors move across lecture halls, laboratories, hostels, and shuttle routes.',
    challengesSolved: [
      'Faculty and administrative attendance across sprawling academic blocks',
      'Digital student ID cards for library, lab, and campus entry',
      'College shuttle fleet tracking across city transit corridors',
      'Planned examination hall verification and smart classroom hardware',
    ],
    recommendedHardware: ['KLYRO NEXUS', 'KLYRO Gate QR-200', 'KLYRO ClassHub E1', 'KLYRO TransitTrack G4'],
    deploymentOutcome: 'Consistent digital identity and attendance governance across academic departments.',
  },
  {
    slug: 'educational-institutions',
    name: 'Educational Institutions',
    headline: 'Scalable institutional hardware standard for multi-campus trusts.',
    summary:
      'Training centers, coaching institutes, residential academies, and university networks gain a standardized hardware layer managed from one central administrative dashboard.',
    challengesSolved: [
      'Multi-branch institutional attendance and faculty shift oversight',
      'Standardized visitor and parent entry verification at reception',
      'Centralised policy updates pushed across all campus terminals',
      'Modular expansion into smart classroom and exam verification devices',
    ],
    recommendedHardware: ['KLYRO NEXUS', 'KLYRO Identity Core', 'KLYRO ClassHub E1'],
    deploymentOutcome: 'Unified operations across multi-city educational trusts and academies.',
  },
  {
    slug: 'transportation',
    name: 'Transportation',
    headline: 'Continuous GNSS fleet telemetry, route oversight, and transit hardware.',
    summary:
      'Hardware-grade vehicle tracking and route monitoring systems engineered for institutional shuttles, staff transport fleets, and commercial logistics operators.',
    challengesSolved: [
      'Live vehicle tracking with multi-constellation GNSS precision',
      'Route deviation alerts, idle-time tracking, and geofence triggers',
      'Fleet maintenance scheduling and trip history auditing',
      'Driver shift verification linked to central workforce records',
    ],
    recommendedHardware: ['KLYRO TransitTrack G4', 'KLYRO GridNode M4'],
    deploymentOutcome: 'Predictable fleet dispatch, route accountability, and lower operating variance.',
  },
  {
    slug: 'industries',
    name: 'Industries',
    headline: 'Ruggedized access control, shift tracking, and industrial IoT telemetry.',
    summary:
      'Manufacturing plants, warehouses, and logistics hubs rely on dependable hardware for shift handovers, overtime accuracy, zone access security, and connected asset monitoring.',
    challengesSolved: [
      'Accurate shift hours and overtime tracking across plant gates',
      'Biometric & facial verification in high-traffic factory corridors',
      'Restricted zone door access control and safety compliance logs',
      'Future-ready IoT monitoring for warehouse inventory and equipment',
    ],
    recommendedHardware: ['KLYRO BioEdge S1', 'KLYRO NEXUS', 'KLYRO Sentinel Lock X1', 'KLYRO GridNode M4'],
    deploymentOutcome: 'Deterministic shift auditing paired with expandable industrial telemetry.',
  },
  {
    slug: 'consumers',
    name: 'Consumers',
    headline: 'Thoughtfully engineered connected devices for everyday workspaces and homes.',
    summary:
      'Extending KLYRO’s industrial precision into consumer electronics—creating calm ambient displays, personal productivity gadgets, and connected home hardware built to last.',
    challengesSolved: [
      'Distraction-free personal desk displays for schedule and focus tracking',
      'Seamless smart home device orchestration and tactile physical controls',
      'Portable productivity accessories built with anodized metal craftsmanship',
      'Open ecosystem compatibility for modern connected living',
    ],
    recommendedHardware: ['KLYRO DeskSlate C1'],
    deploymentOutcome: 'Hardware crafted with architectural restraint for everyday personal environments.',
  },
];

export const WHY_KLYRO_PILLARS = [
  {
    index: '01',
    title: 'Innovation-driven approach',
    description:
      'Backed by KLYRO LABS under Belvo Ventures Group, every product begins with original industrial design, embedded systems research, and real-world field testing.',
    telemetryCode: 'R&D · BVG-LABS',
  },
  {
    index: '02',
    title: 'Scalable hardware solutions',
    description:
      'Start with a single entrance terminal or bus tracker and scale seamlessly across dozens of branches, campuses, or industrial sites without re-architecting.',
    telemetryCode: 'SCALE · 1 TO 1000+ NODES',
  },
  {
    index: '03',
    title: 'Smart technology integration',
    description:
      'Each hardware device ships with API-ready connectivity to synchronize cleanly with existing HRIS, ERP, school information systems, and security infrastructure.',
    telemetryCode: 'API · REST + WEBHOOKS',
  },
  {
    index: '04',
    title: 'Multiple industry applications',
    description:
      'Engineered to serve corporate offices, schools, colleges, transportation fleets, industrial floors, and everyday consumer environments from a shared core.',
    telemetryCode: 'VERTICALS · 07 SECTORS',
  },
  {
    index: '05',
    title: 'Connected hardware ecosystem',
    description:
      'KLYRO is not a single-device vendor—our architecture links QR access, digital identity, biometrics, GPS mobility, and IoT sensors under one unified platform.',
    telemetryCode: 'MESH · UNIFIED OS',
  },
];

export const BRAND_PILLARS = [
  {
    name: 'KLYRO',
    role: 'Parent Hardware Technology Brand',
    parent: 'A venture under Belvo Ventures Group (BVG)',
    description:
      'The overarching technology company developing, integrating, and preparing to manufacture multi-category smart hardware across enterprise, institutional, industrial, and consumer markets.',
  },
  {
    name: 'KLYRO NEXUS',
    role: 'Flagship Initial Product',
    parent: 'Targeted Launch: 1 January 2027',
    description:
      'Our first major hardware concept: an architectural entrance tablet device delivering QR attendance, digital identification, working hours telemetry, and centralised multi-branch governance.',
  },
  {
    name: 'KLYRO LABS',
    role: 'Innovation & Research Division',
    parent: 'Continuous Hardware R&D',
    description:
      'Our experimental engineering arm driving hardware prototypes, edge biometrics research, IoT exploration, and next-generation device development.',
  },
  {
    name: 'KLYRO FUTURE',
    role: 'Upcoming Launches & Roadmap',
    parent: 'Transparent Development Lifecycle',
    description:
      'Dedicated product pipeline tracking every upcoming device honestly across Concept Stage, Under Development, Coming Soon, Available, and Discontinued states.',
  },
];

export const BUSINESS_MODELS = [
  {
    title: 'Direct hardware sales',
    detail: 'CapEx purchase of KLYRO terminals, biometric nodes, and GPS tracking hardware.',
  },
  {
    title: 'Hardware and software bundles',
    detail: 'Unified turnkey packages combining physical devices with cloud platform licensing.',
  },
  {
    title: 'Institutional contracts',
    detail: 'Multi-year campus agreements tailored for schools, colleges, and university trusts.',
  },
  {
    title: 'Corporate hardware solutions',
    detail: 'Multi-branch workplace deployments with centralized HR and access synchronization.',
  },
  {
    title: 'Device subscriptions',
    detail: 'Hardware-as-a-Service (HaaS) predictable monthly plans including cloud telemetry.',
  },
  {
    title: 'Annual maintenance contracts',
    detail: 'Comprehensive SLA support, firmware lifecycle management, and advance replacement.',
  },
  {
    title: 'Hardware integration services',
    detail: 'Custom turnstile, door relay, HRIS, and ERP connector engineering for enterprises.',
  },
  {
    title: 'Customised enterprise solutions',
    detail: 'Bespoke enclosure branding, specialized telemetry workflows, and private cloud setups.',
  },
  {
    title: 'Technology partnerships',
    detail: 'OEM, system integrator, and regional distribution alliances under Belvo Ventures Group.',
  },
];

export const SITEMAP_BLUEPRINT = [
  { route: '/', label: 'Home', purpose: 'Brand positioning, ecosystem overview, KLYRO NEXUS highlight, industries, and enquiry capture.' },
  { route: '/about', label: 'About KLYRO', purpose: 'Belvo Ventures Group lineage, multi-category vision, brand pillars, business models, and sitemap.' },
  { route: '/products', label: 'Products', purpose: 'Dynamic filterable hardware catalogue across initial & future categories.' },
  { route: '/products/:slug', label: 'Product Specifications', purpose: 'Individual hardware pages with specs, commercial models, and enquiry triggers.' },
  { route: '/solutions', label: 'Solutions', purpose: 'Deep dives into the 4 initial solution categories & 6 future expansion tracks.' },
  { route: '/industries', label: 'Industries', purpose: 'Deployment blueprints across 7 target sectors from Corporate Offices to Consumers.' },
  { route: '/nexus', label: 'KLYRO NEXUS', purpose: 'Flagship product showcase, interactive live terminal simulator, and 1 Jan 2027 roadmap.' },
  { route: '/labs', label: 'Innovation & Research', purpose: 'KLYRO LABS hardware experiments, IoT R&D, and engineering journal updates.' },
  { route: '/upcoming', label: 'Upcoming Launches', purpose: 'KLYRO FUTURE roadmap with transparent development status tags and pilot registration.' },
  { route: '/support', label: 'Support', purpose: 'Documentation hub, onboarding guides, warranty/AMC plans, system status, and API ticketing.' },
  { route: '/contact', label: 'Contact Us', purpose: 'Enterprise enquiry & demo booking portal with Belvo Ventures Group Mumbai HQ desk.' },
  { route: '/admin', label: 'Admin Dashboard', purpose: 'Dynamic product/category CMS with live card preview modal, lead pipeline, and support tickets.' },
];

export const ONBOARDING_GUIDES = [
  {
    id: 'mount-power',
    step: '01',
    title: 'Wall Mount & PoE+ Power Bring-Up',
    summary: 'Physical installation for KLYRO NEXUS & entrance terminals using single-cable Power-over-Ethernet.',
    checklist: [
      'Mount anodized aluminum backplate at 1.35m entrance height using included anchor hardware',
      'Terminate IEEE 802.3at PoE+ Cat6 cable or 24V DC regulated auxiliary supply',
      'Verify cyan LED diagnostic ring completes solid handshake within 12 seconds of boot',
    ],
  },
  {
    id: 'branch-enroll',
    step: '02',
    title: 'Branch Pairing & Optical Calibration',
    summary: 'Bind each physical terminal to your centralized Belvo / KLYRO cloud branch ID.',
    checklist: [
      'Scan device provisioning QR from the Admin Dashboard to assign Branch Code & Timezone',
      'Configure optical QR scan distance (optimal 15–35 cm) and offline encrypted 50k buffer',
      'Enable optional biometric secondary verification or visitor host notification webhook',
    ],
  },
  {
    id: 'erp-sync',
    step: '03',
    title: 'HRIS, ERP & Turnstile Relay Sync',
    summary: 'Connect attendance logs, overtime thresholds, and physical door strikes in minutes.',
    checklist: [
      'Register REST webhook endpoint (/api/v1/nexus/checkin) with HMAC-SHA256 signing key',
      'Map shift windows, overtime thresholds, and multi-branch escalation alerts',
      'Test dry-contact NO/NC gate relay actuation under simulated check-in traffic',
    ],
  },
];

export const SYSTEM_TELEMETRY_STATUS = [
  { service: 'KLYRO Cloud Sync Mesh', region: 'Mumbai · Bengaluru · Global Edge', status: 'Operational', uptime: '99.98%' },
  { service: 'NEXUS Optical Check-In API', region: 'v1.0 REST Gateway', status: 'Operational', uptime: '142ms avg' },
  { service: 'GNSS Fleet Telemetry Broker', region: 'MQTT / Cellular Ingest', status: 'Operational', uptime: '99.95%' },
  { service: 'Digital Credential Issuance', region: 'Cryptographic QR Signer', status: 'Operational', uptime: '100.0%' },
];
