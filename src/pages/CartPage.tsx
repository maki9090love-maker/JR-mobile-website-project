import { useState } from 'react';
import {
  ArrowRight,
  Minus,
  Plus,
  ShoppingBag,
  Tag,
  Trash2,
  X,
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import {
  FREE_DELIVERY_THRESHOLD_ETB,
  formatETB,
} from '../data/products';
import { ResilientImage } from '../components/ResilientImage';

export function CartPage() {
  const {
    cart,
    subtotalETB,
    deliveryFeeETB,
    promoCode,
    discountAmountETB,
    totalETB,
    updateCartQuantity,
    removeFromCart,
    applyPromoCode,
    removePromoCode,
    navigate,
  } = useStore();

  const [codeInput, setCodeInput] = useState('');
  const [promoFeedback, setPromoFeedback] = useState<{
    ok: boolean;
    message: string;
  } | null>(null);

  const handleApplyPromo = (e: React.FormEvent) => {
    e.preventDefault();
    const res = applyPromoCode(codeInput);
    setPromoFeedback(res);
    if (res.ok) {
      setCodeInput('');
    }
  };

  if (cart.length === 0) {
    return (
      <div className="bg-white min-h-[70vh] flex items-center justify-center px-4 py-16">
        <div className="max-w-md w-full text-center space-y-5 p-8 rounded-3xl bg-[#F5F5F7] border border-black/[0.06]">
          <div className="w-14 h-14 rounded-2xl bg-[#FF6A00]/10 text-[#FF6A00] flex items-center justify-center mx-auto">
            <ShoppingBag className="w-7 h-7" aria-hidden="true" />
          </div>
          <h1 className="text-2xl font-extrabold text-[#111113]">
            Your Shopping Cart is Empty
          </h1>
          <p className="text-sm text-[#6E6E73] leading-relaxed">
            Explore our latest genuine Apple iPhones and add your favorite model to get started.
          </p>
          <button
            type="button"
            onClick={() => navigate('shop', { series: 'All', search: '' })}
            className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl bg-[#FF6A00] hover:bg-[#E55E00] text-white text-sm font-bold transition-colors"
          >
            <span>Continue Shopping</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    );
  }

  const remainingForFreeDelivery = Math.max(
    0,
    FREE_DELIVERY_THRESHOLD_ETB - (subtotalETB - discountAmountETB)
  );

  return (
    <div className="bg-white min-h-[75vh]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-14">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-8 border-b border-black/[0.08]">
          <div>
            <h1 className="text-3xl font-extrabold tracking-tight text-[#111113]">
              Shopping Cart
            </h1>
            <p className="text-sm text-[#6E6E73] mt-1">
              {remainingForFreeDelivery === 0
                ? 'Your order qualifies for free express delivery.'
                : `Add ${formatETB(remainingForFreeDelivery)} more to unlock free delivery.`}
            </p>
          </div>
          <button
            type="button"
            onClick={() => navigate('shop')}
            className="text-xs font-semibold text-[#FF6A00] hover:underline whitespace-nowrap shrink-0"
          >
            Continue Shopping
          </button>
        </div>

        <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Cart Items List */}
          <div className="lg:col-span-8 space-y-4">
            {cart.map((item) => (
              <div
                key={item.key}
                className="flex flex-col sm:flex-row sm:items-center gap-5 p-5 rounded-2xl border border-black/[0.08] bg-white"
              >
                <button
                  type="button"
                  onClick={() => navigate('product', { productId: item.productId })}
                  className="w-full sm:w-28 aspect-[4/3] rounded-xl overflow-hidden bg-[#F5F5F7] shrink-0"
                >
                  <ResilientImage
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover"
                  />
                </button>

                <div className="flex-1 min-w-0 space-y-1.5">
                  <button
                    type="button"
                    onClick={() => navigate('product', { productId: item.productId })}
                    className="text-base font-bold text-[#111113] hover:text-[#FF6A00] transition-colors text-left"
                  >
                    {item.name}
                  </button>
                  <div className="flex flex-wrap items-center gap-2 text-xs text-[#6E6E73]">
                    <span>{item.storage}</span>
                    <span aria-hidden="true">·</span>
                    <span className="inline-flex items-center gap-1.5">
                      <span
                        className="w-3 h-3 rounded-full border border-black/15"
                        style={{ backgroundColor: item.color.hex }}
                      />
                      <span>{item.color.name}</span>
                    </span>
                  </div>
                  <p className="text-sm font-semibold text-[#111113] tabular-nums pt-1">
                    {formatETB(item.unitPriceETB)} each
                  </p>
                </div>

                {/* Quantity & Remove */}
                <div className="flex items-center justify-between sm:justify-end gap-4 pt-2 sm:pt-0 border-t sm:border-t-0 border-black/[0.06]">
                  <div className="inline-flex items-center rounded-xl bg-[#F5F5F7] border border-black/[0.08] h-10">
                    <button
                      type="button"
                      onClick={() => updateCartQuantity(item.key, item.quantity - 1)}
                      aria-label={`Decrease quantity for ${item.name}`}
                      className="w-9 h-full inline-flex items-center justify-center text-[#111113] hover:text-[#FF6A00]"
                    >
                      <Minus className="w-3.5 h-3.5" />
                    </button>
                    <span className="w-8 text-center text-xs font-bold tabular-nums">
                      {item.quantity}
                    </span>
                    <button
                      type="button"
                      onClick={() => updateCartQuantity(item.key, item.quantity + 1)}
                      aria-label={`Increase quantity for ${item.name}`}
                      className="w-9 h-full inline-flex items-center justify-center text-[#111113] hover:text-[#FF6A00]"
                    >
                      <Plus className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  <p className="text-sm font-bold text-[#111113] tabular-nums min-w-[100px] text-right">
                    {formatETB(item.unitPriceETB * item.quantity)}
                  </p>

                  <button
                    type="button"
                    onClick={() => removeFromCart(item.key)}
                    aria-label={`Remove ${item.name}`}
                    className="w-9 h-9 rounded-lg inline-flex items-center justify-center text-[#6E6E73] hover:text-red-600 hover:bg-red-50 transition-colors"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Order Summary Sidebar */}
          <aside className="lg:col-span-4 bg-[#F5F5F7] rounded-3xl p-6 sm:p-7 border border-black/[0.06] space-y-6 sticky top-24">
            <h2 className="text-lg font-bold text-[#111113]">Order Summary</h2>

            {/* Discount Code Input */}
            <form onSubmit={handleApplyPromo} className="space-y-2">
              <label
                htmlFor="promo-code"
                className="block text-xs font-semibold text-[#111113]"
              >
                Discount Code (try <span className="text-[#FF6A00]">JR10</span>)
              </label>
              <div className="flex gap-2">
                <div className="relative flex-1">
                  <Tag
                    className="w-3.5 h-3.5 text-[#6E6E73] absolute left-3 top-1/2 -translate-y-1/2"
                    aria-hidden="true"
                  />
                  <input
                    id="promo-code"
                    type="text"
                    value={codeInput}
                    onChange={(e) => setCodeInput(e.target.value)}
                    placeholder="Enter code"
                    className="w-full pl-9 pr-3 py-2.5 rounded-xl bg-white border border-black/10 text-xs font-medium uppercase placeholder:normal-case focus:outline-none focus:border-[#FF6A00]"
                  />
                </div>
                <button
                  type="submit"
                  className="px-4 py-2.5 rounded-xl bg-[#111113] hover:bg-[#FF6A00] text-white text-xs font-semibold transition-colors whitespace-nowrap shrink-0"
                >
                  Apply
                </button>
              </div>
              {promoFeedback && (
                <p
                  className={`text-xs font-medium ${
                    promoFeedback.ok ? 'text-emerald-700' : 'text-red-600'
                  }`}
                >
                  {promoFeedback.message}
                </p>
              )}
              {promoCode && (
                <div className="flex items-center justify-between px-3 py-2 rounded-xl bg-emerald-50 border border-emerald-200 text-xs text-emerald-800">
                  <span className="font-semibold">Applied: {promoCode}</span>
                  <button
                    type="button"
                    onClick={() => {
                      removePromoCode();
                      setPromoFeedback(null);
                    }}
                    aria-label="Remove discount code"
                    className="hover:text-red-600"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                </div>
              )}
            </form>

            {/* Totals Breakdown */}
            <div className="space-y-3 pt-4 border-t border-black/[0.08] text-sm">
              <div className="flex items-center justify-between text-[#6E6E73]">
                <span>Subtotal</span>
                <span className="font-semibold text-[#111113] tabular-nums">
                  {formatETB(subtotalETB)}
                </span>
              </div>

              {discountAmountETB > 0 && (
                <div className="flex items-center justify-between text-emerald-700">
                  <span>Discount ({promoCode})</span>
                  <span className="font-semibold tabular-nums">
                    −{formatETB(discountAmountETB)}
                  </span>
                </div>
              )}

              <div className="flex items-center justify-between text-[#6E6E73]">
                <span>Delivery Fee</span>
                <span className="font-semibold text-[#111113] tabular-nums">
                  {deliveryFeeETB === 0 ? 'Free' : formatETB(deliveryFeeETB)}
                </span>
              </div>

              <div className="pt-3 border-t border-black/[0.08] flex items-center justify-between">
                <span className="text-base font-bold text-[#111113]">Total</span>
                <span className="text-xl font-extrabold text-[#111113] tabular-nums">
                  {formatETB(totalETB)}
                </span>
              </div>
            </div>

            <button
              type="button"
              onClick={() => navigate('checkout')}
              className="w-full py-3.5 px-6 rounded-xl bg-[#FF6A00] hover:bg-[#E55E00] text-white text-sm font-bold inline-flex items-center justify-center gap-2 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF6A00]"
            >
              <span>Proceed to Checkout</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </aside>
        </div>
      </div>
    </div>
  );
}
