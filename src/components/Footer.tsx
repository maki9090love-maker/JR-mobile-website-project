import { Instagram, MapPin, Phone } from 'lucide-react';
import { useStore } from '../context/StoreContext';

export function Footer() {
  const { navigate } = useStore();

  return (
    <footer className="bg-[#111113] text-white border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand Column */}
          <div className="space-y-4">
            <button
              type="button"
              onClick={() => navigate('home')}
              className="inline-flex items-center gap-2 text-xl font-extrabold tracking-tight text-[#FF6A00]"
            >
              <span className="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-[#FF6A00] text-white text-sm font-extrabold">
                JR
              </span>
              <span>JR Mobile</span>
            </button>
            <p className="text-sm text-white/70 leading-relaxed max-w-xs">
              Ethiopia’s trusted Apple iPhone destination. 100% genuine factory-sealed devices, transparent ETB pricing, and dedicated warranty support.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-sm font-semibold text-white mb-4">Quick Links</h3>
            <ul className="space-y-2.5 text-sm text-white/70">
              <li>
                <button
                  type="button"
                  onClick={() => navigate('home')}
                  className="hover:text-[#FF6A00] transition-colors"
                >
                  Home
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => navigate('shop', { series: 'All', search: '' })}
                  className="hover:text-[#FF6A00] transition-colors"
                >
                  Shop All iPhones
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => navigate('about')}
                  className="hover:text-[#FF6A00] transition-colors"
                >
                  About Us
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => navigate('contact')}
                  className="hover:text-[#FF6A00] transition-colors"
                >
                  Contact & Store Location
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => navigate('cart')}
                  className="hover:text-[#FF6A00] transition-colors"
                >
                  Shopping Cart
                </button>
              </li>
            </ul>
          </div>

          {/* Series Shortcuts */}
          <div>
            <h3 className="text-sm font-semibold text-white mb-4">iPhone Lineup</h3>
            <ul className="space-y-2.5 text-sm text-white/70">
              {(['iPhone 17', 'iPhone 16', 'iPhone 15', 'iPhone 14', 'iPhone 13'] as const).map(
                (series) => (
                  <li key={series}>
                    <button
                      type="button"
                      onClick={() => navigate('shop', { series, search: '' })}
                      className="hover:text-[#FF6A00] transition-colors"
                    >
                      {series} Series
                    </button>
                  </li>
                )
              )}
            </ul>
          </div>

          {/* Direct Contact */}
          <div>
            <h3 className="text-sm font-semibold text-white mb-4">Contact & Showroom</h3>
            <ul className="space-y-3 text-sm text-white/75">
              <li>
                <a
                  href="tel:+251968441622"
                  className="inline-flex items-center gap-2.5 hover:text-[#FF6A00] transition-colors"
                >
                  <Phone className="w-4 h-4 text-[#FF6A00] shrink-0" aria-hidden="true" />
                  <span className="tabular-nums">+251968441622</span>
                </a>
              </li>
              <li>
                <a
                  href="https://instagram.com/JR.mobile21"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 hover:text-[#FF6A00] transition-colors"
                >
                  <Instagram className="w-4 h-4 text-[#FF6A00] shrink-0" aria-hidden="true" />
                  <span>@JR.mobile21</span>
                </a>
              </li>
              <li className="inline-flex items-start gap-2.5 text-white/70">
                <MapPin className="w-4 h-4 text-[#FF6A00] shrink-0 mt-0.5" aria-hidden="true" />
                <span>Bole Medhanialem, Addis Ababa, Ethiopia · Mon–Sat 9:00 AM – 8:00 PM</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/55">
          <p>© {new Date().getFullYear()} JR Mobile. All rights reserved.</p>
          <p>Prices displayed in Ethiopian Birr (ETB) · Genuine Apple Products</p>
        </div>
      </div>
    </footer>
  );
}
