import { ArrowRight, CheckCircle2, Lock, ShieldCheck, Star, Truck } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { IMAGES, INITIAL_REVIEWS, formatETB } from '../data/products';
import { ModelSeries } from '../types';
import { ProductCard } from '../components/ProductCard';
import { ResilientImage } from '../components/ResilientImage';

const FEATURED_CATEGORIES: {
  series: ModelSeries;
  subtitle: string;
  startingETB: number;
  image: string;
}[] = [
  {
    series: 'iPhone 17',
    subtitle: 'A19 Pro · Titanium & 120Hz',
    startingETB: 148000,
    image: IMAGES.heroBanner,
  },
  {
    series: 'iPhone 16',
    subtitle: 'Camera Control · A18 Series',
    startingETB: 124000,
    image: IMAGES.proTitanium,
  },
  {
    series: 'iPhone 15',
    subtitle: 'Dynamic Island · USB-C',
    startingETB: 102000,
    image: IMAGES.sideProfile,
  },
  {
    series: 'iPhone 14',
    subtitle: 'Photonic Engine · All-Day Battery',
    startingETB: 79500,
    image: IMAGES.standardColors,
  },
  {
    series: 'iPhone 13',
    subtitle: 'Cinematic Mode · Best Value',
    startingETB: 59500,
    image: IMAGES.cameraMacro,
  },
];

const TRUST_PILLARS = [
  {
    icon: ShieldCheck,
    title: '100% Genuine Apple',
    description:
      'Every device is factory sealed or certified authentic with verifiable Apple serial and IMEI coverage.',
  },
  {
    icon: CheckCircle2,
    title: 'JR Mobile Warranty',
    description:
      '1-year official JR Mobile hardware warranty plus dedicated after-sales setup and iCloud support.',
  },
  {
    icon: Truck,
    title: 'Fast Delivery',
    description:
      'Same-day courier delivery across Addis Ababa and insured express dispatch nationwide across Ethiopia.',
  },
  {
    icon: Lock,
    title: 'Secure Payment',
    description:
      'Pay confidently via Telebirr, CBE Mobile Banking, direct Bank Transfer, or Cash on Delivery.',
  },
];

