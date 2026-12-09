import { useCallback, useEffect, useRef, useState, type FormEvent } from 'react';
import {
  Boxes,
  CalendarClock,
  Eye,
  FolderPlus,
  Inbox,
  KeyRound,
  LifeBuoy,
  Lock,
  LogOut,
  Newspaper,
  Plus,
  ShieldCheck,
  Trash2,
  X,
} from 'lucide-react';
import type {
  DevelopmentStatus,
  HardwareVisualVariant,
  LeadStatus,
  Product,
  StoreData,
} from '../types/klyro';
import { StatusIndicator } from '../components/StatusIndicator';
import { HardwareVisual } from '../components/HardwareVisual';
import {
  AuroraField,
  ChartChip,
  GridCurtain,
  SpectrumRule,
} from '../components/Ambient';
import { SPECTRUM_GRADIENT_TEXT, TONES, type ToneKey } from '../theme/tones';

interface AdminPageProps {
  store: StoreData;
  adminToken: string | null;
  onAdminTokenChange: (token: string | null) => void;
  onRefresh: () => Promise<void>;
  onNavigate: (path: string) => void;
}

type AdminSection =
  | 'products'
  | 'categories'
  | 'enquiries'
  | 'demos'
  | 'updates'
  | 'tickets';

type AuthMode = 'env' | 'claimed' | 'unclaimed';

const DEV_STATUSES: DevelopmentStatus[] = [
  'Concept Stage',
  'Under Development',
  'Coming Soon',
  'Available',
  'Discontinued',
];

const LEAD_STATUSES: LeadStatus[] = ['New', 'Contacted', 'Qualified', 'Proposal Sent'];

const INPUT_CLASS =
  'px-3.5 py-2 text-sm rounded-xl border border-[#E2E2DF] bg-[#F7F7F5] text-[#111113] placeholder:text-zinc-400 focus:outline-none focus:ring-2 focus:ring-[#1D4ED8] focus:bg-white transition-colors';

const SELECT_INLINE_CLASS =
  'text-xs border border-[#E2E2DF] rounded-lg px-2.5 py-1.5 bg-[#F7F7F5] text-[#111113] focus:outline-none focus:ring-2 focus:ring-[#1D4ED8] focus:bg-white';

