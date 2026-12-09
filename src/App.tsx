/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useState } from 'react';
import { MotionConfig } from 'motion/react';
import type { StoreData } from './types/klyro';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { ProductsPage } from './pages/ProductsPage';
import { ProductDetailPage } from './pages/ProductDetailPage';
import { SolutionsPage } from './pages/SolutionsPage';
import { IndustriesPage } from './pages/IndustriesPage';
import { NexusPage } from './pages/NexusPage';
import { LabsPage } from './pages/LabsPage';
import { UpcomingPage } from './pages/UpcomingPage';
import { SupportPage } from './pages/SupportPage';
import { ContactPage } from './pages/ContactPage';
import { AdminPage } from './pages/AdminPage';
import { TeamPage } from './pages/TeamPage';
import { TeamPreviewPage } from './pages/TeamPreviewPage';

const ROUTE_TITLES: Record<string, string> = {
  '/': 'KLYRO — Engineering Tomorrow. Connecting Today.',
  '/about': 'About KLYRO — Belvo Ventures Group Hardware Venture',
  '/products': 'Hardware Products — KLYRO Catalogue',
  '/solutions': 'Solutions — KLYRO Hardware Architecture',
  '/industries': 'Industries — KLYRO Connected Deployments',
  '/nexus': 'KLYRO NEXUS — Smart Workplace & Institutional Terminal',
  '/labs': 'KLYRO LABS — Innovation, Research & Prototypes',
  '/upcoming': 'KLYRO FUTURE — Upcoming Launches & Roadmap',
  '/support': 'Support & API Documentation — KLYRO',
  '/contact': 'Contact & Business Enquiries — KLYRO',
  '/admin': 'Admin Operations Console — KLYRO',
  '/team': 'Our Team — KLYRO · Belvo Ventures Group',
  '/team-preview': 'Team Portrait Preview — KLYRO',
};

function normalizePath(rawPath: string): string {
  if (!rawPath || rawPath === '/') return '/';
  const collapsed = rawPath.replace(/\/+$/, '');
  return collapsed || '/';
}

