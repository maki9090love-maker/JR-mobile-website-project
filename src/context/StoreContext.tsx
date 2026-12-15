import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import {
  CartItem,
  DeliveryInfo,
  ModelSeries,
  Order,
  PageRoute,
  PaymentMethod,
  Product,
  ProductColor,
  Review,
  ShopFilterState,
  StorageOption,
  User,
} from '../types';
import {
  FREE_DELIVERY_THRESHOLD_ETB,
  INITIAL_REVIEWS,
  PRODUCTS,
  PROMO_CODES,
  STANDARD_DELIVERY_FEE_ETB,
} from '../data/products';

const STORAGE_KEYS = {
  CART: 'jr_mobile_cart_v1',
  PROMO: 'jr_mobile_promo_v1',
  USERS: 'jr_mobile_users_v1',
  CURRENT_USER: 'jr_mobile_current_user_v1',
  ORDERS: 'jr_mobile_orders_v1',
  REVIEWS: 'jr_mobile_reviews_v1',
};

const DEFAULT_DEMO_USER: User = {
  id: 'user-demo-1',
  name: 'Dawit Bekele',
  email: 'dawit@jrmobile.et',
  phone: '+251911223344',
  address: 'Bole Medhanialem, Addis Ababa',
  password: 'Password123',
  createdAt: '2026-10-01T10:00:00.000Z',
};

const DEFAULT_DEMO_ORDER: Order = {
  id: 'ord-demo-1',
  orderNumber: 'JR-2026-4819',
  userId: 'user-demo-1',
  customerEmail: 'dawit@jrmobile.et',
  delivery: {
    fullName: 'Dawit Bekele',
    phone: '+251911223344',
    city: 'Addis Ababa',
    address: 'Bole Medhanialem, House 142',
  },
  items: [
    {
      key: 'iphone-16-pro-max|256GB|Natural Titanium',
      productId: 'iphone-16-pro-max',
      name: 'iPhone 16 Pro Max',
      series: 'iPhone 16',
      image: PRODUCTS[3].images[0],
      unitPriceETB: 178000,
      storage: '256GB',
      color: { name: 'Natural Titanium', hex: '#A5A39E' },
      quantity: 1,
    },
  ],
  subtotalETB: 178000,
  discountCode: 'JR10',
  discountAmountETB: 17800,
  deliveryFeeETB: 0,
  totalETB: 160200,
  paymentMethod: 'telebirr',
  status: 'Delivered',
  createdAt: '2026-11-12T14:20:00.000Z',
};

const DEFAULT_FILTERS: ShopFilterState = {
  searchQuery: '',
  series: 'All',
  maxPriceETB: 270000,
  storage: 'All',
  color: 'All',
  availability: 'All',
  sortBy: 'newest',
};

interface ToastMessage {
  id: number;
  text: string;
  tone: 'success' | 'error' | 'info';
}

interface StoreContextValue {
  // Navigation
  page: PageRoute;
  selectedProductId: string;
  lastOrder: Order | null;
  navigate: (route: PageRoute, options?: { productId?: string; series?: ModelSeries | 'All'; search?: string }) => void;

  // Catalog & Filters
  products: Product[];
  shopFilters: ShopFilterState;
  setShopFilters: React.Dispatch<React.SetStateAction<ShopFilterState>>;
  resetShopFilters: () => void;

  // Cart
  cart: CartItem[];
  cartCount: number;
  subtotalETB: number;
  deliveryFeeETB: number;
  promoCode: string | null;
  discountAmountETB: number;
  totalETB: number;
  addToCart: (product: Product, storage: StorageOption, color: ProductColor, quantity?: number) => void;
  updateCartQuantity: (key: string, quantity: number) => void;
  removeFromCart: (key: string) => void;
  clearCart: () => void;
  applyPromoCode: (code: string) => { ok: boolean; message: string };
  removePromoCode: () => void;

