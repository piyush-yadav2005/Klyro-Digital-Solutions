import express from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { initialSeedData } from './server/seedData.ts';
import type {
  DemoBooking,
  DevelopmentStatus,
  Enquiry,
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

function ensureStore(): StoreData {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  if (!fs.existsSync(STORE_PATH)) {
    fs.writeFileSync(STORE_PATH, JSON.stringify(initialSeedData, null, 2), 'utf-8');
    return structuredClone(initialSeedData);
  }
  try {
    const raw = fs.readFileSync(STORE_PATH, 'utf-8');
    return JSON.parse(raw) as StoreData;
  } catch {
    fs.writeFileSync(STORE_PATH, JSON.stringify(initialSeedData, null, 2), 'utf-8');
    return structuredClone(initialSeedData);
  }
}

function saveStore(data: StoreData): void {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  fs.writeFileSync(STORE_PATH, JSON.stringify(data, null, 2), 'utf-8');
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

function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

async function startServer() {
  const app = express();
  const PORT = Number(process.env.PORT) || 3000;

  app.use(express.json({ limit: '1mb' }));

  // Health & API readiness
  app.get('/api/v1/health', (_req, res) => {
    res.json({
      status: 'operational',
      service: 'klyro-platform-api',
      version: '1.0',
      timestamp: new Date().toISOString(),
    });
  });

  // Full store bootstrap
  app.get('/api/v1/store', (_req, res) => {
    const store = ensureStore();
    res.json(store);
  });

  // Categories
  app.get('/api/v1/categories', (_req, res) => {
    const store = ensureStore();
    res.json(store.categories);
  });

  app.post('/api/v1/categories', (req, res) => {
    const { name, tier, summary, capabilities, iconName } = req.body ?? {};
    if (!name || typeof name !== 'string' || !summary || typeof summary !== 'string') {
      res.status(400).json({ error: 'Category name and summary are required.' });
      return;
    }
    const store = ensureStore();
    const slug = slugify(name);
    if (store.categories.some((c) => c.slug === slug)) {
      res.status(409).json({ error: 'A category with this name already exists.' });
      return;
    }
    const newCategory: ProductCategory = {
      id: `cat-${Date.now()}`,
      slug,
      name: name.trim(),
      tier: tier === 'initial' ? 'initial' : 'future',
      summary: summary.trim(),
      capabilities: Array.isArray(capabilities)
        ? capabilities.map((item) => String(item).trim()).filter(Boolean)
        : [],
      iconName: typeof iconName === 'string' && iconName ? iconName : 'Cpu',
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

  app.post('/api/v1/products', (req, res) => {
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
      visualVariant,
    } = body;

    if (!name || typeof name !== 'string' || !summary || typeof summary !== 'string') {
      res.status(400).json({ error: 'Product name and summary are required.' });
      return;
    }

    const store = ensureStore();
    const categoryObj =
      store.categories.find((c) => c.slug === categorySlug) ?? store.categories[0];
    const baseSlug = slugify(name);
    const uniqueSlug = store.products.some((p) => p.slug === baseSlug)
      ? `${baseSlug}-${Date.now().toString().slice(-4)}`
      : baseSlug;

    const newProduct: Product = {
      id: `prod-${Date.now()}`,
      slug: uniqueSlug,
      name: name.trim(),
      tagline:
        typeof tagline === 'string' && tagline.trim()
          ? tagline.trim()
          : 'Connected KLYRO hardware device.',
      categorySlug: categoryObj.slug,
      categoryName: categoryObj.name,
      status: VALID_STATUSES.includes(status) ? status : 'Concept Stage',
      targetLaunch:
        typeof targetLaunch === 'string' && targetLaunch.trim()
          ? targetLaunch.trim()
          : '2027 Roadmap',
      summary: summary.trim(),
      description:
        typeof description === 'string' && description.trim()
          ? description.trim()
          : summary.trim(),
      highlights: Array.isArray(highlights)
        ? highlights.map((h) => String(h).trim()).filter(Boolean)
        : [],
      specs: Array.isArray(specs)
        ? specs
            .filter((s) => s && s.label && s.value)
            .map((s) => ({ label: String(s.label).trim(), value: String(s.value).trim() }))
        : [{ label: 'Architecture', value: 'KLYRO Unified Cloud & Edge API' }],
      industries: Array.isArray(industries) && industries.length > 0
        ? industries.map((i) => String(i).trim()).filter(Boolean)
        : ['Corporate Offices'],
      businessModels: Array.isArray(businessModels) && businessModels.length > 0
        ? businessModels.map((b) => String(b).trim()).filter(Boolean)
        : ['Direct hardware sales', 'Hardware and software bundles'],
      visualVariant:
        typeof visualVariant === 'string' && visualVariant
          ? (visualVariant as Product['visualVariant'])
          : 'workplace-hub',
    };

    store.products.unshift(newProduct);
    saveStore(store);
    res.status(201).json(newProduct);
  });

  app.patch('/api/v1/products/:id', (req, res) => {
    const store = ensureStore();
    const index = store.products.findIndex((p) => p.id === req.params.id);
    if (index === -1) {
      res.status(404).json({ error: 'Product not found.' });
      return;
    }
    const existing = store.products[index];
    const { status, targetLaunch, summary, tagline, categorySlug } = req.body ?? {};
    const categoryObj = categorySlug
      ? store.categories.find((c) => c.slug === categorySlug)
      : undefined;

    const updated: Product = {
      ...existing,
      status: VALID_STATUSES.includes(status) ? status : existing.status,
      targetLaunch:
        typeof targetLaunch === 'string' && targetLaunch.trim()
          ? targetLaunch.trim()
          : existing.targetLaunch,
      summary:
        typeof summary === 'string' && summary.trim() ? summary.trim() : existing.summary,
      tagline:
        typeof tagline === 'string' && tagline.trim() ? tagline.trim() : existing.tagline,
      categorySlug: categoryObj ? categoryObj.slug : existing.categorySlug,
      categoryName: categoryObj ? categoryObj.name : existing.categoryName,
    };

    store.products[index] = updated;
    saveStore(store);
    res.json(updated);
  });

  app.delete('/api/v1/products/:id', (req, res) => {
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
  app.get('/api/v1/enquiries', (_req, res) => {
    const store = ensureStore();
    res.json(store.enquiries);
  });

  app.post('/api/v1/enquiries', (req, res) => {
    const { type, organization, contactName, email, phone, industry, productInterest, message } =
      req.body ?? {};

    if (
      !organization ||
      !contactName ||
      !email ||
      typeof email !== 'string' ||
      !isValidEmail(email.trim())
    ) {
      res.status(400).json({
        error: 'Please provide organization, contact name, and a valid business email.',
      });
      return;
    }

    const store = ensureStore();
    const enquiry: Enquiry = {
      id: `enq-${Date.now().toString().slice(-5)}`,
      type: type || 'Product Information',
      organization: String(organization).trim(),
      contactName: String(contactName).trim(),
      email: email.trim(),
      phone: phone ? String(phone).trim() : 'Not provided',
      industry: industry ? String(industry).trim() : 'Corporate Offices',
      productInterest: productInterest ? String(productInterest).trim() : 'KLYRO NEXUS',
      message: message ? String(message).trim() : '',
      status: 'New',
      createdAt: new Date().toISOString(),
    };

    store.enquiries.unshift(enquiry);
    saveStore(store);
    res.status(201).json(enquiry);
  });

  app.patch('/api/v1/enquiries/:id', (req, res) => {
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
  app.get('/api/v1/demos', (_req, res) => {
    const store = ensureStore();
    res.json(store.demos);
  });

  app.post('/api/v1/demos', (req, res) => {
    const { organization, contactName, email, preferredDate, branchCount, focusProduct, notes } =
      req.body ?? {};

    if (!organization || !contactName || !email || !isValidEmail(String(email).trim())) {
      res.status(400).json({ error: 'Organization, contact name, and valid email are required.' });
      return;
    }

    const store = ensureStore();
    const booking: DemoBooking = {
      id: `demo-${Date.now().toString().slice(-5)}`,
      organization: String(organization).trim(),
      contactName: String(contactName).trim(),
      email: String(email).trim(),
      preferredDate: preferredDate ? String(preferredDate).trim() : 'Flexible',
      branchCount: branchCount ? String(branchCount).trim() : '1 Location',
      focusProduct: focusProduct ? String(focusProduct).trim() : 'KLYRO NEXUS',
      notes: notes ? String(notes).trim() : '',
      status: 'Pending Confirmation',
      createdAt: new Date().toISOString(),
    };

    store.demos.unshift(booking);
    saveStore(store);
    res.status(201).json(booking);
  });

  app.patch('/api/v1/demos/:id', (req, res) => {
    const store = ensureStore();
    const index = store.demos.findIndex((d) => d.id === req.params.id);
    if (index === -1) {
      res.status(404).json({ error: 'Demo booking not found.' });
      return;
    }
    const { status } = req.body ?? {};
    if (!['Pending Confirmation', 'Scheduled', 'Completed'].includes(status)) {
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

  app.post('/api/v1/updates', (req, res) => {
    const { title, category, summary, content, author } = req.body ?? {};
    if (!title || !summary) {
      res.status(400).json({ error: 'Title and summary are required.' });
      return;
    }
    const store = ensureStore();
    const newUpdate: LabUpdate = {
      id: `upd-${Date.now().toString().slice(-5)}`,
      slug: slugify(String(title)),
      title: String(title).trim(),
      category: category || 'Launch Announcement',
      publishedAt: new Date().toISOString().slice(0, 10),
      summary: String(summary).trim(),
      content: content ? String(content).trim() : String(summary).trim(),
      author: author ? String(author).trim() : 'KLYRO Editorial Desk',
      readTime: '3 min read',
    };
    store.updates.unshift(newUpdate);
    saveStore(store);
    res.status(201).json(newUpdate);
  });

  // Customer Support Tickets
  app.get('/api/v1/support', (_req, res) => {
    const store = ensureStore();
    res.json(store.tickets);
  });

  app.post('/api/v1/support', (req, res) => {
    const { organization, email, topic, subject, message } = req.body ?? {};
    if (!organization || !email || !isValidEmail(String(email).trim()) || !subject || !message) {
      res.status(400).json({ error: 'Please complete all support request fields.' });
      return;
    }
    const store = ensureStore();
    const ticket: SupportTicket = {
      id: `tkt-${Date.now().toString().slice(-5)}`,
      organization: String(organization).trim(),
      email: String(email).trim(),
      topic: topic || 'Deployment Guidance',
      subject: String(subject).trim(),
      message: String(message).trim(),
      status: 'Open',
      createdAt: new Date().toISOString(),
    };
    store.tickets.unshift(ticket);
    saveStore(store);
    res.status(201).json(ticket);
  });

  app.patch('/api/v1/support/:id', (req, res) => {
    const store = ensureStore();
    const index = store.tickets.findIndex((t) => t.id === req.params.id);
    if (index === -1) {
      res.status(404).json({ error: 'Ticket not found.' });
      return;
    }
    const { status } = req.body ?? {};
    if (!['Open', 'In Review', 'Resolved'].includes(status)) {
      res.status(400).json({ error: 'Invalid ticket status.' });
      return;
    }
    store.tickets[index] = { ...store.tickets[index], status };
    saveStore(store);
    res.json(store.tickets[index]);
  });

  // Hardware-Software Connectivity API Demonstration Endpoint
  app.post('/api/v1/nexus/checkin', (req, res) => {
    const { employeeId, employeeName, branch, action } = req.body ?? {};
    res.json({
      accepted: true,
      terminalId: 'NX-ENT-01',
      branch: branch || 'Bengaluru HQ',
      employeeId: employeeId || 'KLY-1042',
      employeeName: employeeName || 'Ananya Sharma',
      action: action === 'CHECK_OUT' ? 'CHECK_OUT' : 'CHECK_IN',
      recordedAt: new Date().toISOString(),
      latencyMs: 142,
    });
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
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`KLYRO platform listening on http://localhost:${PORT}`);
  });
}

startServer();
