import { Award, CheckCircle2, ShieldCheck, Smartphone, ArrowRight } from 'lucide-react';
import { IMAGES } from '../data/products';
import { useStore } from '../context/StoreContext';
import { ResilientImage } from '../components/ResilientImage';

const TRUST_METRICS = [
  { label: 'Genuine Apple Guarantee', value: '100%' },
  { label: 'Warranty Coverage', value: '12 Months' },
  { label: 'Addis Same-Day Dispatch', value: 'Under 3 hrs' },
  { label: 'Verified Customers', value: '4,500+' },
];

export function AboutPage() {
  const { navigate } = useStore();

  return (
    <div className="bg-white">
      {/* Intro Header */}
      <section className="bg-[#F5F5F7] border-b border-black/[0.06]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20">
          <div className="max-w-3xl space-y-4">
            <p className="text-xs font-bold text-[#FF6A00]">About JR Mobile</p>
            <h1
              className="font-extrabold tracking-tight text-[#111113] leading-tight"
              style={{
                fontSize: 'clamp(2rem, 3.8vw, 3.25rem)',
                textWrap: 'balance',
              }}
            >
              Bringing Genuine Apple Innovation to Ethiopia
            </h1>
            <p className="text-base sm:text-lg text-[#6E6E73] leading-relaxed">
              Founded in Addis Ababa, JR Mobile was built on a simple promise: buying an iPhone should be transparent, authentic, and backed by real human support long after unboxing.
            </p>
          </div>
        </div>
      </section>

      {/* Store Photography + Story */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          <div className="lg:col-span-7 rounded-3xl overflow-hidden bg-[#F5F5F7] border border-black/[0.06]">
            <ResilientImage
              src={IMAGES.storeInterior}
              alt="JR Mobile flagship showroom interior in Addis Ababa"
              fallbackLabel="JR Mobile Showroom"
              className="w-full h-full min-h-[300px] object-cover"
            />
          </div>

          <div className="lg:col-span-5 flex flex-col justify-center space-y-6">
            <div className="space-y-3">
              <h2 className="text-2xl font-bold tracking-tight text-[#111113]">
                Our Story &amp; Mission
              </h2>
              <p className="text-sm sm:text-base text-[#6E6E73] leading-relaxed">
                Too many smartphone buyers face uncertain sourcing, hidden refurbished devices, or zero after-sales accountability. JR Mobile exists to set a higher retail benchmark.
              </p>
              <p className="text-sm sm:text-base text-[#6E6E73] leading-relaxed">
                Every iPhone on our shelves — from the latest iPhone 17 Pro Max to certified older generations — passes strict Apple serial verification before it ever reaches your hands.
              </p>
            </div>

            <div className="space-y-3 pt-4 border-t border-black/[0.08]">
              <div className="flex items-start gap-3">
                <ShieldCheck className="w-5 h-5 text-[#FF6A00] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <h3 className="text-sm font-bold text-[#111113]">
                    Transparent Serial Verification
                  </h3>
                  <p className="text-xs text-[#6E6E73] mt-0.5">
                    Check your IMEI and Apple warranty coverage right at the counter or with our courier.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Award className="w-5 h-5 text-[#FF6A00] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <h3 className="text-sm font-bold text-[#111113]">
                    Dedicated Data &amp; iCloud Transfer
                  </h3>
                  <p className="text-xs text-[#6E6E73] mt-0.5">
                    Our specialists help migrate your photos, WhatsApp chats, and Apple ID seamlessly.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Smartphone className="w-5 h-5 text-[#FF6A00] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <h3 className="text-sm font-bold text-[#111113]">
                    Honest ETB Pricing
                  </h3>
                  <p className="text-xs text-[#6E6E73] mt-0.5">
                    Clear pricing in Ethiopian Birr with flexible Telebirr, CBE, Bank Transfer, and COD options.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Quantitative Metrics Strip */}
        <div className="mt-14 grid grid-cols-2 lg:grid-cols-4 gap-5">
          {TRUST_METRICS.map((m) => (
            <div
              key={m.label}
              className="p-6 rounded-2xl bg-[#F5F5F7] border border-black/[0.05]"
            >
              <p className="text-2xl sm:text-3xl font-extrabold text-[#FF6A00] tabular-nums">
                {m.value}
              </p>
              <p className="text-xs sm:text-sm font-medium text-[#111113] mt-1">
                {m.label}
              </p>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="mt-14 p-8 sm:p-10 rounded-3xl bg-[#111113] text-white flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div className="space-y-1.5">
            <h2 className="text-xl sm:text-2xl font-bold">
              Ready to upgrade your iPhone?
            </h2>
            <p className="text-sm text-white/75 flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-[#FF6A00]" aria-hidden="true" />
              <span>Visit our Bole showroom or order online with fast delivery.</span>
            </p>
          </div>
          <button
            type="button"
            onClick={() => navigate('shop')}
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#FF6A00] hover:bg-[#E55E00] text-white text-sm font-bold whitespace-nowrap shrink-0 transition-colors"
          >
            <span>Browse iPhones</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      </section>
    </div>
  );
}
