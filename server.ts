import 'dotenv/config';
import express, { type NextFunction, type Request, type Response } from 'express';
import crypto from 'crypto';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { initialSeedData } from './server/seedData.ts';
import type {
  DemoBooking,
  DevelopmentStatus,
  Enquiry,
  EnquiryType,
  HardwareVisualVariant,
  LabUpdate,
  LeadStatus,
  Product,
  ProductCategory,
  StoreData,
  SupportTicket,
} from './src/types/klyro.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const DATA_DIR = path.resolve(__dirname, 'data');
const STORE_PATH = path.resolve(DATA_DIR, 'klyro-store.json');
const ADMIN_AUTH_PATH = path.resolve(DATA_DIR, 'klyro-admin.json');

interface AdminAuthRecord {
  salt: string;
  hash: string;
  claimedAt: string;
}

interface SessionEntry {
  expiresAt: number;
}

const SESSION_TTL_MS = 12 * 60 * 60 * 1000;
const MAX_SESSIONS = 100;
const sessions = new Map<string, SessionEntry>();

function writeJsonAtomic(filePath: string, data: unknown): void {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  const tmpPath = `${filePath}.${crypto.randomUUID()}.tmp`;
  fs.writeFileSync(tmpPath, JSON.stringify(data, null, 2), 'utf-8');
  fs.renameSync(tmpPath, filePath);
}

function isStoreShape(value: unknown): value is StoreData {
  if (!value || typeof value !== 'object') return false;
  const candidate = value as Record<string, unknown>;
  return (
    Array.isArray(candidate.categories) &&
    Array.isArray(candidate.products) &&
    Array.isArray(candidate.enquiries) &&
    Array.isArray(candidate.demos) &&
    Array.isArray(candidate.updates) &&
    Array.isArray(candidate.tickets)
  );
}

function ensureStore(): StoreData {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  if (!fs.existsSync(STORE_PATH)) {
    writeJsonAtomic(STORE_PATH, initialSeedData);
    return structuredClone(initialSeedData);
  }
  try {
    const raw = fs.readFileSync(STORE_PATH, 'utf-8');
    const parsed: unknown = JSON.parse(raw);
    if (!isStoreShape(parsed)) {
      throw new Error('Invalid store structure');
    }
    return parsed;
  } catch {
    try {
      const backupPath = `${STORE_PATH}.corrupt-${Date.now()}`;
      fs.renameSync(STORE_PATH, backupPath);
    } catch {
      // Proceed to seed cleanly if backup rename fails.
    }
    writeJsonAtomic(STORE_PATH, initialSeedData);
    return structuredClone(initialSeedData);
  }
}

function saveStore(data: StoreData): void {
  writeJsonAtomic(STORE_PATH, data);
}

function readAdminAuthRecord(): AdminAuthRecord | null {
  if (!fs.existsSync(ADMIN_AUTH_PATH)) return null;
  try {
    const raw = fs.readFileSync(ADMIN_AUTH_PATH, 'utf-8');
    const parsed = JSON.parse(raw) as Partial<AdminAuthRecord>;
    if (
      typeof parsed.salt === 'string' &&
      typeof parsed.hash === 'string' &&
      parsed.salt.length > 0 &&
      parsed.hash.length > 0
    ) {
      return {
        salt: parsed.salt,
        hash: parsed.hash,
        claimedAt: typeof parsed.claimedAt === 'string' ? parsed.claimedAt : new Date().toISOString(),
      };
    }
    return null;
  } catch {
    return null;
  }
}

function getAuthMode(): { configured: boolean; mode: 'env' | 'claimed' | 'unclaimed' } {
  const envPass = process.env.ADMIN_PASSCODE?.trim();
  if (envPass) {
    return { configured: true, mode: 'env' };
  }
  if (readAdminAuthRecord()) {
    return { configured: true, mode: 'claimed' };
  }
  return { configured: false, mode: 'unclaimed' };
}

