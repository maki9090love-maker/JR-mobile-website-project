import { useEffect, useRef, useState } from 'react';
import {
  ChevronDown,
  LogOut,
  Menu,
  Search,
  ShoppingBag,
  User as UserIcon,
  X,
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { ModelSeries } from '../types';

const IPHONE_CATEGORIES: ModelSeries[] = [
  'iPhone 17',
  'iPhone 16',
  'iPhone 15',
  'iPhone 14',
  'iPhone 13',
  'Older models',
];

export function Navbar() {
  const { page, navigate, cartCount, currentUser, logoutUser } = useStore();

  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchText, setSearchText] = useState('');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileCatOpen, setMobileCatOpen] = useState(false);

  const dropdownRef = useRef<HTMLDivElement>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, []);

  useEffect(() => {
    if (searchOpen) {
      searchInputRef.current?.focus();
    }
  }, [searchOpen]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    navigate('shop', { search: searchText.trim(), series: 'All' });
    setSearchOpen(false);
    setMobileMenuOpen(false);
  };

  const handleCategorySelect = (series: ModelSeries) => {
    setDropdownOpen(false);
    setMobileMenuOpen(false);
    navigate('shop', { series, search: '' });
  };

  const navLinkClass = (active: boolean) =>
    `text-sm font-medium whitespace-nowrap shrink-0 transition-colors py-1 border-b-2 ${
      active
        ? 'text-[#FF6A00] border-[#FF6A00]'
        : 'text-[#111113]/80 border-transparent hover:text-[#FF6A00] hover:border-[#FF6A00]/40'
    }`;

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-black/[0.08]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Brand Wordmark */}
        <button
          type="button"
          onClick={() => navigate('home')}
          className="inline-flex items-center gap-2 text-xl font-extrabold tracking-tight text-[#FF6A00] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF6A00] rounded-md"
          aria-label="JR Mobile Home"
        >
          <span className="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-[#FF6A00] text-white text-sm font-extrabold tracking-tighter">
            JR
          </span>
          <span>JR Mobile</span>
        </button>

        {/* Zone 2: Primary Desktop Navigation */}
        <nav
          aria-label="Primary Navigation"
          className="hidden lg:flex items-center gap-7"
        >
          <button
            type="button"
            onClick={() => navigate('home')}
            className={navLinkClass(page === 'home')}
          >
            Home
          </button>

          <button
            type="button"
            onClick={() => navigate('shop', { series: 'All', search: '' })}
            className={navLinkClass(page === 'shop')}
          >
            Shop
          </button>

          {/* iPhone Categories Dropdown */}
          <div className="relative" ref={dropdownRef}>
            <button
              type="button"
              onClick={() => setDropdownOpen((o) => !o)}
              aria-expanded={dropdownOpen}
              className="inline-flex items-center gap-1 text-sm font-medium text-[#111113]/80 hover:text-[#FF6A00] whitespace-nowrap shrink-0 py-1 transition-colors"
            >
              <span>iPhone Categories</span>
              <ChevronDown
                className={`w-4 h-4 transition-transform duration-150 ${
                  dropdownOpen ? 'rotate-180 text-[#FF6A00]' : ''
                }`}
                aria-hidden="true"
              />
            </button>

            {dropdownOpen && (
              <div
                role="menu"
                className="absolute left-0 top-full mt-2 w-52 bg-white border border-black/[0.08] rounded-xl shadow-[0_18px_40px_-12px_rgba(17,17,19,0.16)] py-2 z-50"
              >
                {IPHONE_CATEGORIES.map((series) => (
                  <button
                    key={series}
                    type="button"
                    role="menuitem"
                    onClick={() => handleCategorySelect(series)}
                    className="w-full text-left px-4 py-2.5 text-sm text-[#111113] hover:bg-[#F5F5F7] hover:text-[#FF6A00] transition-colors flex items-center justify-between"
                  >
                    <span>{series}</span>
                    <span className="text-xs text-[#6E6E73]">Series</span>
                  </button>
                ))}
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={() => navigate('about')}
            className={navLinkClass(page === 'about')}
          >
            About Us
          </button>

          <button
            type="button"
            onClick={() => navigate('contact')}
            className={navLinkClass(page === 'contact')}
          >
            Contact
          </button>
        </nav>

        {/* Zone 3: Action Icons & Auth */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          {/* Search Trigger */}
          <button
            type="button"
            onClick={() => setSearchOpen((o) => !o)}
            aria-label={searchOpen ? 'Close search bar' : 'Open search bar'}
            aria-expanded={searchOpen}
            className="w-10 h-10 inline-flex items-center justify-center rounded-lg text-[#111113] hover:bg-[#F5F5F7] hover:text-[#FF6A00] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF6A00]"
          >
            {searchOpen ? <X className="w-5 h-5" /> : <Search className="w-5 h-5" />}
          </button>

          {/* Cart Button with Count Badge */}
          <button
            type="button"
            onClick={() => navigate('cart')}
            aria-label={`Shopping cart with ${cartCount} items`}
            className="relative w-10 h-10 inline-flex items-center justify-center rounded-lg text-[#111113] hover:bg-[#F5F5F7] hover:text-[#FF6A00] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF6A00]"
          >
            <ShoppingBag className="w-5 h-5" />
            {cartCount > 0 && (
              <span className="absolute -top-0.5 -right-0.5 min-w-[18px] h-[18px] px-1 rounded-full bg-[#FF6A00] text-white text-[11px] font-bold flex items-center justify-center tabular-nums">
                {cartCount}
              </span>
            )}
          </button>

          {/* Auth Control */}
          {currentUser ? (
            <div className="flex items-center gap-1.5 sm:gap-2">
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  setDropdownOpen(false);
                  setSearchOpen(false);
                  navigate('account');
                }}
                className="inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-2 rounded-lg text-xs font-semibold text-[#111113] bg-[#F5F5F7] hover:bg-[#EAEAEF] transition-colors whitespace-nowrap shrink-0 max-w-[120px] sm:max-w-[150px]"
              >
                <UserIcon className="w-3.5 h-3.5 text-[#FF6A00] shrink-0" aria-hidden="true" />
                <span className="truncate">{currentUser.name.split(' ')[0]}</span>
              </button>
              <button
                type="button"
                onClick={logoutUser}
                aria-label="Logout"
                className="hidden sm:inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-semibold text-[#6E6E73] hover:text-red-600 hover:bg-red-50 transition-colors whitespace-nowrap shrink-0"
              >
                <LogOut className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Logout</span>
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                setDropdownOpen(false);
                setSearchOpen(false);
                navigate('login');
              }}
              className="inline-flex items-center gap-1.5 px-3 sm:px-4 py-2 rounded-lg text-xs font-semibold text-white bg-[#111113] hover:bg-[#FF6A00] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF6A00]"
            >
              <UserIcon className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Login</span>
            </button>
          )}

          {/* Mobile Hamburger Menu Button */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((o) => !o)}
            aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileMenuOpen}
            className="lg:hidden w-10 h-10 inline-flex items-center justify-center rounded-lg text-[#111113] hover:bg-[#F5F5F7] transition-colors"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Expandable Search Bar */}
      {searchOpen && (
        <div className="border-t border-black/[0.06] bg-white">
          <form
            onSubmit={handleSearchSubmit}
            className="max-w-3xl mx-auto px-4 sm:px-6 py-3 flex items-center gap-3"
          >
            <Search className="w-4 h-4 text-[#6E6E73] shrink-0" aria-hidden="true" />
            <input
              ref={searchInputRef}
              type="text"
              value={searchText}
              onChange={(e) => setSearchText(e.target.value)}
              placeholder="Search iPhone 17 Pro Max, iPhone 15, 256GB..."
              className="flex-1 bg-transparent text-sm text-[#111113] placeholder:text-[#6E6E73] focus:outline-none"
            />
            <button
              type="submit"
              className="px-4 py-1.5 rounded-lg bg-[#FF6A00] text-white text-xs font-semibold hover:bg-[#E55E00] transition-colors whitespace-nowrap shrink-0"
            >
              Search
            </button>
          </form>
        </div>
      )}

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-black/[0.08] bg-white px-4 py-4 space-y-2 max-h-[80vh] overflow-y-auto">
          <button
            type="button"
            onClick={() => {
              navigate('home');
              setMobileMenuOpen(false);
            }}
            className="w-full text-left px-3 py-2.5 rounded-lg text-sm font-medium text-[#111113] hover:bg-[#F5F5F7]"
          >
            Home
          </button>
          <button
            type="button"
            onClick={() => {
              navigate('shop', { series: 'All', search: '' });
              setMobileMenuOpen(false);
            }}
            className="w-full text-left px-3 py-2.5 rounded-lg text-sm font-medium text-[#111113] hover:bg-[#F5F5F7]"
          >
            Shop All iPhones
          </button>

          <div>
            <button
              type="button"
              onClick={() => setMobileCatOpen((o) => !o)}
              className="w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-sm font-medium text-[#111113] hover:bg-[#F5F5F7]"
            >
              <span>iPhone Categories</span>
              <ChevronDown
                className={`w-4 h-4 transition-transform ${mobileCatOpen ? 'rotate-180' : ''}`}
              />
            </button>
            {mobileCatOpen && (
              <div className="pl-4 mt-1 space-y-1 border-l border-black/10 ml-3">
                {IPHONE_CATEGORIES.map((series) => (
                  <button
                    key={series}
                    type="button"
                    onClick={() => handleCategorySelect(series)}
                    className="w-full text-left px-3 py-2 rounded-lg text-sm text-[#6E6E73] hover:text-[#FF6A00] hover:bg-[#F5F5F7]"
                  >
                    {series}
                  </button>
                ))}
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={() => {
              navigate('about');
              setMobileMenuOpen(false);
            }}
            className="w-full text-left px-3 py-2.5 rounded-lg text-sm font-medium text-[#111113] hover:bg-[#F5F5F7]"
          >
            About Us
          </button>
          <button
            type="button"
            onClick={() => {
              navigate('contact');
              setMobileMenuOpen(false);
            }}
            className="w-full text-left px-3 py-2.5 rounded-lg text-sm font-medium text-[#111113] hover:bg-[#F5F5F7]"
          >
            Contact
          </button>

          <div className="pt-3 border-t border-black/[0.08] flex flex-col gap-2">
            {currentUser ? (
              <>
                <button
                  type="button"
                  onClick={() => {
                    navigate('account');
                    setMobileMenuOpen(false);
                  }}
                  className="w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-sm font-semibold bg-[#F5F5F7] text-[#111113]"
                >
                  <span>My Account ({currentUser.name})</span>
                  <UserIcon className="w-4 h-4 text-[#FF6A00]" />
                </button>
                <button
                  type="button"
                  onClick={() => {
                    logoutUser();
                    setMobileMenuOpen(false);
                  }}
                  className="w-full text-left px-3 py-2.5 rounded-lg text-sm font-medium text-red-600 hover:bg-red-50"
                >
                  Logout
                </button>
              </>
            ) : (
              <button
                type="button"
                onClick={() => {
                  navigate('login');
                  setMobileMenuOpen(false);
                }}
                className="w-full py-2.5 rounded-lg text-sm font-semibold bg-[#FF6A00] text-white text-center"
              >
                Login / Register
              </button>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
