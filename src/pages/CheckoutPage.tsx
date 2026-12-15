import { useState } from 'react';
import {
  ArrowLeft,
  Banknote,
  Building2,
  CheckCircle2,
  Landmark,
  Loader2,
  Smartphone,
  Upload,
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { formatETB } from '../data/products';
import { PaymentMethod } from '../types';

const PAYMENT_METHODS: {
  id: PaymentMethod;
  name: string;
  subtitle: string;
  badgeText: string;
  badgeBg: string;
  icon: typeof Smartphone;
}[] = [
  {
    id: 'telebirr',
    name: 'Telebirr',
    subtitle: 'Instant mobile money payment via Ethio Telecom Telebirr',
    badgeText: 'telebirr',
    badgeBg: 'bg-[#0099D8] text-white',
    icon: Smartphone,
  },
  {
    id: 'cbe',
    name: 'CBE (Commercial Bank of Ethiopia)',
    subtitle: 'Pay via CBE Birr or Commercial Bank Mobile Banking',
    badgeText: 'CBE',
    badgeBg: 'bg-[#6F2282] text-white',
    icon: Landmark,
  },
  {
    id: 'bank_transfer',
    name: 'Bank Transfer',
    subtitle: 'Direct bank deposit with payment receipt upload',
    badgeText: 'BANK',
    badgeBg: 'bg-[#111113] text-white',
    icon: Building2,
  },
  {
    id: 'cash_on_delivery',
    name: 'Cash on Delivery',
    subtitle: 'Inspect your sealed iPhone first and pay upon delivery',
    badgeText: 'COD',
    badgeBg: 'bg-[#FF6A00] text-white',
    icon: Banknote,
  },
];

export function CheckoutPage() {
  const {
    cart,
    currentUser,
    subtotalETB,
    discountAmountETB,
    promoCode,
    deliveryFeeETB,
    totalETB,
    placeOrder,
    navigate,
  } = useStore();

  const [fullName, setFullName] = useState(currentUser?.name || '');
  const [phone, setPhone] = useState(currentUser?.phone || '');
  const [email, setEmail] = useState(currentUser?.email || '');
  const [city, setCity] = useState('Addis Ababa');
  const [address, setAddress] = useState(currentUser?.address || '');
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('telebirr');
  const [paymentProofName, setPaymentProofName] = useState<string>('');
  const [paymentProofPreview, setPaymentProofPreview] = useState<string>('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);

  if (cart.length === 0) {
    return (
      <div className="bg-white min-h-[65vh] flex items-center justify-center px-4">
        <div className="text-center space-y-4">
          <h1 className="text-2xl font-bold text-[#111113]">No items to checkout</h1>
          <button
            type="button"
            onClick={() => navigate('shop')}
            className="px-6 py-3 rounded-xl bg-[#FF6A00] text-white text-sm font-bold"
          >
            Browse iPhones
          </button>
        </div>
      </div>
    );
  }

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setPaymentProofName(file.name);
    if (file.type.startsWith('image/')) {
      const reader = new FileReader();
      reader.onload = () => {
        if (typeof reader.result === 'string') {
          setPaymentProofPreview(reader.result);
        }
      };
      reader.readAsDataURL(file);
    } else {
      setPaymentProofPreview('');
    }
    setErrors((prev) => ({ ...prev, proof: '' }));
  };

  const validate = () => {
    const nextErrors: Record<string, string> = {};
    if (fullName.trim().length < 2) {
      nextErrors.fullName = 'Please enter your full name.';
    }
    const cleanPhone = phone.replace(/\s+/g, '');
    if (!/^(\+?251|0)?9\d{8}$/.test(cleanPhone) && cleanPhone.length < 9) {
      nextErrors.phone = 'Enter a valid Ethiopian phone number (e.g. +251968441622).';
    }
    if (!city.trim()) {
      nextErrors.city = 'Please enter your delivery city.';
    }
    if (address.trim().length < 5) {
      nextErrors.address = 'Please enter a complete street or subcity address.';
    }
    if (paymentMethod === 'bank_transfer' && !paymentProofName) {
      nextErrors.proof = 'Please upload your bank transfer receipt or screenshot.';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handlePlaceOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setSubmitting(true);
    window.setTimeout(() => {
      placeOrder({
        delivery: {
          fullName: fullName.trim(),
          phone: phone.trim(),
          city: city.trim(),
          address: address.trim(),
        },
        paymentMethod,
        paymentProofName: paymentProofName || undefined,
        paymentProofPreview: paymentProofPreview || undefined,
        customerEmail: email.trim() || undefined,
      });
      setSubmitting(false);
      navigate('confirmation');
    }, 550);
  };

  return (
    <div className="bg-white min-h-[75vh]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-14">
        <button
          type="button"
          onClick={() => navigate('cart')}
          className="inline-flex items-center gap-2 text-xs font-semibold text-[#6E6E73] hover:text-[#FF6A00] mb-6"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          <span>Back to Cart</span>
        </button>

        <h1 className="text-3xl font-extrabold tracking-tight text-[#111113] mb-8">
          Checkout &amp; Payment
        </h1>

        <form
          onSubmit={handlePlaceOrder}
          noValidate
          className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start"
        >
          {/* Left: Delivery & Payment Method */}
          <div className="lg:col-span-7 space-y-8">
            {/* Delivery Information */}
            <section className="p-6 sm:p-8 rounded-3xl border border-black/[0.08] bg-white space-y-5">
              <h2 className="text-lg font-bold text-[#111113]">
                1. Delivery Information
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="checkout-name"
                    className="block text-xs font-semibold text-[#111113] mb-1.5"
                  >
                    Full Name
                  </label>
                  <input
                    id="checkout-name"
                    type="text"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Abebe Bikila"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#F5F5F7] border border-transparent focus:border-[#FF6A00] focus:bg-white text-sm focus:outline-none"
                  />
                  {errors.fullName && (
                    <p className="text-xs text-red-600 mt-1">{errors.fullName}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="checkout-phone"
                    className="block text-xs font-semibold text-[#111113] mb-1.5"
                  >
                    Phone Number
                  </label>
                  <input
                    id="checkout-phone"
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+251 9XX XXX XXX"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#F5F5F7] border border-transparent focus:border-[#FF6A00] focus:bg-white text-sm focus:outline-none"
                  />
                  {errors.phone && (
                    <p className="text-xs text-red-600 mt-1">{errors.phone}</p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="checkout-city"
                    className="block text-xs font-semibold text-[#111113] mb-1.5"
                  >
                    City
                  </label>
                  <select
                    id="checkout-city"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#F5F5F7] border border-transparent focus:border-[#FF6A00] focus:bg-white text-sm focus:outline-none"
                  >
                    <option value="Addis Ababa">Addis Ababa</option>
                    <option value="Adama">Adama</option>
                    <option value="Bahir Dar">Bahir Dar</option>
                    <option value="Hawassa">Hawassa</option>
                    <option value="Dire Dawa">Dire Dawa</option>
                    <option value="Mekelle">Mekelle</option>
                    <option value="Gondar">Gondar</option>
                    <option value="Jimma">Jimma</option>
                  </select>
                  {errors.city && (
                    <p className="text-xs text-red-600 mt-1">{errors.city}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="checkout-email"
                    className="block text-xs font-semibold text-[#111113] mb-1.5"
                  >
                    Email (Optional receipt)
                  </label>
                  <input
                    id="checkout-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#F5F5F7] border border-transparent focus:border-[#FF6A00] focus:bg-white text-sm focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="checkout-address"
                  className="block text-xs font-semibold text-[#111113] mb-1.5"
                >
                  Street / Subcity / Landmark Address
                </label>
                <input
                  id="checkout-address"
                  type="text"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="Bole Subcity, Woreda 03, near Edna Mall"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#F5F5F7] border border-transparent focus:border-[#FF6A00] focus:bg-white text-sm focus:outline-none"
                />
                {errors.address && (
                  <p className="text-xs text-red-600 mt-1">{errors.address}</p>
                )}
              </div>
            </section>

            {/* Payment Method */}
            <section className="p-6 sm:p-8 rounded-3xl border border-black/[0.08] bg-white space-y-5">
              <h2 className="text-lg font-bold text-[#111113]">
                2. Payment Method
              </h2>

              <div className="space-y-3">
                {PAYMENT_METHODS.map((method) => {
                  const selected = paymentMethod === method.id;
                  const Icon = method.icon;
                  return (
                    <label
                      key={method.id}
                      className={`flex items-start gap-4 p-4 rounded-2xl border cursor-pointer transition-all ${
                        selected
                          ? 'border-[#FF6A00] bg-[#FF6A00]/[0.04] ring-1 ring-[#FF6A00]'
                          : 'border-black/10 hover:border-black/25 bg-white'
                      }`}
                    >
                      <input
                        type="radio"
                        name="paymentMethod"
                        value={method.id}
                        checked={selected}
                        onChange={() => setPaymentMethod(method.id)}
                        className="mt-1 accent-[#FF6A00]"
                      />

                      <div
                        className={`w-12 h-9 rounded-lg flex items-center justify-center text-[11px] font-extrabold tracking-tight shrink-0 ${method.badgeBg}`}
                      >
                        {method.badgeText}
                      </div>

                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2">
                          <span className="text-sm font-bold text-[#111113]">
                            {method.name}
                          </span>
                        </div>
                        <p className="text-xs text-[#6E6E73] mt-0.5">
                          {method.subtitle}
                        </p>
                      </div>

                      <Icon
                        className={`w-5 h-5 shrink-0 ${
                          selected ? 'text-[#FF6A00]' : 'text-[#6E6E73]'
                        }`}
                        aria-hidden="true"
                      />
                    </label>
                  );
                })}
              </div>

              {/* Payment Method Specific Instructions */}
              {paymentMethod === 'telebirr' && (
                <div className="p-4 rounded-2xl bg-[#F5F5F7] text-xs text-[#111113] space-y-1.5">
                  <p className="font-bold">Telebirr Merchant Pay Instructions</p>
                  <p className="text-[#6E6E73]">
                    Send <span className="font-semibold text-[#111113] tabular-nums">{formatETB(totalETB)}</span> to JR Mobile Merchant ID <span className="font-mono font-semibold text-[#111113]">884210</span> or Telebirr phone <span className="font-mono font-semibold text-[#111113]">+251968441622</span>.
                  </p>
                </div>
              )}

              {paymentMethod === 'cbe' && (
                <div className="p-4 rounded-2xl bg-[#F5F5F7] text-xs text-[#111113] space-y-1.5">
                  <p className="font-bold">Commercial Bank of Ethiopia (CBE)</p>
                  <p className="text-[#6E6E73]">
                    Account Name: <span className="font-semibold text-[#111113]">JR Mobile Electronics</span> · Account No: <span className="font-mono font-semibold text-[#111113]">1000482910447</span>
                  </p>
                </div>
              )}

              {paymentMethod === 'bank_transfer' && (
                <div className="p-5 rounded-2xl bg-[#F5F5F7] space-y-4">
                  <div className="space-y-1 text-xs">
                    <p className="font-bold text-[#111113]">Bank Transfer Account Details</p>
                    <p className="text-[#6E6E73]">
                      CBE Account: <span className="font-mono font-semibold text-[#111113]">1000482910447</span> (JR Mobile Electronics)
                    </p>
                    <p className="text-[#6E6E73]">
                      Awash Bank: <span className="font-mono font-semibold text-[#111113]">0132098441200</span> (JR Mobile Electronics)
                    </p>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-[#111113] mb-2">
                      Upload Payment Proof (Screenshot or Receipt)
                    </label>
                    <label className="flex items-center justify-center gap-2.5 p-4 rounded-xl border-2 border-dashed border-black/15 bg-white hover:border-[#FF6A00] cursor-pointer transition-colors">
                      <Upload className="w-4 h-4 text-[#FF6A00]" aria-hidden="true" />
                      <span className="text-xs font-semibold text-[#111113]">
                        {paymentProofName || 'Choose receipt image or PDF'}
                      </span>
                      <input
                        type="file"
                        accept="image/*,.pdf"
                        onChange={handleFileChange}
                        className="sr-only"
                      />
                    </label>
                    {paymentProofPreview && (
                      <div className="mt-3 flex items-center gap-3 p-2.5 rounded-xl bg-white border border-black/10">
                        <img
                          src={paymentProofPreview}
                          alt="Uploaded payment proof preview"
                          className="w-12 h-12 rounded-lg object-cover"
                        />
                        <div className="text-xs">
                          <p className="font-semibold text-emerald-700 flex items-center gap-1">
                            <CheckCircle2 className="w-3.5 h-3.5" />
                            <span>Proof attached</span>
                          </p>
                          <p className="text-[#6E6E73] truncate max-w-[200px]">
                            {paymentProofName}
                          </p>
                        </div>
                      </div>
                    )}
                    {errors.proof && (
                      <p className="text-xs text-red-600 mt-1.5">{errors.proof}</p>
                    )}
                  </div>
                </div>
              )}

              {paymentMethod === 'cash_on_delivery' && (
                <div className="p-4 rounded-2xl bg-[#F5F5F7] text-xs text-[#6E6E73]">
                  Inspect your factory-sealed iPhone and verify the Apple serial number with our courier before paying in cash or mobile transfer at your doorstep.
                </div>
              )}
            </section>
          </div>

          {/* Right: Order Summary */}
          <aside className="lg:col-span-5 bg-[#F5F5F7] rounded-3xl p-6 sm:p-8 border border-black/[0.06] space-y-6 sticky top-24">
            <h2 className="text-lg font-bold text-[#111113]">Order Summary</h2>

            <div className="space-y-3 max-h-72 overflow-y-auto pr-1">
              {cart.map((item) => (
                <div
                  key={item.key}
                  className="flex items-center justify-between gap-3 text-sm"
                >
                  <div className="min-w-0">
                    <p className="font-semibold text-[#111113] truncate">
                      {item.name} × {item.quantity}
                    </p>
                    <p className="text-xs text-[#6E6E73]">
                      {item.storage} · {item.color.name}
                    </p>
                  </div>
                  <span className="font-bold text-[#111113] tabular-nums shrink-0">
                    {formatETB(item.unitPriceETB * item.quantity)}
                  </span>
                </div>
              ))}
            </div>

            <div className="pt-4 border-t border-black/[0.08] space-y-2.5 text-sm">
              <div className="flex justify-between text-[#6E6E73]">
                <span>Subtotal</span>
                <span className="font-semibold text-[#111113] tabular-nums">
                  {formatETB(subtotalETB)}
                </span>
              </div>
              {discountAmountETB > 0 && (
                <div className="flex justify-between text-emerald-700">
                  <span>Discount ({promoCode})</span>
                  <span className="font-semibold tabular-nums">
                    −{formatETB(discountAmountETB)}
                  </span>
                </div>
              )}
              <div className="flex justify-between text-[#6E6E73]">
                <span>Delivery</span>
                <span className="font-semibold text-[#111113] tabular-nums">
                  {deliveryFeeETB === 0 ? 'Free' : formatETB(deliveryFeeETB)}
                </span>
              </div>
              <div className="pt-3 border-t border-black/[0.08] flex justify-between items-center">
                <span className="text-base font-bold text-[#111113]">Total Due</span>
                <span className="text-xl font-extrabold text-[#111113] tabular-nums">
                  {formatETB(totalETB)}
                </span>
              </div>
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="w-full py-3.5 px-6 rounded-xl bg-[#FF6A00] hover:bg-[#E55E00] disabled:opacity-70 text-white text-sm font-bold inline-flex items-center justify-center gap-2 transition-colors"
            >
              {submitting ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                  <span>Confirming Order...</span>
                </>
              ) : (
                <span>Place Order · {formatETB(totalETB)}</span>
              )}
            </button>
          </aside>
        </form>
      </div>
    </div>
  );
}