function verifyPasscode(candidate: string): boolean {
  const envPass = process.env.ADMIN_PASSCODE?.trim();
  if (envPass) {
    const a = crypto.createHash('sha256').update(candidate).digest();
    const b = crypto.createHash('sha256').update(envPass).digest();
    return crypto.timingSafeEqual(a, b);
  }
  const record = readAdminAuthRecord();
  if (!record) return false;
  const expected = Buffer.from(record.hash, 'hex');
  const derived = crypto.scryptSync(candidate, record.salt, 64);
  if (expected.length !== derived.length) return false;
  return crypto.timingSafeEqual(expected, derived);
}

function pruneExpiredSessions(): void {
  const now = Date.now();
  for (const [token, entry] of sessions.entries()) {
    if (entry.expiresAt <= now) {
      sessions.delete(token);
    }
  }
}

function issueSession(): { token: string; expiresAt: number } {
  pruneExpiredSessions();
  if (sessions.size >= MAX_SESSIONS) {
    const oldestKey = sessions.keys().next().value;
    if (oldestKey) {
      sessions.delete(oldestKey);
    }
  }
  const token = crypto.randomBytes(32).toString('hex');
  const expiresAt = Date.now() + SESSION_TTL_MS;
  sessions.set(token, { expiresAt });
  return { token, expiresAt };
}

function extractBearerToken(req: Request): string | null {
  const header = req.header('authorization');
  if (!header) return null;
  const match = /^Bearer\s+([A-Za-z0-9._-]+)$/i.exec(header.trim());
  return match ? match[1] : null;
}

function isAuthenticatedRequest(req: Request): boolean {
  const token = extractBearerToken(req);
  if (!token) return false;
  const session = sessions.get(token);
  if (!session) return false;
  if (session.expiresAt <= Date.now()) {
    sessions.delete(token);
    return false;
  }
  return true;
}

function requireAdmin(req: Request, res: Response, next: NextFunction): void {
  if (!isAuthenticatedRequest(req)) {
    res.status(401).json({ error: 'Admin authentication required.' });
    return;
  }
  next();
}

function createRateLimiter(maxRequests: number, windowMs: number) {
  const buckets = new Map<string, number[]>();
  let calls = 0;

  return (req: Request, res: Response, next: NextFunction): void => {
    const now = Date.now();
    const key = req.ip || req.socket.remoteAddress || 'unknown';
    const existing = buckets.get(key) ?? [];
    const recent = existing.filter((ts) => now - ts < windowMs);

    if (recent.length >= maxRequests) {
      const oldest = recent[0] ?? now;
      const retryAfterSec = Math.max(1, Math.ceil((windowMs - (now - oldest)) / 1000));
      res.setHeader('Retry-After', String(retryAfterSec));
      res.status(429).json({ error: 'Too many requests. Please try again shortly.' });
      return;
    }

    recent.push(now);
    buckets.set(key, recent);

    calls += 1;
    if (calls % 200 === 0) {
      for (const [ip, timestamps] of buckets.entries()) {
        const active = timestamps.filter((ts) => now - ts < windowMs);
        if (active.length === 0) {
          buckets.delete(ip);
        } else {
          buckets.set(ip, active);
        }
      }
    }

    next();
  };
}

function cleanString(value: unknown, maxLen = 500): string {
  if (typeof value !== 'string') return '';
  return value.trim().slice(0, maxLen);
}

function makeId(prefix: string): string {
  return `${prefix}-${crypto.randomUUID().slice(0, 8)}`;
}

function slugify(value: string): string {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

const VALID_STATUSES: DevelopmentStatus[] = [
  'Concept Stage',
  'Under Development',
  'Coming Soon',
  'Available',
  'Discontinued',
];

const VALID_LEAD_STATUSES: LeadStatus[] = [
  'New',
  'Contacted',
  'Qualified',
  'Proposal Sent',
];

const VALID_ENQUIRY_TYPES: EnquiryType[] = [
  'Quotation',
  'Product Demo',
  'Institutional Contract',
  'Partnership',
  'Demonstration',
  'Product Information',
];

const VALID_VISUAL_VARIANTS: HardwareVisualVariant[] = [
  'nexus-terminal',
  'qr-gate',
  'digital-id',
  'biometric-node',
  'gps-tracker',
  'mobility-beacon',
  'workplace-hub',
  'classroom-display',
  'security-lock',
  'consumer-frame',
  'iot-sensor',
];

const VALID_UPDATE_CATEGORIES: LabUpdate['category'][] = [
  'Hardware Experiment',
  'Technology Research',
  'Launch Announcement',
  'IoT Exploration',
];

const VALID_SUPPORT_TOPICS: SupportTicket['topic'][] = [
  'Hardware Warranty',
  'API Integration',
  'Deployment Guidance',
  'AMC & Maintenance',
];

const VALID_DEMO_STATUSES: DemoBooking['status'][] = [
  'Pending Confirmation',
  'Scheduled',
  'Completed',
];

const VALID_TICKET_STATUSES: SupportTicket['status'][] = [
  'Open',
  'In Review',
  'Resolved',
];

function isValidEmail(email: string): boolean {
  return email.length <= 254 && /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email);
}

