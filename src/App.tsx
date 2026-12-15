/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { CheckCircle2, AlertCircle, Info } from 'lucide-react';
import { StoreProvider, useStore } from './context/StoreContext';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { HomePage } from './pages/HomePage';
import { ShopPage } from './pages/ShopPage';
import { ProductDetailsPage } from './pages/ProductDetailsPage';
import { CartPage } from './pages/CartPage';
import { CheckoutPage } from './pages/CheckoutPage';
import { OrderConfirmationPage } from './pages/OrderConfirmationPage';
import { AccountPage, LoginPage, RegisterPage } from './pages/AuthPages';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';

function StorefrontShell() {
  const { page, toast } = useStore();

  const renderPage = () => {
    switch (page) {
      case 'home':
        return <HomePage />;
      case 'shop':
        return <ShopPage />;
      case 'product':
        return <ProductDetailsPage />;
      case 'cart':
        return <CartPage />;
      case 'checkout':
        return <CheckoutPage />;
      case 'confirmation':
        return <OrderConfirmationPage />;
      case 'login':
        return <LoginPage />;
      case 'register':
        return <RegisterPage />;
      case 'account':
        return <AccountPage />;
      case 'about':
        return <AboutPage />;
      case 'contact':
        return <ContactPage />;
      default:
        return <HomePage />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#111113]">
      <Navbar />
      <main className="flex-1">{renderPage()}</main>
      <Footer />

      {/* Subtle Feedback Toast */}
      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 right-5 z-50 max-w-sm px-4 py-3 rounded-2xl bg-[#111113] text-white text-xs font-semibold shadow-xl border border-white/10 flex items-center gap-2.5"
        >
          {toast.tone === 'success' && (
            <CheckCircle2 className="w-4 h-4 text-[#FF6A00] shrink-0" aria-hidden="true" />
          )}
          {toast.tone === 'error' && (
            <AlertCircle className="w-4 h-4 text-red-400 shrink-0" aria-hidden="true" />
          )}
          {toast.tone === 'info' && (
            <Info className="w-4 h-4 text-white/80 shrink-0" aria-hidden="true" />
          )}
          <span>{toast.text}</span>
        </div>
      )}
    </div>
  );
}

export default function App() {
  return (
    <StoreProvider>
      <StorefrontShell />
    </StoreProvider>
  );
}