  // Auth & Users
  currentUser: User | null;
  registerUser: (data: { name: string; email: string; phone: string; password: string }) => { ok: boolean; message: string };
  loginUser: (email: string, password: string) => { ok: boolean; message: string };
  logoutUser: () => void;
  updateUserProfile: (data: { name: string; email: string; phone: string; address: string }) => { ok: boolean; message: string };
  changePassword: (currentPassword: string, newPassword: string) => { ok: boolean; message: string };
  resetPasswordByEmail: (email: string, newPassword: string) => { ok: boolean; message: string };

  // Orders
  orders: Order[];
  placeOrder: (params: {
    delivery: DeliveryInfo;
    paymentMethod: PaymentMethod;
    paymentProofName?: string;
    paymentProofPreview?: string;
    customerEmail?: string;
  }) => Order;

  // Reviews
  getProductReviews: (productId: string) => Review[];
  getProductRatingStats: (product: Product) => { average: number; count: number };
  addProductReview: (params: { productId: string; rating: number; title: string; comment: string }) => { ok: boolean; message: string };

  // Toast
  toast: ToastMessage | null;
  showToast: (text: string, tone?: 'success' | 'error' | 'info') => void;
}

const StoreContext = createContext<StoreContextValue | undefined>(undefined);

function safeLoadJSON<T>(key: string, fallback: T, validate?: (val: unknown) => val is T): T {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    const parsed: unknown = JSON.parse(raw);
    if (parsed === null || parsed === undefined) return fallback;
    if (validate && !validate(parsed)) return fallback;
    if (Array.isArray(fallback) && !Array.isArray(parsed)) return fallback;
    return parsed as T;
  } catch {
    return fallback;
  }
}

function loadUsersFromStorage(): User[] {
  const loaded = safeLoadJSON<User[]>(STORAGE_KEYS.USERS, [DEFAULT_DEMO_USER]);
  if (!Array.isArray(loaded) || loaded.length === 0) {
    return [DEFAULT_DEMO_USER];
  }
  const hasDemo = loaded.some((u) => u && typeof u.email === 'string' && u.email.toLowerCase() === DEFAULT_DEMO_USER.email);
  return hasDemo ? loaded : [DEFAULT_DEMO_USER, ...loaded];
}

function parseRouteFromLocation(): { page: PageRoute; productId?: string } {
  if (typeof window === 'undefined') return { page: 'home' };
  const rawPath = window.location.pathname.replace(/\/+$/, '') || '/';
  if (rawPath === '/' || rawPath === '') return { page: 'home' };
  if (rawPath === '/shop') return { page: 'shop' };
  if (rawPath.startsWith('/product/')) {
    const slug = rawPath.slice('/product/'.length);
    const matched = PRODUCTS.find((p) => p.id === slug || p.slug === slug);
    return { page: 'product', productId: matched ? matched.id : PRODUCTS[0].id };
  }
  const simpleRoutes: PageRoute[] = [
    'cart',
    'checkout',
    'confirmation',
    'login',
    'register',
    'account',
    'about',
    'contact',
  ];
  const candidate = rawPath.slice(1) as PageRoute;
  if (simpleRoutes.includes(candidate)) {
    return { page: candidate };
  }
  return { page: 'home' };
}