async function startServer() {
  const app = express();
  const PORT = Number(process.env.PORT) || 3000;

  app.disable('x-powered-by');
  app.set('trust proxy', 1);

  app.use((_req, res, next) => {
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
    res.setHeader('X-Frame-Options', 'SAMEORIGIN');
    next();
  });

  app.use(express.json({ limit: '256kb' }));

  const publicSubmitLimiter = createRateLimiter(25, 60 * 1000);
  const authLimiter = createRateLimiter(10, 5 * 60 * 1000);

  // Health & API readiness
  app.get('/api/v1/health', (_req, res) => {
    res.json({
      status: 'operational',
      service: 'klyro-platform-api',
      version: '1.0',
      timestamp: new Date().toISOString(),
    });
  });

  // Admin Auth Status, First-Run Setup, Login & Logout
  app.get('/api/v1/admin/status', (req, res) => {
    const authMode = getAuthMode();
    res.json({
      configured: authMode.configured,
      mode: authMode.mode,
      authenticated: isAuthenticatedRequest(req),
    });
  });

  app.post('/api/v1/admin/setup', authLimiter, (req, res) => {
    const authMode = getAuthMode();
    if (authMode.configured) {
      res.status(409).json({
        error: 'Admin passcode is already configured. Please sign in instead.',
      });
      return;
    }
    const passcode = typeof req.body?.passcode === 'string' ? req.body.passcode.trim() : '';
    if (passcode.length < 8 || passcode.length > 128) {
      res.status(400).json({
        error: 'Admin passcode must be between 8 and 128 characters.',
      });
      return;
    }
    const salt = crypto.randomBytes(16).toString('hex');
    const hash = crypto.scryptSync(passcode, salt, 64).toString('hex');
    writeJsonAtomic(ADMIN_AUTH_PATH, {
      salt,
      hash,
      claimedAt: new Date().toISOString(),
    } satisfies AdminAuthRecord);

    const session = issueSession();
    res.status(201).json(session);
  });

  app.post('/api/v1/admin/login', authLimiter, (req, res) => {
    const authMode = getAuthMode();
    if (!authMode.configured) {
      res.status(409).json({
        error: 'No admin passcode has been configured yet. Complete first-time setup first.',
      });
      return;
    }
    const passcode = typeof req.body?.passcode === 'string' ? req.body.passcode.trim() : '';
    if (!passcode || !verifyPasscode(passcode)) {
      res.status(401).json({ error: 'Invalid admin passcode.' });
      return;
    }
    const session = issueSession();
    res.json(session);
  });

  app.post('/api/v1/admin/logout', (req, res) => {
    const token = extractBearerToken(req);
    if (token) {
      sessions.delete(token);
    }
    res.json({ ok: true });
  });

  // Public Store Bootstrap (PII stripped: enquiries, demos, tickets are admin-only)
  app.get('/api/v1/store', (_req, res) => {
    const store = ensureStore();
    res.json({
      categories: store.categories,
      products: store.products,
      updates: store.updates,
      enquiries: [],
      demos: [],
      tickets: [],
    } satisfies StoreData);
  });

  // Authenticated Full Admin Store
  app.get('/api/v1/admin/store', requireAdmin, (_req, res) => {
    const store = ensureStore();
    res.json(store);
  });

  // Categories
  app.get('/api/v1/categories', (_req, res) => {
    const store = ensureStore();
    res.json(store.categories);
  });

  app.post('/api/v1/categories', requireAdmin, (req, res) => {
    const name = cleanString(req.body?.name, 100);
    const summary = cleanString(req.body?.summary, 500);
    const tier = req.body?.tier;
    const capabilities = req.body?.capabilities;
    const iconName = cleanString(req.body?.iconName, 40);

    if (!name || !summary) {
      res.status(400).json({ error: 'Category name and summary are required.' });
      return;
    }
    const slug = slugify(name);
    if (!slug) {
      res.status(400).json({ error: 'Category name must include alphanumeric characters.' });
      return;
    }
    const store = ensureStore();
    if (store.categories.some((c) => c.slug === slug)) {
      res.status(409).json({ error: 'A category with this name already exists.' });
      return;
    }
    const newCategory: ProductCategory = {
      id: makeId('cat'),
      slug,
      name,
      tier: tier === 'initial' ? 'initial' : 'future',
      summary,
      capabilities: Array.isArray(capabilities)
        ? capabilities
            .map((item) => cleanString(item, 80))
            .filter(Boolean)
            .slice(0, 12)
        : [],
      iconName: iconName || 'Cpu',
    };
    store.categories.push(newCategory);
    saveStore(store);
    res.status(201).json(newCategory);
  });

  // Products
  app.get('/api/v1/products', (req, res) => {
    const store = ensureStore();
    const { category, status } = req.query;
    let items = store.products;
    if (typeof category === 'string' && category && category !== 'all') {
      items = items.filter((p) => p.categorySlug === category);
    }
    if (typeof status === 'string' && status && status !== 'all') {
      items = items.filter((p) => p.status === status);
    }
    res.json(items);
  });

  app.get('/api/v1/products/:slug', (req, res) => {
    const store = ensureStore();
    const found = store.products.find((p) => p.slug === req.params.slug);
    if (!found) {
      res.status(404).json({ error: 'Product not found.' });
      return;
    }
    res.json(found);
  });

  app.post('/api/v1/products', requireAdmin, (req, res) => {
    const body = req.body ?? {};
    const name = cleanString(body.name, 120);
    const summary = cleanString(body.summary, 600);
    const tagline = cleanString(body.tagline, 180);
    const targetLaunch = cleanString(body.targetLaunch, 60);
    const description = cleanString(body.description, 4000);
    const categorySlug = cleanString(body.categorySlug, 100);
    const status = body.status;
    const visualVariant = body.visualVariant;

    if (!name || !summary) {
      res.status(400).json({ error: 'Product name and summary are required.' });
      return;
    }

    const baseSlug = slugify(name);
    if (!baseSlug) {
      res.status(400).json({ error: 'Product name must include alphanumeric characters.' });
      return;
    }

    const store = ensureStore();
    if (store.categories.length === 0) {
      res.status(400).json({ error: 'At least one hardware category must exist before adding products.' });
      return;
    }

    const categoryObj =
      store.categories.find((c) => c.slug === categorySlug) ?? store.categories[0];
    const uniqueSlug = store.products.some((p) => p.slug === baseSlug)
      ? `${baseSlug}-${crypto.randomUUID().slice(0, 4)}`
      : baseSlug;

    const resolvedVariant: HardwareVisualVariant =
      typeof visualVariant === 'string' &&
      VALID_VISUAL_VARIANTS.includes(visualVariant as HardwareVisualVariant)
        ? (visualVariant as HardwareVisualVariant)
        : 'workplace-hub';

    const newProduct: Product = {
      id: makeId('prod'),
      slug: uniqueSlug,
      name,
      tagline: tagline || 'Connected KLYRO hardware device.',
      categorySlug: categoryObj.slug,
      categoryName: categoryObj.name,
      status: VALID_STATUSES.includes(status) ? status : 'Concept Stage',
      targetLaunch: targetLaunch || '2027 Roadmap',
      summary,
      description: description || summary,
      highlights: Array.isArray(body.highlights)
        ? body.highlights.map((h: unknown) => cleanString(h, 140)).filter(Boolean).slice(0, 12)
        : [],
      specs: Array.isArray(body.specs)
        ? (body.specs as unknown[])
            .filter(
              (s): s is { label: unknown; value: unknown } =>
                Boolean(s && typeof s === 'object' && 'label' in s && 'value' in s),
            )
            .map((s) => ({
              label: cleanString(s.label, 80),
              value: cleanString(s.value, 200),
            }))
            .filter((s) => s.label && s.value)
            .slice(0, 20)
        : [{ label: 'Architecture', value: 'KLYRO Unified Cloud & Edge API' }],
      industries:
        Array.isArray(body.industries) && body.industries.length > 0
          ? body.industries.map((i: unknown) => cleanString(i, 80)).filter(Boolean).slice(0, 10)
          : ['Corporate Offices'],
      businessModels:
        Array.isArray(body.businessModels) && body.businessModels.length > 0
          ? body.businessModels.map((b: unknown) => cleanString(b, 80)).filter(Boolean).slice(0, 10)
          : ['Direct hardware sales', 'Hardware and software bundles'],
      visualVariant: resolvedVariant,
    };

    store.products.unshift(newProduct);
    saveStore(store);
    res.status(201).json(newProduct);
  });

  app.patch('/api/v1/products/:id', requireAdmin, (req, res) => {
    const store = ensureStore();
    const index = store.products.findIndex((p) => p.id === req.params.id);
    if (index === -1) {
      res.status(404).json({ error: 'Product not found.' });
      return;
    }
    const existing = store.products[index];
    const body = req.body ?? {};
    const status = body.status;
    const targetLaunch = cleanString(body.targetLaunch, 60);
    const summary = cleanString(body.summary, 600);
    const tagline = cleanString(body.tagline, 180);
    const categorySlug = cleanString(body.categorySlug, 100);
    const categoryObj = categorySlug
      ? store.categories.find((c) => c.slug === categorySlug)
      : undefined;

    const updated: Product = {
      ...existing,
      status: VALID_STATUSES.includes(status) ? status : existing.status,
      targetLaunch: targetLaunch || existing.targetLaunch,
      summary: summary || existing.summary,
      tagline: tagline || existing.tagline,
      categorySlug: categoryObj ? categoryObj.slug : existing.categorySlug,
      categoryName: categoryObj ? categoryObj.name : existing.categoryName,
    };

    store.products[index] = updated;
    saveStore(store);
    res.json(updated);
  });

  app.delete('/api/v1/products/:id', requireAdmin, (req, res) => {
    const store = ensureStore();
    const product = store.products.find((p) => p.id === req.params.id);
    if (!product) {
      res.status(404).json({ error: 'Product not found.' });
      return;
    }
    if (product.slug === 'klyro-nexus') {
      res.status(400).json({ error: 'Flagship KLYRO NEXUS cannot be deleted.' });
      return;
    }
    store.products = store.products.filter((p) => p.id !== req.params.id);
    saveStore(store);
    res.json({ deleted: true, id: req.params.id });
  });

  // Enquiries & Lead Management
  app.get('/api/v1/enquiries', requireAdmin, (_req, res) => {
    const store = ensureStore();
    res.json(store.enquiries);
  });

  app.post('/api/v1/enquiries', publicSubmitLimiter, (req, res) => {
    const body = req.body ?? {};
    const organization = cleanString(body.organization, 160);
    const contactName = cleanString(body.contactName, 120);
    const email = cleanString(body.email, 254);
    const phone = cleanString(body.phone, 40);
    const industry = cleanString(body.industry, 100);
    const productInterest = cleanString(body.productInterest, 120);
    const message = cleanString(body.message, 2500);
    const rawType = cleanString(body.type, 40);

    if (!organization || !contactName || !email || !isValidEmail(email)) {
      res.status(400).json({
        error: 'Please provide organization, contact name, and a valid business email.',
      });
      return;
    }

    const type: EnquiryType = VALID_ENQUIRY_TYPES.includes(rawType as EnquiryType)
      ? (rawType as EnquiryType)
      : 'Product Information';

    const store = ensureStore();
    const enquiry: Enquiry = {
      id: makeId('enq'),
      type,
      organization,
      contactName,
      email,
      phone: phone || 'Not provided',
      industry: industry || 'Corporate Offices',
      productInterest: productInterest || 'KLYRO NEXUS',
      message,
      status: 'New',
      createdAt: new Date().toISOString(),
    };

    store.enquiries.unshift(enquiry);
    saveStore(store);
    res.status(201).json({
      id: enquiry.id,
      type: enquiry.type,
      status: enquiry.status,
      createdAt: enquiry.createdAt,
    });
  });

  app.patch('/api/v1/enquiries/:id', requireAdmin, (req, res) => {
    const store = ensureStore();
    const index = store.enquiries.findIndex((e) => e.id === req.params.id);
    if (index === -1) {
      res.status(404).json({ error: 'Enquiry not found.' });
      return;
    }
    const { status } = req.body ?? {};
    if (!VALID_LEAD_STATUSES.includes(status)) {
      res.status(400).json({ error: 'Invalid lead status.' });
      return;
    }
    store.enquiries[index] = { ...store.enquiries[index], status };
    saveStore(store);
    res.json(store.enquiries[index]);
  });

  // Demo Bookings
  app.get('/api/v1/demos', requireAdmin, (_req, res) => {
    const store = ensureStore();
    res.json(store.demos);
  });

  app.post('/api/v1/demos', publicSubmitLimiter, (req, res) => {
    const body = req.body ?? {};
    const organization = cleanString(body.organization, 160);
    const contactName = cleanString(body.contactName, 120);
    const email = cleanString(body.email, 254);
    const preferredDate = cleanString(body.preferredDate, 40);
    const branchCount = cleanString(body.branchCount, 60);
    const focusProduct = cleanString(body.focusProduct, 120);
    const notes = cleanString(body.notes, 2000);

    if (!organization || !contactName || !email || !isValidEmail(email)) {
      res.status(400).json({ error: 'Organization, contact name, and valid email are required.' });
      return;
    }

    const store = ensureStore();
    const booking: DemoBooking = {
      id: makeId('demo'),
      organization,
      contactName,
      email,
      preferredDate: preferredDate || 'Flexible',
      branchCount: branchCount || '1 Location',
      focusProduct: focusProduct || 'KLYRO NEXUS',
      notes,
      status: 'Pending Confirmation',
      createdAt: new Date().toISOString(),
    };

    store.demos.unshift(booking);
    saveStore(store);
    res.status(201).json({
      id: booking.id,
      status: booking.status,
      createdAt: booking.createdAt,
    });
  });

  app.patch('/api/v1/demos/:id', requireAdmin, (req, res) => {
    const store = ensureStore();
    const index = store.demos.findIndex((d) => d.id === req.params.id);
    if (index === -1) {
      res.status(404).json({ error: 'Demo booking not found.' });
      return;
    }
    const { status } = req.body ?? {};
    if (!VALID_DEMO_STATUSES.includes(status)) {
      res.status(400).json({ error: 'Invalid demo booking status.' });
      return;
    }
    store.demos[index] = { ...store.demos[index], status };
    saveStore(store);
    res.json(store.demos[index]);
  });

  // Blog & Innovation Updates
  app.get('/api/v1/updates', (_req, res) => {
    const store = ensureStore();
    res.json(store.updates);
  });

  app.post('/api/v1/updates', requireAdmin, (req, res) => {
    const body = req.body ?? {};
    const title = cleanString(body.title, 180);
    const summary = cleanString(body.summary, 600);
    const content = cleanString(body.content, 6000);
    const author = cleanString(body.author, 100);
    const rawCategory = cleanString(body.category, 60);

    if (!title || !summary) {
      res.status(400).json({ error: 'Title and summary are required.' });
      return;
    }
    const baseSlug = slugify(title);
    if (!baseSlug) {
      res.status(400).json({ error: 'Title must include alphanumeric characters.' });
      return;
    }

    const store = ensureStore();
    const uniqueSlug = store.updates.some((u) => u.slug === baseSlug)
      ? `${baseSlug}-${crypto.randomUUID().slice(0, 4)}`
      : baseSlug;

    const category: LabUpdate['category'] = VALID_UPDATE_CATEGORIES.includes(
      rawCategory as LabUpdate['category'],
    )
      ? (rawCategory as LabUpdate['category'])
      : 'Launch Announcement';

    const newUpdate: LabUpdate = {
      id: makeId('upd'),
      slug: uniqueSlug,
      title,
      category,
      publishedAt: new Date().toISOString().slice(0, 10),
      summary,
      content: content || summary,
      author: author || 'KLYRO Editorial Desk',
      readTime: '3 min read',
    };
    store.updates.unshift(newUpdate);
    saveStore(store);
    res.status(201).json(newUpdate);
  });

  // Customer Support Tickets
  app.get('/api/v1/support', requireAdmin, (_req, res) => {
    const store = ensureStore();
    res.json(store.tickets);
  });

  app.post('/api/v1/support', publicSubmitLimiter, (req, res) => {
    const body = req.body ?? {};
    const organization = cleanString(body.organization, 160);
    const email = cleanString(body.email, 254);
    const rawTopic = cleanString(body.topic, 60);
    const subject = cleanString(body.subject, 200);
    const message = cleanString(body.message, 3000);

    if (!organization || !email || !isValidEmail(email) || !subject || !message) {
      res.status(400).json({ error: 'Please complete all support request fields.' });
      return;
    }

    const topic: SupportTicket['topic'] = VALID_SUPPORT_TOPICS.includes(
      rawTopic as SupportTicket['topic'],
    )
      ? (rawTopic as SupportTicket['topic'])
      : 'Deployment Guidance';

    const store = ensureStore();
    const ticket: SupportTicket = {
      id: makeId('tkt'),
      organization,
      email,
      topic,
      subject,
      message,
      status: 'Open',
      createdAt: new Date().toISOString(),
    };
    store.tickets.unshift(ticket);
    saveStore(store);
    res.status(201).json({
      id: ticket.id,
      status: ticket.status,
      createdAt: ticket.createdAt,
    });
  });

  app.patch('/api/v1/support/:id', requireAdmin, (req, res) => {
    const store = ensureStore();
    const index = store.tickets.findIndex((t) => t.id === req.params.id);
    if (index === -1) {
      res.status(404).json({ error: 'Ticket not found.' });
      return;
    }
    const { status } = req.body ?? {};
    if (!VALID_TICKET_STATUSES.includes(status)) {
      res.status(400).json({ error: 'Invalid ticket status.' });
      return;
    }
    store.tickets[index] = { ...store.tickets[index], status };
    saveStore(store);
    res.json(store.tickets[index]);
  });

  // Hardware-Software Connectivity API Demonstration Endpoint
  app.post('/api/v1/nexus/checkin', publicSubmitLimiter, (req, res) => {
    const body = req.body ?? {};
    const employeeId = cleanString(body.employeeId, 60);
    const employeeName = cleanString(body.employeeName, 120);
    const branch = cleanString(body.branch, 120);
    const action = body.action;

    if (!employeeId || !employeeName || !branch || (action !== 'CHECK_IN' && action !== 'CHECK_OUT')) {
      res.status(400).json({
        error: 'employeeId, employeeName, branch, and action (CHECK_IN or CHECK_OUT) are required.',
      });
      return;
    }

    res.json({
      accepted: true,
      terminalId: 'NX-ENT-01',
      branch,
      employeeId,
      employeeName,
      action,
      recordedAt: new Date().toISOString(),
      latencyMs: 142,
    });
  });

  // Guarantee unknown /api/* routes return JSON 404 before SPA fallback
  app.all('/api/*', (_req, res) => {
    res.status(404).json({ error: 'API endpoint not found.' });
  });

  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(
      express.static(distDir, {
        maxAge: '7d',
        setHeaders: (res, filePath) => {
          if (path.basename(filePath) === 'index.html') {
            res.setHeader('Cache-Control', 'no-cache');
          }
        },
      }),
    );
    app.get('*', (_req, res) => {
      res.setHeader('Cache-Control', 'no-cache');
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  // Handle malformed JSON bodies & unexpected errors cleanly
  app.use((err: unknown, _req: Request, res: Response, next: NextFunction) => {
    if (err instanceof SyntaxError && 'status' in err && (err as { status?: number }).status === 400) {
      res.status(400).json({ error: 'Invalid JSON request body.' });
      return;
    }
    if (res.headersSent) {
      next(err);
      return;
    }
    console.error('Unhandled server error:', err);
    res.status(500).json({ error: 'Internal server error.' });
  });

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`KLYRO platform listening on http://localhost:${PORT}`);
  });
}

startServer();
