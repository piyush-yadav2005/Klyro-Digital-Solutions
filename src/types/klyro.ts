export type DevelopmentStatus =
  | 'Concept Stage'
  | 'Under Development'
  | 'Coming Soon'
  | 'Available'
  | 'Discontinued';

export type CategoryTier = 'initial' | 'future';

export interface ProductCategory {
  id: string;
  slug: string;
  name: string;
  tier: CategoryTier;
  summary: string;
  capabilities: string[];
  iconName: string;
}

export interface ProductSpec {
  label: string;
  value: string;
}

export type HardwareVisualVariant =
  | 'nexus-terminal'
  | 'qr-gate'
  | 'digital-id'
  | 'biometric-node'
  | 'gps-tracker'
  | 'mobility-beacon'
  | 'workplace-hub'
  | 'classroom-display'
  | 'security-lock'
  | 'consumer-frame'
  | 'iot-sensor';

export interface Product {
  id: string;
  slug: string;
  name: string;
  tagline: string;
  categorySlug: string;
  categoryName: string;
  status: DevelopmentStatus;
  targetLaunch: string;
  summary: string;
  description: string;
  highlights: string[];
  specs: ProductSpec[];
  industries: string[];
  businessModels: string[];
  visualVariant: HardwareVisualVariant;
  featured?: boolean;
}

export type EnquiryType =
  | 'Quotation'
  | 'Product Demo'
  | 'Institutional Contract'
  | 'Partnership'
  | 'Demonstration'
  | 'Product Information';

export type LeadStatus = 'New' | 'Contacted' | 'Qualified' | 'Proposal Sent';

export interface Enquiry {
  id: string;
  type: EnquiryType;
  organization: string;
  contactName: string;
  email: string;
  phone: string;
  industry: string;
  productInterest: string;
  message: string;
  status: LeadStatus;
  createdAt: string;
}

export interface DemoBooking {
  id: string;
  organization: string;
  contactName: string;
  email: string;
  preferredDate: string;
  branchCount: string;
  focusProduct: string;
  notes: string;
  status: 'Pending Confirmation' | 'Scheduled' | 'Completed';
  createdAt: string;
}

export interface LabUpdate {
  id: string;
  slug: string;
  title: string;
  category:
    | 'Hardware Experiment'
    | 'Technology Research'
    | 'Launch Announcement'
    | 'IoT Exploration';
  publishedAt: string;
  summary: string;
  content: string;
  author: string;
  readTime: string;
}

export interface SupportTicket {
  id: string;
  organization: string;
  email: string;
  topic:
    | 'Hardware Warranty'
    | 'API Integration'
    | 'Deployment Guidance'
    | 'AMC & Maintenance';
  subject: string;
  message: string;
  status: 'Open' | 'In Review' | 'Resolved';
  createdAt: string;
}

export interface StoreData {
  categories: ProductCategory[];
  products: Product[];
  enquiries: Enquiry[];
  demos: DemoBooking[];
  updates: LabUpdate[];
  tickets: SupportTicket[];
}