export function HomePage() {
  const { products, navigate } = useStore();

  const featuredProducts = products
    .filter((p) => p.isNewArrival || p.isBestSeller)
    .slice(0, 6);

  const previewReviews = INITIAL_REVIEWS.slice(0, 3);

  return (
    <div className="bg-white">
      {/* 1. Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#FF6A00] via-[#C94B00] to-[#111113] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
            {/* Hero Copy */}
            <div className="lg:col-span-6 space-y-6">
              <p className="text-xs sm:text-sm font-semibold tracking-wider text-white/90">
                JR Mobile · Official Apple iPhone Specialist
              </p>

              <h1
                className="font-extrabold tracking-tight leading-[1.06] text-white"
                style={{
                  fontSize: 'clamp(2.25rem, 4.3vw, 3.75rem)',
                  textWrap: 'balance',
                }}
              >
                DISCOVER THE POWER OF IPHONE
              </h1>

              <p className="text-base sm:text-lg text-white/90 leading-relaxed max-w-xl">
                Explore the latest Apple iPhone — premium quality and affordable price
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <button
                  type="button"
                  onClick={() => navigate('shop', { series: 'All', search: '' })}
                  className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-xl bg-[#FF6A00] hover:bg-[#E55E00] text-white text-sm font-bold shadow-[0_14px_30px_-8px_rgba(0,0,0,0.45)] border border-white/25 transition-all duration-200 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                >
                  <span>Shop Now</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>

                <button
                  type="button"
                  onClick={() => navigate('shop', { series: 'iPhone 17', search: '' })}
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-white/10 hover:bg-white/20 text-white text-sm font-semibold backdrop-blur-sm border border-white/20 transition-colors"
                >
                  <span>Explore iPhone 17</span>
                </button>
              </div>

              <div className="pt-4 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-white/80">
                <span>1-Year Warranty</span>
                <span aria-hidden="true">·</span>
                <span>Free Delivery Over 100,000 ETB</span>
                <span aria-hidden="true">·</span>
                <span>Telebirr &amp; CBE Accepted</span>
              </div>
            </div>

            {/* Hero Flagship iPhone Visual */}
            <div className="lg:col-span-6">
              <div className="relative rounded-3xl overflow-hidden shadow-[0_32px_70px_-18px_rgba(0,0,0,0.65)] border border-white/15 bg-[#141417] animate-hero-float">
                <div className="aspect-[4/3] w-full">
                  <ResilientImage
                    src={IMAGES.heroBanner}
                    alt="Apple iPhone 17 Pro Max titanium flagship at JR Mobile"
                    fallbackLabel="iPhone 17 Pro Max"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Featured iPhone Categories */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#111113]">
              Featured iPhone Categories
            </h2>
            <p className="text-sm text-[#6E6E73] mt-1.5">
              Select a generation to filter genuine models in Ethiopian Birr.
            </p>
          </div>
          <button
            type="button"
            onClick={() => navigate('shop', { series: 'All', search: '' })}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#FF6A00] hover:text-[#E55E00] whitespace-nowrap shrink-0"
          >
            <span>View Full Catalog</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
          {FEATURED_CATEGORIES.map((cat) => (
            <button
              key={cat.series}
              type="button"
              onClick={() => navigate('shop', { series: cat.series, search: '' })}
              className="group text-left bg-[#F5F5F7] hover:bg-white border border-transparent hover:border-black/[0.08] rounded-2xl overflow-hidden transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_14px_30px_-12px_rgba(17,17,19,0.12)]"
            >
              <div className="aspect-[4/3] w-full overflow-hidden bg-[#EAEAEF]">
                <ResilientImage
                  src={cat.image}
                  alt={`${cat.series} collection`}
                  fallbackLabel={cat.series}
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
              </div>
              <div className="p-4">
                <h3 className="text-base font-bold text-[#111113] group-hover:text-[#FF6A00] transition-colors">
                  {cat.series}
                </h3>
                <p className="text-xs text-[#6E6E73] mt-0.5 truncate">{cat.subtitle}</p>
                <p className="text-xs font-semibold text-[#111113] mt-2 tabular-nums">
                  From {formatETB(cat.startingETB)}
                </p>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* 3. New Arrivals / Best Sellers Grid */}
      <section className="bg-[#F5F5F7] py-16 lg:py-20 border-y border-black/[0.05]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#111113]">
                New Arrivals &amp; Best Sellers
              </h2>
              <p className="text-sm text-[#6E6E73] mt-1.5">
                Handpicked Apple flagships ready for immediate delivery.
              </p>
            </div>
            <button
              type="button"
              onClick={() => navigate('shop', { series: 'All', search: '' })}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#111113] hover:bg-[#FF6A00] text-white text-xs font-semibold transition-colors whitespace-nowrap shrink-0"
            >
              <span>Shop All Models</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* 4. Why Choose JR Mobile */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
        <div className="max-w-2xl mb-12">
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#111113]">
            Why Choose JR Mobile
          </h2>
          <p className="text-sm sm:text-base text-[#6E6E73] mt-2 leading-relaxed">
            Built around transparency, Apple hardware authenticity, and fast local service across Ethiopia.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {TRUST_PILLARS.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="p-6 rounded-2xl bg-[#F5F5F7] border border-black/[0.05] space-y-3"
              >
                <div className="w-10 h-10 rounded-xl bg-[#FF6A00]/10 text-[#FF6A00] flex items-center justify-center">
                  <Icon className="w-5 h-5" aria-hidden="true" />
                </div>
                <h3 className="text-base font-bold text-[#111113]">{item.title}</h3>
                <p className="text-sm text-[#6E6E73] leading-relaxed">{item.description}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* 5. Customer Reviews Preview */}
      <section className="bg-[#F5F5F7] py-16 lg:py-20 border-t border-black/[0.05]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#111113]">
                Trusted by iPhone Owners
              </h2>
              <p className="text-sm text-[#6E6E73] mt-1.5">
                Verified feedback from customers in Addis Ababa and across Ethiopia.
              </p>
            </div>
            <p className="text-xs font-medium text-[#6E6E73]">
              4.8 / 5.0 average store rating
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {previewReviews.map((review) => {
              const relatedProduct = products.find((p) => p.id === review.productId);
              return (
                <article
                  key={review.id}
                  className="bg-white rounded-2xl border border-black/[0.06] p-6 flex flex-col justify-between gap-4"
                >
                  <div className="space-y-3">
                    <div className="flex items-center gap-1" aria-label={`${review.rating} out of 5 stars`}>
                      {Array.from({ length: 5 }).map((_, idx) => (
                        <Star
                          key={idx}
                          className={`w-4 h-4 ${
                            idx < review.rating
                              ? 'fill-[#FF6A00] text-[#FF6A00]'
                              : 'text-black/15'
                          }`}
                          aria-hidden="true"
                        />
                      ))}
                    </div>
                    <h3 className="text-sm font-bold text-[#111113]">{review.title}</h3>
                    <p className="text-sm text-[#6E6E73] leading-relaxed">
                      “{review.comment}”
                    </p>
                  </div>

                  <div className="pt-4 border-t border-black/[0.06] flex items-center justify-between gap-2 text-xs">
                    <span className="font-semibold text-[#111113]">{review.authorName}</span>
                    {relatedProduct && (
                      <button
                        type="button"
                        onClick={() => navigate('product', { productId: relatedProduct.id })}
                        className="text-[#FF6A00] hover:underline font-medium truncate"
                      >
                        {relatedProduct.name}
                      </button>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