export function AdminPage({
  store,
  adminToken,
  onAdminTokenChange,
  onRefresh,
  onNavigate,
}: AdminPageProps) {
  const [section, setSection] = useState<AdminSection>('products');
  const [feedback, setFeedback] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [previewProduct, setPreviewProduct] = useState<Product | null>(null);
  const [submitting, setSubmitting] = useState(false);

  // Admin Auth & Private Store State (token kept strictly in React memory)
  const [authChecking, setAuthChecking] = useState(true);
  const [authMode, setAuthMode] = useState<AuthMode>('claimed');
  const [passcodeInput, setPasscodeInput] = useState('');
  const [confirmPasscodeInput, setConfirmPasscodeInput] = useState('');
  const [authSubmitting, setAuthSubmitting] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);
  const [adminStore, setAdminStore] = useState<StoreData | null>(null);
  const [loadingAdminStore, setLoadingAdminStore] = useState(false);

  // Add product state
  const [prodName, setProdName] = useState('');
  const [prodTagline, setProdTagline] = useState('');
  const [prodCat, setProdCat] = useState(store.categories[0]?.slug ?? '');
  const [prodStatus, setProdStatus] = useState<DevelopmentStatus>('Concept Stage');
  const [prodLaunch, setProdLaunch] = useState('2027 Roadmap');
  const [prodSummary, setProdSummary] = useState('');
  const [prodVariant, setProdVariant] = useState<HardwareVisualVariant>('workplace-hub');

  // Add category state
  const [catName, setCatName] = useState('');
  const [catTier, setCatTier] = useState<'initial' | 'future'>('future');
  const [catSummary, setCatSummary] = useState('');
  const [catCapabilities, setCatCapabilities] = useState('');

  // Add update state
  const [updTitle, setUpdTitle] = useState('');
  const [updCat, setUpdCat] = useState<
    'Hardware Experiment' | 'Technology Research' | 'Launch Announcement' | 'IoT Exploration'
  >('Launch Announcement');
  const [updSummary, setUpdSummary] = useState('');
  const [updContent, setUpdContent] = useState('');

  const notifyTimerRef = useRef<number | null>(null);
  const modalCloseBtnRef = useRef<HTMLButtonElement | null>(null);
  const lastFocusedRef = useRef<HTMLElement | null>(null);

  const activeStore = adminStore ?? store;

  useEffect(() => {
    return () => {
      if (notifyTimerRef.current !== null) {
        window.clearTimeout(notifyTimerRef.current);
      }
    };
  }, []);

  function notify(msg: string) {
    setErrorMsg(null);
    setFeedback(msg);
    if (notifyTimerRef.current !== null) {
      window.clearTimeout(notifyTimerRef.current);
    }
    notifyTimerRef.current = window.setTimeout(() => {
      setFeedback(null);
      notifyTimerRef.current = null;
    }, 3500);
  }

  const checkAuthStatus = useCallback(async () => {
    setAuthChecking(true);
    try {
      const headers: HeadersInit = adminToken
        ? { Authorization: `Bearer ${adminToken}` }
        : {};
      const res = await fetch('/api/v1/admin/status', { headers });
      if (!res.ok) {
        throw new Error('Unable to verify admin status.');
      }
      const data = (await res.json()) as {
        configured: boolean;
        mode: AuthMode;
        authenticated: boolean;
      };
      setAuthMode(data.mode);
      if (adminToken && !data.authenticated) {
        onAdminTokenChange(null);
        setAdminStore(null);
      }
    } catch {
      setAuthError('Unable to reach KLYRO admin authentication endpoint.');
    } finally {
      setAuthChecking(false);
    }
  }, [adminToken, onAdminTokenChange]);

  const fetchAdminStore = useCallback(async () => {
    if (!adminToken) {
      setAdminStore(null);
      return;
    }
    setLoadingAdminStore(true);
    try {
      const res = await fetch('/api/v1/admin/store', {
        headers: { Authorization: `Bearer ${adminToken}` },
      });
      if (res.status === 401) {
        onAdminTokenChange(null);
        setAdminStore(null);
        setAuthError('Your admin session has expired. Please sign in again.');
        return;
      }
      if (!res.ok) {
        setErrorMsg('Failed to load operational store records.');
        return;
      }
      const data = (await res.json()) as StoreData;
      setAdminStore(data);
      if (!prodCat && data.categories.length > 0) {
        setProdCat(data.categories[0].slug);
      }
    } catch {
      setErrorMsg('Network error loading operational records.');
    } finally {
      setLoadingAdminStore(false);
    }
  }, [adminToken, onAdminTokenChange, prodCat]);

  useEffect(() => {
    checkAuthStatus();
  }, [checkAuthStatus]);

  useEffect(() => {
    if (adminToken) {
      fetchAdminStore();
    } else {
      setAdminStore(null);
    }
  }, [adminToken, fetchAdminStore]);

  // Modal Escape key + focus restoration
  useEffect(() => {
    if (!previewProduct) {
      if (lastFocusedRef.current) {
        lastFocusedRef.current.focus();
        lastFocusedRef.current = null;
      }
      return;
    }
    lastFocusedRef.current =
      document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const focusTimer = window.setTimeout(() => {
      modalCloseBtnRef.current?.focus();
    }, 20);

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setPreviewProduct(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.clearTimeout(focusTimer);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [previewProduct]);

  async function refreshAll() {
    await Promise.all([fetchAdminStore(), onRefresh()]);
  }

  function handleUnauthorized(): void {
    onAdminTokenChange(null);
    setAdminStore(null);
    setAuthError('Your admin session expired. Please sign in again.');
  }

  async function handleSetupPasscode(e: FormEvent) {
    e.preventDefault();
    if (authSubmitting) return;
    setAuthError(null);
    if (passcodeInput.trim().length < 8) {
      setAuthError('Passcode must be at least 8 characters.');
      return;
    }
    if (passcodeInput !== confirmPasscodeInput) {
      setAuthError('Passcodes do not match.');
      return;
    }
    setAuthSubmitting(true);
    try {
      const res = await fetch('/api/v1/admin/setup', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ passcode: passcodeInput.trim() }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setAuthError(data.error || 'Could not configure admin passcode.');
        if (res.status === 409) {
          await checkAuthStatus();
        }
        return;
      }
      setPasscodeInput('');
      setConfirmPasscodeInput('');
      setAuthMode('claimed');
      onAdminTokenChange(data.token);
    } catch {
      setAuthError('Network error while setting up admin access.');
    } finally {
      setAuthSubmitting(false);
    }
  }

  async function handleLogin(e: FormEvent) {
    e.preventDefault();
    if (authSubmitting || !passcodeInput.trim()) return;
    setAuthError(null);
    setAuthSubmitting(true);
    try {
      const res = await fetch('/api/v1/admin/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ passcode: passcodeInput.trim() }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setAuthError(data.error || 'Invalid admin passcode.');
        if (res.status === 409) {
          await checkAuthStatus();
        }
        return;
      }
      setPasscodeInput('');
      onAdminTokenChange(data.token);
    } catch {
      setAuthError('Network error while signing in.');
    } finally {
      setAuthSubmitting(false);
    }
  }

  async function handleLogout() {
    const token = adminToken;
    onAdminTokenChange(null);
    setAdminStore(null);
    if (!token) return;
    try {
      await fetch('/api/v1/admin/logout', {
        method: 'POST',
        headers: { Authorization: `Bearer ${token}` },
      });
    } catch {
      // Local token is already cleared.
    }
  }

  function handlePreviewDraft() {
    const categoryName =
      activeStore.categories.find((c) => c.slug === prodCat)?.name ?? 'Smart Hardware';
    setPreviewProduct({
      id: 'preview-draft',
      slug: 'preview-draft',
      name: prodName.trim() || 'Untitled Hardware Concept',
      tagline: prodTagline.trim() || 'Connected KLYRO hardware device.',
      categorySlug: prodCat,
      categoryName,
      status: prodStatus,
      targetLaunch: prodLaunch.trim() || '2027 Roadmap',
      summary:
        prodSummary.trim() ||
        'Draft hardware specification previewing how this device appears inside the public KLYRO catalogue.',
      description: prodSummary.trim(),
      highlights: ['KLYRO Cloud API Ready', 'Enterprise Telemetry Sync'],
      specs: [{ label: 'Architecture', value: 'KLYRO Unified Cloud & Edge API' }],
      industries: ['Corporate Offices'],
      businessModels: ['Direct hardware sales', 'Device subscriptions'],
      visualVariant: prodVariant,
    });
  }

  async function handleCreateProduct(e: FormEvent) {
    e.preventDefault();
    if (!adminToken || submitting) return;
    setErrorMsg(null);
    setSubmitting(true);
    try {
      const res = await fetch('/api/v1/products', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${adminToken}`,
        },
        body: JSON.stringify({
          name: prodName,
          tagline: prodTagline,
          categorySlug: prodCat,
          status: prodStatus,
          targetLaunch: prodLaunch,
          summary: prodSummary,
          visualVariant: prodVariant,
        }),
      });
      if (res.status === 401) {
        handleUnauthorized();
        return;
      }
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setErrorMsg(data.error || 'Could not create product.');
        return;
      }
      setProdName('');
      setProdTagline('');
      setProdSummary('');
      await refreshAll();
      notify(`Added "${data.name}" to the KLYRO catalogue.`);
    } catch {
      setErrorMsg('Network error while creating product.');
    } finally {
      setSubmitting(false);
    }
  }

  async function handleUpdateProductStatus(id: string, status: DevelopmentStatus) {
    if (!adminToken || submitting) return;
    setErrorMsg(null);
    setSubmitting(true);
    try {
      const res = await fetch(`/api/v1/products/${id}`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${adminToken}`,
        },
        body: JSON.stringify({ status }),
      });
      if (res.status === 401) {
        handleUnauthorized();
        return;
      }
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setErrorMsg(data.error || 'Could not update product status.');
        return;
      }
      await refreshAll();
      notify('Updated product development status.');
    } catch {
      setErrorMsg('Network error while updating product status.');
    } finally {
      setSubmitting(false);
    }
  }

  async function handleDeleteProduct(id: string) {
    if (!adminToken || submitting) return;
    setErrorMsg(null);
    setSubmitting(true);
    try {
      const res = await fetch(`/api/v1/products/${id}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${adminToken}` },
      });
      if (res.status === 401) {
        handleUnauthorized();
        return;
      }
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setErrorMsg(data.error || 'Unable to delete product.');
        return;
      }
      await refreshAll();
      notify('Removed product from catalogue.');
    } catch {
      setErrorMsg('Network error while deleting product.');
    } finally {
      setSubmitting(false);
    }
  }

  async function handleCreateCategory(e: FormEvent) {
    e.preventDefault();
    if (!adminToken || submitting) return;
    setErrorMsg(null);
    setSubmitting(true);
    try {
      const res = await fetch('/api/v1/categories', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${adminToken}`,
        },
        body: JSON.stringify({
          name: catName,
          tier: catTier,
          summary: catSummary,
          capabilities: catCapabilities
            .split(',')
            .map((s) => s.trim())
            .filter(Boolean),
        }),
      });
      if (res.status === 401) {
        handleUnauthorized();
        return;
      }
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setErrorMsg(data.error || 'Could not create category.');
        return;
      }
      setCatName('');
      setCatSummary('');
      setCatCapabilities('');
      await refreshAll();
      notify(`Created hardware category "${data.name}".`);
    } catch {
      setErrorMsg('Network error while creating category.');
    } finally {
      setSubmitting(false);
    }
  }

  async function handleLeadStatusChange(id: string, status: LeadStatus) {
    if (!adminToken || submitting) return;
    setErrorMsg(null);
    setSubmitting(true);
    try {
      const res = await fetch(`/api/v1/enquiries/${id}`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${adminToken}`,
        },
        body: JSON.stringify({ status }),
      });
      if (res.status === 401) {
        handleUnauthorized();
        return;
      }
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setErrorMsg(data.error || 'Could not update lead status.');
        return;
      }
      await refreshAll();
      notify('Lead status updated.');
    } catch {
      setErrorMsg('Network error while updating lead status.');
    } finally {
      setSubmitting(false);
    }
  }

  async function handleDemoStatusChange(
    id: string,
    status: 'Pending Confirmation' | 'Scheduled' | 'Completed',
  ) {
    if (!adminToken || submitting) return;
    setErrorMsg(null);
    setSubmitting(true);
    try {
      const res = await fetch(`/api/v1/demos/${id}`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${adminToken}`,
        },
        body: JSON.stringify({ status }),
      });
      if (res.status === 401) {
        handleUnauthorized();
        return;
      }
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setErrorMsg(data.error || 'Could not update demo status.');
        return;
      }
      await refreshAll();
      notify('Demo booking status updated.');
    } catch {
      setErrorMsg('Network error while updating demo status.');
    } finally {
      setSubmitting(false);
    }
  }

  async function handleCreateUpdate(e: FormEvent) {
    e.preventDefault();
    if (!adminToken || submitting) return;
    setErrorMsg(null);
    setSubmitting(true);
    try {
      const res = await fetch('/api/v1/updates', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${adminToken}`,
        },
        body: JSON.stringify({
          title: updTitle,
          category: updCat,
          summary: updSummary,
          content: updContent,
        }),
      });
      if (res.status === 401) {
        handleUnauthorized();
        return;
      }
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setErrorMsg(data.error || 'Failed to publish update.');
        return;
      }
      setUpdTitle('');
      setUpdSummary('');
      setUpdContent('');
      await refreshAll();
      notify(`Published "${data.title}".`);
    } catch {
      setErrorMsg('Network error while publishing update.');
    } finally {
      setSubmitting(false);
    }
  }

  async function handleTicketStatusChange(id: string, status: 'Open' | 'In Review' | 'Resolved') {
    if (!adminToken || submitting) return;
    setErrorMsg(null);
    setSubmitting(true);
    try {
      const res = await fetch(`/api/v1/support/${id}`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${adminToken}`,
        },
        body: JSON.stringify({ status }),
      });
      if (res.status === 401) {
        handleUnauthorized();
        return;
      }
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setErrorMsg(data.error || 'Could not update ticket status.');
        return;
      }
      await refreshAll();
      notify('Support ticket status updated.');
    } catch {
      setErrorMsg('Network error while updating ticket status.');
    } finally {
      setSubmitting(false);
    }
  }

  const navItems: Array<{
    id: AdminSection;
    label: string;
    count: number;
    tone: ToneKey;
    icon: typeof Boxes;
  }> = [
    { id: 'products', label: 'Products', count: activeStore.products.length, tone: 'violet', icon: Boxes },
    { id: 'categories', label: 'Categories', count: activeStore.categories.length, tone: 'sky', icon: FolderPlus },
    { id: 'enquiries', label: 'Enquiries & Leads', count: activeStore.enquiries.length, tone: 'coral', icon: Inbox },
    { id: 'demos', label: 'Demo Bookings', count: activeStore.demos.length, tone: 'amber', icon: CalendarClock },
    { id: 'updates', label: 'Announcements & Blog', count: activeStore.updates.length, tone: 'magenta', icon: Newspaper },
    { id: 'tickets', label: 'Support Tickets', count: activeStore.tickets.length, tone: 'mint', icon: LifeBuoy },
  ];

  // Unauthenticated gate: show First-Run Setup or Passcode Login before rendering protected data
  if (!adminToken) {
    return (
      <div className="bg-[#F7F7F5] text-[#111113]">
        <section className="relative overflow-hidden studio-alabaster-glow py-12 sm:py-16">
          <AuroraField variant="soft" />
          <GridCurtain variant="light" />
          <div className="relative z-10 max-w-md mx-auto px-4 sm:px-6">
            <div className="rounded-2xl border border-[#E2E2DF] bg-[#FFFFFF] p-6 sm:p-8 space-y-6 shadow-sm">
              <div className="flex items-center justify-between">
                <div className="w-10 h-10 rounded-xl bg-[#F5F3FF] border border-[#DDD6FE] text-[#5B21B6] flex items-center justify-center">
                  {authMode === 'unclaimed' ? (
                    <KeyRound className="w-5 h-5" />
                  ) : (
                    <Lock className="w-5 h-5" />
                  )}
                </div>
                <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#5B21B6]">
                  {authMode === 'unclaimed' ? 'First-Run Setup' : 'Restricted Access'}
                </span>
              </div>

              {authChecking ? (
                <div className="py-6 text-center text-xs text-[#52525B]">
                  Checking KLYRO admin security status...
                </div>
              ) : authMode === 'unclaimed' ? (
                <form onSubmit={handleSetupPasscode} className="space-y-4">
                  <div className="space-y-1.5">
                    <h1 className="font-display text-xl font-bold text-[#111113]">
                      Claim Admin Operations Console
                    </h1>
                    <p className="text-xs text-[#52525B] leading-relaxed">
                      Set an administrator passcode to protect KLYRO catalogue updates, customer leads, demo bookings, and support tickets.
                    </p>
                  </div>

                  <div className="space-y-3">
                    <div>
                      <label htmlFor="admin-setup-pass" className="block text-xs font-medium text-[#111113] mb-1">
                        New Admin Passcode (min. 8 characters)
                      </label>
                      <input
                        id="admin-setup-pass"
                        type="password"
                        required
                        minLength={8}
                        value={passcodeInput}
                        onChange={(e) => setPasscodeInput(e.target.value)}
                        placeholder="Enter strong passcode"
                        className={`w-full ${INPUT_CLASS}`}
                      />
                    </div>
                    <div>
                      <label htmlFor="admin-setup-confirm" className="block text-xs font-medium text-[#111113] mb-1">
                        Confirm Passcode
                      </label>
                      <input
                        id="admin-setup-confirm"
                        type="password"
                        required
                        minLength={8}
                        value={confirmPasscodeInput}
                        onChange={(e) => setConfirmPasscodeInput(e.target.value)}
                        placeholder="Re-enter passcode"
                        className={`w-full ${INPUT_CLASS}`}
                      />
                    </div>
                  </div>

                  {authError && (
                    <div role="alert" className="rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-2 text-xs text-rose-700">
                      {authError}
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={authSubmitting}
                    className="w-full py-2.5 rounded-xl bg-[#6D28D9] hover:bg-[#5B21B6] text-white text-xs font-semibold cursor-pointer transition-colors disabled:opacity-60"
                  >
                    {authSubmitting ? 'Saving Passcode...' : 'Set Passcode & Open Console'}
                  </button>
                </form>
              ) : (
                <form onSubmit={handleLogin} className="space-y-4">
                  <div className="space-y-1.5">
                    <h1 className="font-display text-xl font-bold text-[#111113]">
                      KLYRO Admin Sign In
                    </h1>
                    <p className="text-xs text-[#52525B] leading-relaxed">
                      Enter your administrator passcode to manage hardware SKUs, customer enquiries, demo bookings, and support tickets.
                    </p>
                  </div>

                  <div>
                    <label htmlFor="admin-login-pass" className="block text-xs font-medium text-[#111113] mb-1">
                      Administrator Passcode
                    </label>
                    <input
                      id="admin-login-pass"
                      type="password"
                      required
                      value={passcodeInput}
                      onChange={(e) => setPasscodeInput(e.target.value)}
                      placeholder="Enter passcode"
                      className={`w-full ${INPUT_CLASS}`}
                    />
                  </div>

                  {authError && (
                    <div role="alert" className="rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-2 text-xs text-rose-700">
                      {authError}
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={authSubmitting}
                    className="w-full py-2.5 rounded-xl bg-[#1D4ED8] hover:bg-[#1E40AF] text-white text-xs font-semibold cursor-pointer transition-colors disabled:opacity-60"
                  >
                    {authSubmitting ? 'Verifying...' : 'Sign In to Operations Console'}
                  </button>
                </form>
              )}

              <div className="pt-3 border-t border-[#E2E2DF] flex items-center justify-between text-[11px] text-[#52525B]">
                <span className="inline-flex items-center gap-1.5">
                  <ShieldCheck className="w-3.5 h-3.5 text-[#059669]" />
                  <span>Session kept in memory only</span>
                </span>
                <button
                  type="button"
                  onClick={() => onNavigate('/')}
                  className="text-[#1D4ED8] hover:underline cursor-pointer"
                >
                  Return Home
                </button>
              </div>
            </div>
          </div>
        </section>
      </div>
    );
  }

  return (
    <div className="bg-[#F7F7F5] text-[#111113]">
      {/* Console Hero Header */}
      <section className="relative overflow-hidden studio-alabaster-glow py-10 sm:py-12">
        <AuroraField variant="soft" />
        <GridCurtain variant="light" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#5B21B6] font-medium">
                KLYRO Platform · Admin Dashboard
              </div>
              <h1 className="font-display text-2xl sm:text-3xl font-bold tracking-[-0.03em] text-[#111113] mt-1">
                Dynamic Hardware &{' '}
                <span className={SPECTRUM_GRADIENT_TEXT}>Lead Operations Console</span>
              </h1>
            </div>
            <div className="flex flex-wrap items-center gap-2.5 self-start sm:self-auto">
              <button
                type="button"
                onClick={() => onNavigate('/products')}
                className="px-4 py-2 rounded-xl border border-[#E2E2DF] bg-[#FFFFFF] hover:border-[#6D28D9]/50 text-xs font-medium text-[#111113] whitespace-nowrap shrink-0 cursor-pointer transition-colors"
              >
                View Public Catalogue →
              </button>
              <button
                type="button"
                onClick={handleLogout}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-[#E2E2DF] bg-[#FFFFFF] hover:border-rose-300 hover:text-rose-700 text-xs font-medium text-[#52525B] whitespace-nowrap shrink-0 cursor-pointer transition-colors"
              >
                <LogOut className="w-3.5 h-3.5" />
                <span>Sign Out</span>
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            <ChartChip
              label="Hardware SKUs"
              value={`${activeStore.products.length}`}
              delta={`${activeStore.categories.length} Tracks`}
              tone="violet"
              mode="bars"
              data={[2, 3, 4, 5, 6, activeStore.products.length]}
            />
            <ChartChip
              label="Enterprise Leads"
              value={`${activeStore.enquiries.length}`}
              delta="Pipeline"
              tone="coral"
              data={[1, 2, 2, 3, 4, activeStore.enquiries.length]}
            />
            <ChartChip
              label="NEXUS Demos"
              value={`${activeStore.demos.length}`}
              delta="01 Jan 2027"
              tone="amber"
              data={[1, 1, 2, 2, 3, activeStore.demos.length]}
            />
            <ChartChip
              label="Support Tickets"
              value={`${activeStore.tickets.length}`}
              delta="99.9% SLA"
              tone="mint"
              mode="bars"
              data={[3, 2, 2, 1, 2, activeStore.tickets.length]}
            />
          </div>
        </div>
      </section>
      <SpectrumRule />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
        {loadingAdminStore && !adminStore && (
          <div className="mb-4 rounded-xl border border-[#E2E2DF] bg-white px-4 py-3 text-xs text-[#52525B]">
            Loading operational records...
          </div>
        )}
        {feedback && (
          <div
            role="status"
            className="mb-4 rounded-xl border border-[#A7F3D0] bg-[#ECFDF5] px-4 py-2.5 text-xs font-medium text-[#059669]"
          >
            {feedback}
          </div>
        )}
        {errorMsg && (
          <div
            role="alert"
            className="mb-4 rounded-xl border border-rose-200 bg-rose-50 px-4 py-2.5 text-xs font-medium text-rose-700"
          >
            {errorMsg}
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Gradient Console Rail Sidebar */}
          <aside className="relative overflow-hidden lg:col-span-3 rounded-2xl border border-[#E2E2DF] bg-[#FFFFFF] p-3 pl-4 space-y-1">
            <div aria-hidden="true" className="absolute left-0 top-0 bottom-0 w-1.5 spectrum-rail" />
            {navItems.map((item) => {
              const Icon = item.icon;
              const t = TONES[item.tone];
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setSection(item.id)}
                  className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-medium transition-colors cursor-pointer ${
                    section === item.id
                      ? t.solid
                      : 'text-[#52525B] hover:bg-[#F7F7F5] hover:text-[#111113]'
                  }`}
                >
                  <span className="inline-flex items-center gap-2.5">
                    <Icon className="w-4 h-4" />
                    <span>{item.label}</span>
                  </span>
                  <span className="font-mono tabular-nums opacity-85">{item.count}</span>
                </button>
              );
            })}
          </aside>

          {/* Main Workspace */}
          <div className="lg:col-span-9 space-y-6">
          {section === 'products' && (
            <>
              <form
                onSubmit={handleCreateProduct}
                className="rounded-2xl border border-[#E2E2DF] bg-[#FFFFFF] p-6 space-y-4"
              >
                <div className="flex items-center justify-between gap-4">
                  <div className="flex items-center gap-2 text-sm font-display font-semibold text-[#111113]">
                    <Plus className="w-4 h-4 text-[#1D4ED8]" />
                    <span>Add Hardware Product</span>
                  </div>
                  <button
                    type="button"
                    onClick={handlePreviewDraft}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#E2E2DF] text-xs font-medium text-[#1D4ED8] hover:bg-[#EFF6FF] cursor-pointer"
                  >
                    <Eye className="w-3.5 h-3.5" />
                    <span>Preview Draft Card</span>
                  </button>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <input
                    type="text"
                    required
                    value={prodName}
                    onChange={(e) => setProdName(e.target.value)}
                    placeholder="Product Name (e.g. KLYRO EdgeCam)"
                    className={INPUT_CLASS}
                  />
                  <select
                    aria-label="Product Category"
                    value={prodCat}
                    onChange={(e) => setProdCat(e.target.value)}
                    className={INPUT_CLASS}
                  >
                    {activeStore.categories.map((c) => (
                      <option key={c.id} value={c.slug}>
                        {c.name}
                      </option>
                    ))}
                  </select>
                  <select
                    aria-label="Development Status"
                    value={prodStatus}
                    onChange={(e) => setProdStatus(e.target.value as DevelopmentStatus)}
                    className={INPUT_CLASS}
                  >
                    {DEV_STATUSES.map((s) => (
                      <option key={s} value={s}>
                        {s}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <input
                    type="text"
                    value={prodTagline}
                    onChange={(e) => setProdTagline(e.target.value)}
                    placeholder="Short Tagline"
                    className={INPUT_CLASS}
                  />
                  <input
                    type="text"
                    value={prodLaunch}
                    onChange={(e) => setProdLaunch(e.target.value)}
                    placeholder="Target Launch (e.g. Q3 2027)"
                    className={INPUT_CLASS}
                  />
                  <select
                    aria-label="Hardware Visual Style"
                    value={prodVariant}
                    onChange={(e) => setProdVariant(e.target.value as HardwareVisualVariant)}
                    className={INPUT_CLASS}
                  >
                    <option value="workplace-hub">Workplace Terminal Visual</option>
                    <option value="nexus-terminal">Entrance Tablet Visual</option>
                    <option value="qr-gate">QR Gate Scanner Visual</option>
                    <option value="biometric-node">Biometric Node Visual</option>
                    <option value="gps-tracker">GPS Tracker Visual</option>
                    <option value="mobility-beacon">Mobility Console Visual</option>
                    <option value="digital-id">Digital ID Visual</option>
                    <option value="classroom-display">Classroom Display Visual</option>
                    <option value="iot-sensor">Industrial IoT Visual</option>
                    <option value="security-lock">Smart Security Visual</option>
                    <option value="consumer-frame">Consumer Display Visual</option>
                  </select>
                </div>
                <textarea
                  rows={2}
                  required
                  value={prodSummary}
                  onChange={(e) => setProdSummary(e.target.value)}
                  placeholder="Product summary and primary hardware purpose..."
                  className={`w-full ${INPUT_CLASS}`}
                />
                <button
                  type="submit"
                  disabled={submitting}
                  className="px-5 py-2 rounded-xl bg-[#1D4ED8] hover:bg-[#1E40AF] text-white text-xs font-semibold cursor-pointer transition-colors disabled:opacity-60"
                >
                  {submitting ? 'Saving...' : 'Publish to Catalogue'}
                </button>
              </form>

              <div className="rounded-2xl border border-[#E2E2DF] bg-[#FFFFFF] overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b border-[#E2E2DF] text-xs font-semibold text-[#52525B]">
                      <th className="py-3 px-4">Product</th>
                      <th className="py-3 px-4">Category</th>
                      <th className="py-3 px-4">Target Launch</th>
                      <th className="py-3 px-4">Lifecycle Status</th>
                      <th className="py-3 px-4 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#E2E2DF] text-sm">
                    {activeStore.products.map((prod) => (
                      <tr key={prod.id} className="hover:bg-[#F7F7F5]">
                        <td className="py-3 px-4 font-medium text-[#111113] whitespace-nowrap">
                          <button
                            type="button"
                            onClick={() =>
                              onNavigate(
                                prod.slug === 'klyro-nexus' ? '/nexus' : `/products/${prod.slug}`,
                              )
                            }
                            className="hover:text-[#1D4ED8] cursor-pointer"
                          >
                            {prod.name}
                          </button>
                        </td>
                        <td className="py-3 px-4 text-xs text-[#52525B] whitespace-nowrap">
                          {prod.categoryName}
                        </td>
                        <td className="py-3 px-4 text-xs font-mono text-[#52525B] tabular-nums whitespace-nowrap">
                          {prod.targetLaunch}
                        </td>
                        <td className="py-3 px-4 whitespace-nowrap">
                          <div className="flex items-center gap-3">
                            <StatusIndicator status={prod.status} />
                            <select
                              aria-label={`Change status for ${prod.name}`}
                              disabled={submitting}
                              value={prod.status}
                              onChange={(e) =>
                                handleUpdateProductStatus(
                                  prod.id,
                                  e.target.value as DevelopmentStatus,
                                )
                              }
                              className={SELECT_INLINE_CLASS}
                            >
                              {DEV_STATUSES.map((s) => (
                                <option key={s} value={s}>
                                  {s}
                                </option>
                              ))}
                            </select>
                          </div>
                        </td>
                        <td className="py-3 px-4 text-right whitespace-nowrap">
                          <div className="inline-flex items-center gap-3">
                            <button
                              type="button"
                              onClick={() => setPreviewProduct(prod)}
                              className="inline-flex items-center gap-1 text-xs text-[#1D4ED8] hover:opacity-80 cursor-pointer"
                              aria-label={`Preview ${prod.name}`}
                            >
                              <Eye className="w-3.5 h-3.5" />
                            </button>
                            {prod.slug !== 'klyro-nexus' && (
                              <button
                                type="button"
                                disabled={submitting}
                                onClick={() => handleDeleteProduct(prod.id)}
                                className="inline-flex items-center gap-1 text-xs text-rose-600 hover:text-rose-500 cursor-pointer disabled:opacity-50"
                                aria-label={`Delete ${prod.name}`}
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            )}
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </>
          )}

          {section === 'categories' && (
            <>
              <form
                onSubmit={handleCreateCategory}
                className="rounded-2xl border border-[#E2E2DF] bg-[#FFFFFF] p-6 space-y-4"
              >
                <div className="text-sm font-display font-semibold text-[#111113]">
                  Add Product Category
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <input
                    type="text"
                    required
                    value={catName}
                    onChange={(e) => setCatName(e.target.value)}
                    placeholder="Category Name (e.g. Smart Energy Hardware)"
                    className={INPUT_CLASS}
                  />
                  <select
                    aria-label="Category Horizon Tier"
                    value={catTier}
                    onChange={(e) => setCatTier(e.target.value as 'initial' | 'future')}
                    className={INPUT_CLASS}
                  >
                    <option value="future">Future Expansion Category</option>
                    <option value="initial">Initial Solution Category</option>
                  </select>
                </div>
                <input
                  type="text"
                  required
                  value={catSummary}
                  onChange={(e) => setCatSummary(e.target.value)}
                  placeholder="Category summary"
                  className={`w-full ${INPUT_CLASS}`}
                />
                <input
                  type="text"
                  value={catCapabilities}
                  onChange={(e) => setCatCapabilities(e.target.value)}
                  placeholder="Capabilities (comma-separated)"
                  className={`w-full ${INPUT_CLASS}`}
                />
                <button
                  type="submit"
                  disabled={submitting}
                  className="px-5 py-2 rounded-xl bg-[#1D4ED8] hover:bg-[#1E40AF] text-white text-xs font-semibold cursor-pointer transition-colors disabled:opacity-60"
                >
                  {submitting ? 'Saving...' : 'Save Category'}
                </button>
              </form>

              <div className="rounded-2xl border border-[#E2E2DF] bg-[#FFFFFF] divide-y divide-[#E2E2DF]">
                {activeStore.categories.map((cat) => (
                  <div key={cat.id} className="p-4 flex items-start justify-between gap-4">
                    <div>
                      <div className="font-display text-sm font-semibold text-[#111113]">
                        {cat.name}
                      </div>
                      <div className="text-xs text-[#52525B] mt-0.5">{cat.summary}</div>
                    </div>
                    <span className="text-xs text-[#1D4ED8] whitespace-nowrap font-mono">
                      {cat.tier === 'initial' ? 'Initial Focus' : 'Future Horizon'}
                    </span>
                  </div>
                ))}
              </div>
            </>
          )}

          {section === 'enquiries' && (
            <div className="rounded-2xl border border-[#E2E2DF] bg-[#FFFFFF] overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-[#E2E2DF] text-xs font-semibold text-[#52525B]">
                    <th className="py-3 px-4">Organization</th>
                    <th className="py-3 px-4">Type</th>
                    <th className="py-3 px-4">Interest</th>
                    <th className="py-3 px-4">Contact</th>
                    <th className="py-3 px-4">Lead Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E2E2DF] text-sm">
                  {activeStore.enquiries.map((enq) => (
                    <tr key={enq.id} className="hover:bg-[#F7F7F5]">
                      <td className="py-3 px-4">
                        <div className="font-medium text-[#111113]">{enq.organization}</div>
                        <div className="text-xs text-[#52525B]">{enq.industry}</div>
                      </td>
                      <td className="py-3 px-4 text-xs text-[#52525B]">{enq.type}</td>
                      <td className="py-3 px-4 text-xs text-[#52525B]">{enq.productInterest}</td>
                      <td className="py-3 px-4 text-xs text-[#52525B]">
                        <div>{enq.contactName}</div>
                        <div>{enq.email}</div>
                      </td>
                      <td className="py-3 px-4">
                        <select
                          aria-label={`Lead status for ${enq.organization}`}
                          disabled={submitting}
                          value={enq.status}
                          onChange={(e) =>
                            handleLeadStatusChange(enq.id, e.target.value as LeadStatus)
                          }
                          className={SELECT_INLINE_CLASS}
                        >
                          {LEAD_STATUSES.map((s) => (
                            <option key={s} value={s}>
                              {s}
                            </option>
                          ))}
                        </select>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {section === 'demos' && (
            <div className="rounded-2xl border border-[#E2E2DF] bg-[#FFFFFF] overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-[#E2E2DF] text-xs font-semibold text-[#52525B]">
                    <th className="py-3 px-4">Organization</th>
                    <th className="py-3 px-4">Product</th>
                    <th className="py-3 px-4">Preferred Date</th>
                    <th className="py-3 px-4">Scope</th>
                    <th className="py-3 px-4">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E2E2DF] text-sm">
                  {activeStore.demos.map((demo) => (
                    <tr key={demo.id} className="hover:bg-[#F7F7F5]">
                      <td className="py-3 px-4">
                        <div className="font-medium text-[#111113]">{demo.organization}</div>
                        <div className="text-xs text-[#52525B]">
                          {demo.contactName} · {demo.email}
                        </div>
                      </td>
                      <td className="py-3 px-4 text-xs text-[#52525B]">{demo.focusProduct}</td>
                      <td className="py-3 px-4 text-xs font-mono tabular-nums text-[#52525B]">
                        {demo.preferredDate}
                      </td>
                      <td className="py-3 px-4 text-xs text-[#52525B]">{demo.branchCount}</td>
                      <td className="py-3 px-4">
                        <select
                          aria-label={`Demo status for ${demo.organization}`}
                          disabled={submitting}
                          value={demo.status}
                          onChange={(e) =>
                            handleDemoStatusChange(
                              demo.id,
                              e.target.value as 'Pending Confirmation' | 'Scheduled' | 'Completed',
                            )
                          }
                          className={SELECT_INLINE_CLASS}
                        >
                          <option value="Pending Confirmation">Pending Confirmation</option>
                          <option value="Scheduled">Scheduled</option>
                          <option value="Completed">Completed</option>
                        </select>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {section === 'updates' && (
            <>
              <form
                onSubmit={handleCreateUpdate}
                className="rounded-2xl border border-[#E2E2DF] bg-[#FFFFFF] p-6 space-y-4"
              >
                <div className="text-sm font-display font-semibold text-[#111113]">
                  Publish Blog Post or Launch Announcement
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <input
                    type="text"
                    required
                    value={updTitle}
                    onChange={(e) => setUpdTitle(e.target.value)}
                    placeholder="Article or Announcement Title"
                    className={INPUT_CLASS}
                  />
                  <select
                    aria-label="Update Category"
                    value={updCat}
                    onChange={(e) => setUpdCat(e.target.value as typeof updCat)}
                    className={INPUT_CLASS}
                  >
                    <option value="Launch Announcement">Launch Announcement</option>
                    <option value="Technology Research">Technology Research</option>
                    <option value="Hardware Experiment">Hardware Experiment</option>
                    <option value="IoT Exploration">IoT Exploration</option>
                  </select>
                </div>
                <input
                  type="text"
                  required
                  value={updSummary}
                  onChange={(e) => setUpdSummary(e.target.value)}
                  placeholder="Concise editorial summary"
                  className={`w-full ${INPUT_CLASS}`}
                />
                <textarea
                  rows={3}
                  value={updContent}
                  onChange={(e) => setUpdContent(e.target.value)}
                  placeholder="Full research update or announcement copy..."
                  className={`w-full ${INPUT_CLASS}`}
                />
                <button
                  type="submit"
                  disabled={submitting}
                  className="px-5 py-2 rounded-xl bg-[#1D4ED8] hover:bg-[#1E40AF] text-white text-xs font-semibold cursor-pointer transition-colors disabled:opacity-60"
                >
                  {submitting ? 'Publishing...' : 'Publish Update'}
                </button>
              </form>

              <div className="rounded-2xl border border-[#E2E2DF] bg-[#FFFFFF] divide-y divide-[#E2E2DF]">
                {activeStore.updates.map((u) => (
                  <div key={u.id} className="p-4 space-y-1">
                    <div className="text-xs text-[#1D4ED8]">
                      {u.category} ·{' '}
                      <span className="font-mono tabular-nums text-[#52525B]">
                        {u.publishedAt}
                      </span>
                    </div>
                    <div className="font-display text-sm font-semibold text-[#111113]">
                      {u.title}
                    </div>
                    <div className="text-xs text-[#52525B]">{u.summary}</div>
                  </div>
                ))}
              </div>
            </>
          )}

          {section === 'tickets' && (
            <div className="rounded-2xl border border-[#E2E2DF] bg-[#FFFFFF] divide-y divide-[#E2E2DF]">
              {activeStore.tickets.map((tkt) => (
                <div
                  key={tkt.id}
                  className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                >
                  <div className="space-y-1">
                    <div className="text-xs text-[#52525B]">
                      <span className="font-mono text-[#1D4ED8]">{tkt.id}</span> · {tkt.topic} ·{' '}
                      {tkt.organization}
                    </div>
                    <div className="font-display text-sm font-semibold text-[#111113]">
                      {tkt.subject}
                    </div>
                    <p className="text-xs text-[#52525B]">{tkt.message}</p>
                  </div>
                  <select
                    aria-label={`Ticket status for ${tkt.subject}`}
                    disabled={submitting}
                    value={tkt.status}
                    onChange={(e) =>
                      handleTicketStatusChange(
                        tkt.id,
                        e.target.value as 'Open' | 'In Review' | 'Resolved',
                      )
                    }
                    className={`${SELECT_INLINE_CLASS} self-start sm:self-center`}
                  >
                    <option value="Open">Open</option>
                    <option value="In Review">In Review</option>
                    <option value="Resolved">Resolved</option>
                  </select>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Product Preview Modal for Admin Product Manager */}
      {previewProduct && (
        <div
          className="fixed inset-0 z-50 bg-[#141416]/70 backdrop-blur-sm flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label={`Preview ${previewProduct.name}`}
          onClick={() => setPreviewProduct(null)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg rounded-2xl border border-[#E2E2DF] bg-[#FFFFFF] p-6 space-y-5 shadow-2xl"
          >
            <div className="flex items-center justify-between pb-3 border-b border-[#E2E2DF]">
              <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#5B21B6]">
                Catalogue Card Preview
              </span>
              <button
                ref={modalCloseBtnRef}
                type="button"
                onClick={() => setPreviewProduct(null)}
                aria-label="Close preview modal"
                className="p-1.5 rounded-lg text-[#52525B] hover:bg-[#F7F7F5] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6D28D9]"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <HardwareVisual
              variant={previewProduct.visualVariant}
              name={previewProduct.name}
              status={previewProduct.status}
              compact
            />

            <div className="space-y-2">
              <div className="flex items-center justify-between gap-2 text-xs text-[#52525B]">
                <span className="text-[#5B21B6] font-medium">{previewProduct.categoryName}</span>
                <span className="font-mono tabular-nums">{previewProduct.targetLaunch}</span>
              </div>
              <h2 className="font-display text-xl font-bold text-[#111113]">
                {previewProduct.name}
              </h2>
              <p className="text-sm text-[#52525B] leading-relaxed">
                {previewProduct.summary}
              </p>
            </div>

            <div className="pt-3 border-t border-[#E2E2DF] flex items-center justify-end gap-3">
              {previewProduct.slug !== 'preview-draft' && (
                <button
                  type="button"
                  onClick={() => {
                    const target =
                      previewProduct.slug === 'klyro-nexus'
                        ? '/nexus'
                        : `/products/${previewProduct.slug}`;
                    setPreviewProduct(null);
                    onNavigate(target);
                  }}
                  className="px-4 py-2 rounded-xl bg-[#6D28D9] hover:bg-[#5B21B6] text-white text-xs font-semibold cursor-pointer"
                >
                  Open Live Page
                </button>
              )}
              <button
                type="button"
                onClick={() => setPreviewProduct(null)}
                className="px-4 py-2 rounded-xl border border-[#E2E2DF] text-xs font-medium text-[#111113] hover:bg-[#F7F7F5] cursor-pointer"
              >
                Close Preview
              </button>
            </div>
          </div>
        </div>
      )}
      </div>
    </div>
  );
}
