import { useState } from 'react';
import { ArrowRight, Search } from 'lucide-react';
import type { DevelopmentStatus, Product, ProductCategory } from '../types/klyro';
import { HardwareVisual } from '../components/HardwareVisual';
import { Tilt3DCard } from '../components/Tilt3DCard';
import {
  AuroraField,
  GridCurtain,
  Sparkline,
  SpectrumRule,
} from '../components/Ambient';
import { SPECTRUM_GRADIENT_TEXT, getCapabilityTone } from '../theme/tones';

interface ProductsPageProps {
  products: Product[];
  categories: ProductCategory[];
  onNavigate: (path: string) => void;
}

const ALL_STATUSES: DevelopmentStatus[] = [
  'Concept Stage',
  'Under Development',
  'Coming Soon',
  'Available',
  'Discontinued',
];

export function ProductsPage({ products, categories, onNavigate }: ProductsPageProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedStatus, setSelectedStatus] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const filtered = products.filter((p) => {
    const matchesCat = selectedCategory === 'all' || p.categorySlug === selectedCategory;
    const matchesStatus = selectedStatus === 'all' || p.status === selectedStatus;
    const q = searchQuery.trim().toLowerCase();
    const matchesSearch =
      !q ||
      p.name.toLowerCase().includes(q) ||
      p.summary.toLowerCase().includes(q) ||
      p.categoryName.toLowerCase().includes(q);
    return matchesCat && matchesStatus && matchesSearch;
  });

  return (
    <div className="bg-[#F7F7F5] text-[#111113]">
      <section className="relative overflow-hidden studio-alabaster-glow py-16 sm:py-20">
        <AuroraField variant="cool" />
        <GridCurtain variant="light" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#5B21B6] font-medium">
              Hardware Catalogue
            </div>
            <h1 className="font-display text-3xl sm:text-5xl font-bold tracking-[-0.03em] text-[#111113]">
              KLYRO Products &{' '}
              <span className={SPECTRUM_GRADIENT_TEXT}>Hardware Architecture</span>
            </h1>
            <p className="text-sm sm:text-base text-[#52525B] leading-relaxed">
              Browse our initial hardware platforms alongside upcoming devices across workplace technology, digital identity, biometrics, GPS mobility, and industrial IoT.
            </p>
          </div>

          <button
            type="button"
            onClick={() => onNavigate('/admin')}
            className="px-4 py-2.5 rounded-xl border border-[#E2E2DF] bg-[#FFFFFF] hover:border-[#6D28D9]/50 text-xs font-medium text-[#111113] whitespace-nowrap shrink-0 cursor-pointer self-start md:self-auto transition-colors"
          >
            Manage Catalogue in Admin
          </button>
        </div>
      </section>
      <SpectrumRule />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 sm:py-16 space-y-12">
        {/* Filters Toolbar */}
        <div className="rounded-2xl border border-[#E2E2DF] bg-[#FFFFFF] p-4 sm:p-5 grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
          <div className="md:col-span-5 relative">
            <Search className="w-4 h-4 text-[#52525B] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search devices, capabilities, or categories..."
              aria-label="Search hardware products"
              className="w-full pl-10 pr-3.5 py-2.5 text-sm rounded-xl border border-[#E2E2DF] bg-[#F7F7F5] text-[#111113] placeholder:text-zinc-400 focus:outline-none focus:ring-2 focus:ring-[#6D28D9] focus:bg-white"
            />
          </div>

          <div className="md:col-span-4">
            <select
              aria-label="Filter by category"
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-[#E2E2DF] bg-[#F7F7F5] text-[#111113] focus:outline-none focus:ring-2 focus:ring-[#6D28D9] focus:bg-white"
            >
              <option value="all">All Categories ({categories.length})</option>
              {categories.map((cat) => (
                <option key={cat.id} value={cat.slug}>
                  {cat.name}
                </option>
              ))}
            </select>
          </div>

          <div className="md:col-span-3">
            <select
              aria-label="Filter by development status"
              value={selectedStatus}
              onChange={(e) => setSelectedStatus(e.target.value)}
              className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-[#E2E2DF] bg-[#F7F7F5] text-[#111113] focus:outline-none focus:ring-2 focus:ring-[#6D28D9] focus:bg-white"
            >
              <option value="all">All Development Stages</option>
              {ALL_STATUSES.map((st) => (
                <option key={st} value={st}>
                  {st}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Product Grid */}
        {filtered.length === 0 ? (
          <div className="rounded-2xl border border-[#E2E2DF] bg-[#FFFFFF] p-12 text-center space-y-3">
            <div className="font-display text-lg font-semibold text-[#111113]">
              No matching hardware products found
            </div>
            <p className="text-sm text-[#52525B]">
              Adjust your category or development stage filter, or add a new product in the Admin Dashboard.
            </p>
            <button
              type="button"
              onClick={() => {
                setSelectedCategory('all');
                setSelectedStatus('all');
                setSearchQuery('');
              }}
              className="px-4 py-2 text-xs font-medium text-[#5B21B6] border border-[#DDD6FE] rounded-xl hover:bg-[#F3EEFF] cursor-pointer"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((product, idx) => {
              const pTone = getCapabilityTone(product.categorySlug);
              return (
                <Tilt3DCard
                  key={product.id}
                  onClick={() =>
                    onNavigate(product.slug === 'klyro-nexus' ? '/nexus' : `/products/${product.slug}`)
                  }
                  className={`group rounded-2xl border border-[#E2E2DF] bg-[#FFFFFF] p-4 ${pTone.hoverBorder} cursor-pointer`}
                >
                  <div className="h-full flex flex-col justify-between">
                    <div className="space-y-4">
                      <HardwareVisual
                        variant={product.visualVariant}
                        name={product.name}
                        status={product.status}
                        compact
                      />
                      <div className="px-2 space-y-2">
                        <div className="flex items-center justify-between gap-2 text-xs text-[#52525B]">
                          <span className={`font-medium ${pTone.ink}`}>{product.categoryName}</span>
                          <span className="font-mono tabular-nums">{product.targetLaunch}</span>
                        </div>
                        <div className="flex items-center justify-between gap-2">
                          <h2 className="font-display text-lg font-bold text-[#111113] transition-colors">
                            {product.name}
                          </h2>
                          <Sparkline
                            data={[28 + idx * 3, 40, 48, 56, 70 + idx * 2]}
                            tone={pTone.id}
                            width={48}
                            height={18}
                          />
                        </div>
                        <p className="text-sm text-[#52525B] leading-relaxed line-clamp-3">
                          {product.summary}
                        </p>
                      </div>
                    </div>

                    <div className={`px-2 pt-4 mt-4 border-t border-[#E2E2DF] flex items-center justify-between text-xs font-medium ${pTone.ink}`}>
                      <span>View Specifications</span>
                      <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
                    </div>
                  </div>
                </Tilt3DCard>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