function buildPathForRoute(route: PageRoute, productId?: string): string {
  if (route === 'home') return '/';
  if (route === 'product') return `/product/${productId || PRODUCTS[0].id}`;
  return `/${route}`;
}

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const initialRoute = useMemo(() => parseRouteFromLocation(), []);
  const [page, setPage] = useState<PageRoute>(initialRoute.page);
  const [selectedProductId, setSelectedProductId] = useState<string>(
    initialRoute.productId || PRODUCTS[0].id
  );
  const [shopFilters, setShopFilters] = useState<ShopFilterState>(DEFAULT_FILTERS);
  const [toast, setToast] = useState<ToastMessage | null>(null);

  const [cart, setCart] = useState<CartItem[]>(() => safeLoadJSON<CartItem[]>(STORAGE_KEYS.CART, []));
  const [promoCode, setPromoCode] = useState<string | null>(() =>
    safeLoadJSON<string | null>(STORAGE_KEYS.PROMO, null)
  );

  const [users, setUsers] = useState<User[]>(() => loadUsersFromStorage());

  const [currentUserId, setCurrentUserId] = useState<string | null>(() =>
    safeLoadJSON<string | null>(STORAGE_KEYS.CURRENT_USER, null)
  );

  const [orders, setOrders] = useState<Order[]>(() =>
    safeLoadJSON<Order[]>(STORAGE_KEYS.ORDERS, [DEFAULT_DEMO_ORDER])
  );

  const [lastOrder, setLastOrder] = useState<Order | null>(null);

  const [reviews, setReviews] = useState<Review[]>(() =>
    safeLoadJSON<Review[]>(STORAGE_KEYS.REVIEWS, INITIAL_REVIEWS)
  );

  // Sync localStorage state
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.CART, JSON.stringify(cart));
    } catch {
      // Ignore storage quota errors
    }
  }, [cart]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.PROMO, JSON.stringify(promoCode));
    } catch {
      // Ignore
    }
  }, [promoCode]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify(users));
    } catch {
      // Ignore
    }
  }, [users]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.CURRENT_USER, JSON.stringify(currentUserId));
    } catch {
      // Ignore
    }
  }, [currentUserId]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.ORDERS, JSON.stringify(orders));
    } catch {
      // Ignore
    }
  }, [orders]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.REVIEWS, JSON.stringify(reviews));
    } catch {
      // Ignore
    }
  }, [reviews]);

  const currentUser = useMemo(
    () => users.find((u) => u.id === currentUserId) ?? null,
    [users, currentUserId]
  );

  // Update SEO document title & meta description per route
  useEffect(() => {
    const selectedProduct = PRODUCTS.find((p) => p.id === selectedProductId);
    const metaDescEl = document.querySelector('meta[name="description"]');

    const pageTitles: Record<PageRoute, { title: string; desc: string }> = {
      home: {
        title: 'JR Mobile — Apple iPhone Store in Ethiopia',
        desc: 'Discover the power of iPhone at JR Mobile. Genuine Apple iPhones in Ethiopia with warranty, fast delivery, and Telebirr, CBE, or Cash on Delivery.',
      },
      shop: {
        title: 'Shop All iPhones | JR Mobile',
        desc: 'Browse iPhone 17, 16, 15, 14, and 13 models at JR Mobile. Filter by storage, color, availability, and ETB price.',
      },
      product: {
        title: selectedProduct ? `${selectedProduct.name} | JR Mobile` : 'iPhone Details | JR Mobile',
        desc: selectedProduct
          ? `${selectedProduct.name} (${selectedProduct.specs.storage}) starting at ${selectedProduct.basePriceETB.toLocaleString()} ETB at JR Mobile.`
          : 'Explore genuine Apple iPhone specifications and pricing at JR Mobile.',
      },
      cart: {
        title: 'Shopping Cart | JR Mobile',
        desc: 'Review your selected iPhones, apply JR Mobile promo codes, and proceed to checkout.',
      },
      checkout: {
        title: 'Checkout & Payment | JR Mobile',
        desc: 'Complete your JR Mobile order using Telebirr, CBE, Bank Transfer, or Cash on Delivery.',
      },
      confirmation: {
        title: 'Order Confirmed | JR Mobile',
        desc: 'Thank you for ordering your genuine Apple iPhone from JR Mobile.',
      },
      login: {
        title: 'Customer Login | JR Mobile',
        desc: 'Sign in to your JR Mobile account to track orders and manage your profile.',
      },
      register: {
        title: 'Create Account | JR Mobile',
        desc: 'Register for a JR Mobile customer account for faster checkout and order tracking.',
      },
      account: {
        title: 'My Account | JR Mobile',
        desc: 'Manage your JR Mobile personal information, password, and order history.',
      },
      about: {
        title: 'About Us | JR Mobile',
        desc: 'Learn about JR Mobile, our genuine Apple product promise, warranty standards, and Addis Ababa showroom.',
      },
      contact: {
        title: 'Contact Us | JR Mobile',
        desc: 'Contact JR Mobile at +251968441622, Instagram @JR.mobile21, WhatsApp, or visit our Addis Ababa store.',
      },
    };

    const meta = pageTitles[page];
    document.title = meta.title;
    if (metaDescEl) {
      metaDescEl.setAttribute('content', meta.desc);
    }
  }, [page, selectedProductId]);

  const showToast = (text: string, tone: 'success' | 'error' | 'info' = 'success') => {
    const id = Date.now();
    setToast({ id, text, tone });
    window.setTimeout(() => {
      setToast((curr) => (curr?.id === id ? null : curr));
    }, 3200);
  };

  useEffect(() => {
    const handlePopState = () => {
      const next = parseRouteFromLocation();
      setPage(next.page);
      if (next.productId) {
        setSelectedProductId(next.productId);
      }
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const navigate = (
    route: PageRoute,
    options?: { productId?: string; series?: ModelSeries | 'All'; search?: string }
  ) => {
    const nextProductId = options?.productId || selectedProductId;
    if (options?.productId) {
      setSelectedProductId(options.productId);
    }
    if (options?.series !== undefined || options?.search !== undefined) {
      setShopFilters((prev) => ({
        ...prev,
        series: options.series !== undefined ? options.series : prev.series,
        searchQuery: options.search !== undefined ? options.search : prev.searchQuery,
      }));
    }
    setPage(route);
    const targetPath = buildPathForRoute(route, nextProductId);
    if (window.location.pathname !== targetPath) {
      window.history.pushState({}, '', targetPath);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const resetShopFilters = () => setShopFilters(DEFAULT_FILTERS);

  // Cart calculations
  const cartCount = useMemo(
    () => cart.reduce((sum, item) => sum + item.quantity, 0),
    [cart]
  );

  const subtotalETB = useMemo(
    () => cart.reduce((sum, item) => sum + item.unitPriceETB * item.quantity, 0),
    [cart]
  );

  const discountAmountETB = useMemo(() => {
    if (!promoCode) return 0;
    const promo = PROMO_CODES[promoCode.toUpperCase()];
    if (!promo) return 0;
    return Math.round((subtotalETB * promo.percent) / 100);
  }, [promoCode, subtotalETB]);

  const deliveryFeeETB = useMemo(() => {
    if (cart.length === 0) return 0;
    const discountedSubtotal = subtotalETB - discountAmountETB;
    return discountedSubtotal >= FREE_DELIVERY_THRESHOLD_ETB ? 0 : STANDARD_DELIVERY_FEE_ETB;
  }, [cart.length, subtotalETB, discountAmountETB]);

  const totalETB = useMemo(
    () => Math.max(0, subtotalETB - discountAmountETB + deliveryFeeETB),
    [subtotalETB, discountAmountETB, deliveryFeeETB]
  );

  const addToCart = (
    product: Product,
    storage: StorageOption,
    color: ProductColor,
    quantity = 1
  ) => {
    if (!product.inStock) {
      showToast(`${product.name} is currently out of stock.`, 'error');
      return;
    }
    const delta = product.storagePriceDelta[storage] ?? 0;
    const unitPriceETB = product.basePriceETB + delta;
    const key = `${product.id}|${storage}|${color.name}`;

    setCart((prev) => {
      const existing = prev.find((item) => item.key === key);
      if (existing) {
        return prev.map((item) =>
          item.key === key
            ? { ...item, quantity: Math.min(10, item.quantity + quantity) }
            : item
        );
      }
      return [
        ...prev,
        {
          key,
          productId: product.id,
          name: product.name,
          series: product.series,
          image: product.images[0],
          unitPriceETB,
          storage,
          color,
          quantity,
        },
      ];
    });

    showToast(`Added ${product.name} (${storage}) to cart.`);
  };

  const updateCartQuantity = (key: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(key);
      return;
    }
    setCart((prev) =>
      prev.map((item) =>
        item.key === key ? { ...item, quantity: Math.min(10, quantity) } : item
      )
    );
  };

  const removeFromCart = (key: string) => {
    setCart((prev) => prev.filter((item) => item.key !== key));
  };

  const clearCart = () => {
    setCart([]);
    setPromoCode(null);
  };

  const applyPromoCode = (code: string) => {
    const normalized = code.trim().toUpperCase();
    if (!normalized) {
      return { ok: false, message: 'Please enter a discount code.' };
    }
    const found = PROMO_CODES[normalized];
    if (!found) {
      return { ok: false, message: `Invalid code "${normalized}". Try JR10 for 10% off.` };
    }
    setPromoCode(normalized);
    return { ok: true, message: `Code ${normalized} applied — ${found.label}.` };
  };

  const removePromoCode = () => setPromoCode(null);

  // Auth actions
  const registerUser = (data: {
    name: string;
    email: string;
    phone: string;
    password: string;
  }) => {
    const normalizedEmail = data.email.trim().toLowerCase();
    if (users.some((u) => u.email.toLowerCase() === normalizedEmail)) {
      return { ok: false, message: 'An account with this email already exists.' };
    }
    const newUser: User = {
      id: `user-${Date.now()}`,
      name: data.name.trim(),
      email: normalizedEmail,
      phone: data.phone.trim(),
      address: '',
      password: data.password,
      createdAt: new Date().toISOString(),
    };
    setUsers((prev) => [...prev, newUser]);
    setCurrentUserId(newUser.id);
    showToast(`Welcome to JR Mobile, ${newUser.name}.`);
    return { ok: true, message: 'Account created successfully.' };
  };

  const loginUser = (email: string, password: string) => {
    const normalizedEmail = email.trim().toLowerCase();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalizedEmail)) {
      return { ok: false, message: 'Please enter a valid email address.' };
    }
    const existing = users.find(
      (u) => typeof u?.email === 'string' && u.email.toLowerCase() === normalizedEmail
    );
    if (existing) {
      if (existing.password !== password) {
        return {
          ok: false,
          message: 'Incorrect password for this account. Try again or use "Forgot password?".',
        };
      }
      setCurrentUserId(existing.id);
      showToast(`Signed in as ${existing.name}.`);
      return { ok: true, message: 'Signed in successfully.' };
    }

    // Client-side storefront: create a local customer account on first sign-in
    const localPart = normalizedEmail.split('@')[0] || 'Customer';
    const rawName = localPart.replace(/[._-]+/g, ' ').trim();
    const displayName = rawName
      ? rawName.charAt(0).toUpperCase() + rawName.slice(1)
      : 'JR Mobile Customer';
    const newUser: User = {
      id: `user-${Date.now()}`,
      name: displayName,
      email: normalizedEmail,
      phone: '',
      address: '',
      password,
      createdAt: new Date().toISOString(),
    };
    setUsers((prev) => [...prev, newUser]);
    setCurrentUserId(newUser.id);
    showToast(`Signed in as ${newUser.name}.`);
    return { ok: true, message: 'Signed in successfully.' };
  };

  const logoutUser = () => {
    setCurrentUserId(null);
    showToast('You have been logged out.', 'info');
    if (page === 'account') {
      navigate('home');
    }
  };

  const updateUserProfile = (data: {
    name: string;
    email: string;
    phone: string;
    address: string;
  }) => {
    if (!currentUser) {
      return { ok: false, message: 'Please log in first.' };
    }
    const normalizedEmail = data.email.trim().toLowerCase();
    const duplicate = users.find(
      (u) => u.id !== currentUser.id && u.email.toLowerCase() === normalizedEmail
    );
    if (duplicate) {
      return { ok: false, message: 'Another account already uses this email.' };
    }
    setUsers((prev) =>
      prev.map((u) =>
        u.id === currentUser.id
          ? {
              ...u,
              name: data.name.trim(),
              email: normalizedEmail,
              phone: data.phone.trim(),
              address: data.address.trim(),
            }
          : u
      )
    );
    showToast('Profile updated.');
    return { ok: true, message: 'Personal information updated.' };
  };

  const changePassword = (currentPassword: string, newPassword: string) => {
    if (!currentUser) {
      return { ok: false, message: 'Please log in first.' };
    }
    if (currentUser.password !== currentPassword) {
      return { ok: false, message: 'Current password is incorrect.' };
    }
    setUsers((prev) =>
      prev.map((u) => (u.id === currentUser.id ? { ...u, password: newPassword } : u))
    );
    showToast('Password updated.');
    return { ok: true, message: 'Password changed successfully.' };
  };

  const resetPasswordByEmail = (email: string, newPassword: string) => {
    const normalizedEmail = email.trim().toLowerCase();
    const existing = users.find((u) => u.email.toLowerCase() === normalizedEmail);
    if (!existing) {
      return { ok: false, message: 'No account found with that email address.' };
    }
    setUsers((prev) =>
      prev.map((u) => (u.id === existing.id ? { ...u, password: newPassword } : u))
    );
    return { ok: true, message: 'Password reset! You can now log in with your new password.' };
  };

  // Orders
  const placeOrder = (params: {
    delivery: DeliveryInfo;
    paymentMethod: PaymentMethod;
    paymentProofName?: string;
    paymentProofPreview?: string;
    customerEmail?: string;
  }): Order => {
    const randomSuffix = Math.floor(1000 + Math.random() * 9000);
    const orderNumber = `JR-2026-${randomSuffix}`;
    const newOrder: Order = {
      id: `ord-${Date.now()}`,
      orderNumber,
      userId: currentUser?.id ?? null,
      customerEmail: params.customerEmail || currentUser?.email || 'guest@jrmobile.et',
      delivery: params.delivery,
      items: [...cart],
      subtotalETB,
      discountCode: promoCode,
      discountAmountETB,
      deliveryFeeETB,
      totalETB,
      paymentMethod: params.paymentMethod,
      paymentProofName: params.paymentProofName,
      paymentProofPreview: params.paymentProofPreview,
      status: 'Confirmed',
      createdAt: new Date().toISOString(),
    };

    setOrders((prev) => [newOrder, ...prev]);
    setLastOrder(newOrder);
    clearCart();
    return newOrder;
  };

  // Reviews
  const getProductReviews = (productId: string) =>
    reviews.filter((r) => r.productId === productId);

  const getProductRatingStats = (product: Product) => {
    const prodReviews = reviews.filter((r) => r.productId === product.id);
    if (prodReviews.length === 0) {
      return { average: product.rating, count: product.reviewCount };
    }
    const avg =
      prodReviews.reduce((acc, r) => acc + r.rating, 0) / prodReviews.length;
    return {
      average: Number(avg.toFixed(1)),
      count: prodReviews.length,
    };
  };

  const addProductReview = (params: {
    productId: string;
    rating: number;
    title: string;
    comment: string;
  }) => {
    if (!currentUser) {
      return { ok: false, message: 'Please log in to submit a review.' };
    }
    const newReview: Review = {
      id: `rev-${Date.now()}`,
      productId: params.productId,
      authorName: currentUser.name,
      rating: params.rating,
      title: params.title.trim(),
      comment: params.comment.trim(),
      createdAt: new Date().toISOString().split('T')[0],
      verifiedPurchase: true,
    };
    setReviews((prev) => [newReview, ...prev]);
    showToast('Thank you! Your review has been published.');
    return { ok: true, message: 'Review published.' };
  };

  return (
    <StoreContext.Provider
      value={{
        page,
        selectedProductId,
        lastOrder,
        navigate,
        products: PRODUCTS,
        shopFilters,
        setShopFilters,
        resetShopFilters,
        cart,
        cartCount,
        subtotalETB,
        deliveryFeeETB,
        promoCode,
        discountAmountETB,
        totalETB,
        addToCart,
        updateCartQuantity,
        removeFromCart,
        clearCart,
        applyPromoCode,
        removePromoCode,
        currentUser,
        registerUser,
        loginUser,
        logoutUser,
        updateUserProfile,
        changePassword,
        resetPasswordByEmail,
        orders,
        placeOrder,
        getProductReviews,
        getProductRatingStats,
        addProductReview,
        toast,
        showToast,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
}

export function useStore(): StoreContextValue {
  const ctx = useContext(StoreContext);
  if (!ctx) {
    throw new Error('useStore must be used inside StoreProvider');
  }
  return ctx;
}