function AppShell() {
  const [currentPath, setCurrentPath] = useState<string>(() =>
    normalizePath(window.location.pathname),
  );
  const [store, setStore] = useState<StoreData | null>(null);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [adminToken, setAdminToken] = useState<string | null>(null);

  const fetchStore = useCallback(async () => {
    try {
      const response = await fetch('/api/v1/store');
      if (!response.ok) {
        throw new Error('Failed to load KLYRO platform data.');
      }
      const data = (await response.json()) as StoreData;
      setStore(data);
      setLoadError(null);
    } catch {
      setLoadError('Unable to reach KLYRO platform services.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchStore();
  }, [fetchStore]);

  useEffect(() => {
    const handlePopState = () => {
      setCurrentPath(normalizePath(window.location.pathname));
      const hash = window.location.hash.replace(/^#/, '');
      if (hash) {
        window.setTimeout(() => {
          document.getElementById(hash)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 120);
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const isKnownRoute =
    Boolean(ROUTE_TITLES[currentPath]) ||
    (currentPath.startsWith('/products/') &&
      currentPath.slice('/products/'.length).length > 0 &&
      !currentPath.slice('/products/'.length).includes('/'));

  useEffect(() => {
    const title =
      ROUTE_TITLES[currentPath] ||
      (currentPath.startsWith('/products/') && isKnownRoute
        ? 'Product Specifications — KLYRO'
        : 'Page Not Found — KLYRO');
    document.title = title;
  }, [currentPath, isKnownRoute]);

  function navigate(path: string) {
    const [rawPathname, hash] = path.split('#');
    const pathname = normalizePath(rawPathname);
    const nextUrl = hash ? `${pathname}#${hash}` : pathname;
    if (pathname !== currentPath || (hash && window.location.hash !== `#${hash}`)) {
      window.history.pushState({}, '', nextUrl);
      setCurrentPath(pathname);
    }
    if (hash) {
      window.setTimeout(() => {
        document.getElementById(hash)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 200);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }

  function renderPage() {
    if (loading || !store) {
      return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-24 space-y-6">
          {loadError ? (
            <div className="rounded-2xl border border-rose-200 bg-white p-8 text-center space-y-3">
              <div className="font-display text-lg font-semibold text-[#111113]">
                {loadError}
              </div>
              <button
                type="button"
                onClick={fetchStore}
                className="px-5 py-2.5 rounded-xl bg-[#1D4ED8] hover:bg-[#1E40AF] text-white text-xs font-semibold cursor-pointer transition-colors"
              >
                Retry Connection
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              <div className="h-10 w-2/3 rounded-xl bg-[#E2E2DF]/70 animate-pulse" />
              <div className="h-6 w-1/2 rounded-xl bg-[#E2E2DF]/60 animate-pulse" />
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-6">
                <div className="h-52 rounded-2xl bg-white border border-[#E2E2DF] animate-pulse" />
                <div className="h-52 rounded-2xl bg-white border border-[#E2E2DF] animate-pulse" />
                <div className="h-52 rounded-2xl bg-white border border-[#E2E2DF] animate-pulse" />
              </div>
            </div>
          )}
        </div>
      );
    }

    if (currentPath === '/') {
      return (
        <HomePage
          products={store.products}
          categories={store.categories}
          updates={store.updates}
          onNavigate={navigate}
          onEnquirySubmitted={fetchStore}
        />
      );
    }

    if (currentPath === '/about') {
      return <AboutPage onNavigate={navigate} />;
    }

    if (currentPath === '/products') {
      return (
        <ProductsPage
          products={store.products}
          categories={store.categories}
          onNavigate={navigate}
        />
      );
    }

    if (currentPath.startsWith('/products/')) {
      const rest = currentPath.slice('/products/'.length);
      const slug = rest.includes('/') ? '' : rest;
      const product = slug ? store.products.find((p) => p.slug === slug) : undefined;
      return (
        <ProductDetailPage
          product={product}
          allProducts={store.products}
          onNavigate={navigate}
          onEnquirySubmitted={fetchStore}
        />
      );
    }

    if (currentPath === '/solutions') {
      return (
        <SolutionsPage
          categories={store.categories}
          products={store.products}
          onNavigate={navigate}
        />
      );
    }

    if (currentPath === '/industries') {
      return <IndustriesPage onNavigate={navigate} />;
    }

    if (currentPath === '/nexus') {
      const nexusProduct = store.products.find((p) => p.slug === 'klyro-nexus');
      return <NexusPage nexusProduct={nexusProduct} onDemoBooked={fetchStore} />;
    }

    if (currentPath === '/labs') {
      return <LabsPage updates={store.updates} />;
    }

    if (currentPath === '/upcoming') {
      return (
        <UpcomingPage
          products={store.products}
          updates={store.updates}
          onNavigate={navigate}
        />
      );
    }

    if (currentPath === '/support') {
      return <SupportPage onTicketCreated={fetchStore} />;
    }

    if (currentPath === '/contact') {
      return <ContactPage products={store.products} onEnquirySubmitted={fetchStore} />;
    }

    if (currentPath === '/admin') {
      return (
        <AdminPage
          store={store}
          adminToken={adminToken}
          onAdminTokenChange={setAdminToken}
          onRefresh={fetchStore}
          onNavigate={navigate}
        />
      );
    }

    if (currentPath === '/team') {
      return <TeamPage onNavigate={navigate} />;
    }

    if (currentPath === '/team-preview') {
      return <TeamPreviewPage />;
    }

    return (
      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-24 text-center space-y-5">
        <div className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#5B21B6]">
          404 · Route Not Found
        </div>
        <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-[-0.03em] text-[#111113]">
          This KLYRO page could not be found
        </h1>
        <p className="text-sm text-[#52525B] max-w-md mx-auto">
          The address <span className="font-mono text-[#111113]">{currentPath}</span> does not match an active platform route.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <button
            type="button"
            onClick={() => navigate('/')}
            className="px-5 py-2.5 rounded-xl bg-[#1D4ED8] hover:bg-[#1E40AF] text-white text-xs font-semibold cursor-pointer transition-colors"
          >
            Back to Home
          </button>
          <button
            type="button"
            onClick={() => navigate('/products')}
            className="px-5 py-2.5 rounded-xl border border-[#E2E2DF] bg-white hover:border-[#6D28D9]/50 text-xs font-semibold text-[#111113] cursor-pointer transition-colors"
          >
            Explore Products
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-[#F7F7F5] text-[#111113] overflow-x-clip">
      <Navbar currentPath={currentPath} onNavigate={navigate} />
      <main className="flex-1">{renderPage()}</main>
      <Footer onNavigate={navigate} />
    </div>
  );
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <AppShell />
    </MotionConfig>
  );
}
