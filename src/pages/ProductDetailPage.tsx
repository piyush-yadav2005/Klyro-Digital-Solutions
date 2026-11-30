import { ArrowLeft } from 'lucide-react';
import type { Product } from '../types/klyro';
import { HardwareVisual } from '../components/HardwareVisual';
import { StatusIndicator } from '../components/StatusIndicator';
import { EnquiryForm } from '../components/EnquiryForm';
import { Tilt3DCard } from '../components/Tilt3DCard';

interface ProductDetailPageProps {
  product?: Product;
  allProducts: Product[];
  onNavigate: (path: string) => void;
  onEnquirySubmitted: () => void;
}

export function ProductDetailPage({
  product,
  allProducts,
  onNavigate,
  onEnquirySubmitted,
}: ProductDetailPageProps) {
  if (!product) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-24 text-center space-y-4">
        <h1 className="font-display text-2xl font-bold text-[#111113]">Product Not Found</h1>
        <p className="text-sm text-[#52525B]">
          The requested hardware specification could not be located.
        </p>
        <button
          type="button"
          onClick={() => onNavigate('/products')}
          className="px-5 py-2.5 rounded-xl bg-[#1D4ED8] hover:bg-[#1E40AF] text-white text-xs font-semibold cursor-pointer transition-colors"
        >
          Back to Products
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-16 sm:py-24 space-y-16">
      <button
        type="button"
        onClick={() => onNavigate('/products')}
        className="inline-flex items-center gap-2 text-xs font-medium text-[#52525B] hover:text-[#1D4ED8] cursor-pointer transition-colors"
      >
        <ArrowLeft className="w-3.5 h-3.5" />
        <span>All Hardware Products</span>
      </button>

      {/* Product Overview Split */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        <div className="lg:col-span-6">
          <Tilt3DCard className="rounded-2xl border border-[#E2E2DF] bg-[#FFFFFF] p-4">
            <HardwareVisual
              variant={product.visualVariant}
              name={product.name}
              status={product.status}
            />
          </Tilt3DCard>
        </div>

        <div className="lg:col-span-6 space-y-5">
          <div className="flex flex-wrap items-center gap-3 text-xs text-[#52525B]">
            <span className="text-[#1D4ED8] font-medium">{product.categoryName}</span>
            <span aria-hidden="true">·</span>
            <StatusIndicator status={product.status} />
            <span aria-hidden="true">·</span>
            <span className="font-mono tabular-nums">{product.targetLaunch}</span>
          </div>

          <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-[-0.02em] text-[#111113]">
            {product.name}
          </h1>

          <p className="text-base font-medium text-[#111113]">{product.tagline}</p>

          <p className="text-sm sm:text-base text-[#52525B] leading-relaxed">
            {product.description}
          </p>

          <div className="pt-4 border-t border-[#E2E2DF] space-y-3">
            <div className="text-xs font-semibold text-[#111113]">Key Capabilities</div>
            <ul className="space-y-2">
              {product.highlights.map((h) => (
                <li key={h} className="text-sm text-[#52525B]">
                  · {h}
                </li>
              ))}
            </ul>
          </div>

          <div className="pt-4 border-t border-[#E2E2DF] grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
            <div>
              <div className="font-semibold text-[#111113] mb-1">Target Industries</div>
              <div className="text-[#52525B]">{product.industries.join(' · ')}</div>
            </div>
            <div>
              <div className="font-semibold text-[#111113] mb-1">Commercial Availability</div>
              <div className="text-[#52525B]">{product.businessModels.join(' · ')}</div>
            </div>
          </div>
        </div>
      </div>

      {/* Technical Specifications Table */}
      <section className="rounded-2xl border border-[#E2E2DF] bg-[#FFFFFF] p-6 sm:p-8 space-y-5">
        <h2 className="font-display text-xl font-bold text-[#111113]">
          Hardware & Platform Specifications
        </h2>
        <div className="divide-y divide-[#E2E2DF]">
          {product.specs.map((spec) => (
            <div
              key={spec.label}
              className="py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2"
            >
              <span className="text-xs font-medium text-[#52525B]">{spec.label}</span>
              <span className="text-sm font-medium text-[#111113] font-mono tabular-nums sm:text-right">
                {spec.value}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* Product Enquiry */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        <div className="lg:col-span-5 space-y-3">
          <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#1D4ED8] font-medium">
            Product Enquiry
          </div>
          <h2 className="font-display text-2xl font-bold text-[#111113]">
            Request specifications, pilot pricing, or integration guidance for {product.name}.
          </h2>
          <p className="text-sm text-[#52525B] leading-relaxed">
            Our technical team responds with architecture briefs, deployment timelines, and commercial options tailored to your organization.
          </p>
        </div>
        <div className="lg:col-span-7">
          <EnquiryForm
            products={allProducts}
            defaultProduct={product.name}
            onSuccess={onEnquirySubmitted}
          />
        </div>
      </section>
    </div>
  );
}
