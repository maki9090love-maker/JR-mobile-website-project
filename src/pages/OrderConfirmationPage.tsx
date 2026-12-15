import { CheckCircle2, ArrowRight, PackageCheck } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { formatETB } from '../data/products';

const PAYMENT_LABELS: Record<string, string> = {
  telebirr: 'Telebirr',
  cbe: 'CBE (Commercial Bank of Ethiopia)',
  bank_transfer: 'Bank Transfer',
  cash_on_delivery: 'Cash on Delivery',
};

export function OrderConfirmationPage() {
  const { lastOrder, currentUser, navigate } = useStore();

  if (!lastOrder) {
    return (
      <div className="bg-white min-h-[65vh] flex items-center justify-center px-4">
        <div className="text-center space-y-4">
          <h1 className="text-2xl font-bold text-[#111113]">No recent order found</h1>
          <button
            type="button"
            onClick={() => navigate('shop')}
            className="px-6 py-3 rounded-xl bg-[#FF6A00] text-white text-sm font-bold"
          >
            Shop iPhones
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white min-h-[75vh] py-14 px-4 sm:px-6 lg:px-8">
      <div className="max-w-2xl mx-auto rounded-3xl border border-black/[0.08] bg-[#F5F5F7] p-7 sm:p-10 space-y-8">
        <div className="text-center space-y-3">
          <div className="w-14 h-14 rounded-2xl bg-emerald-100 text-emerald-700 flex items-center justify-center mx-auto">
            <CheckCircle2 className="w-8 h-8" aria-hidden="true" />
          </div>
          <p className="text-xs font-bold text-[#FF6A00] tracking-wide">
            Order Confirmed
          </p>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-[#111113]">
            Thank You, {lastOrder.delivery.fullName}
          </h1>
          <p className="text-sm text-[#6E6E73]">
            Order Number:{' '}
            <span className="font-mono font-bold text-[#111113]">
              {lastOrder.orderNumber}
            </span>
          </p>
        </div>

        {/* Receipt Details */}
        <div className="bg-white rounded-2xl p-6 border border-black/[0.06] space-y-4">
          <div className="flex items-center justify-between text-xs text-[#6E6E73] pb-3 border-b border-black/[0.06]">
            <span>Payment Method</span>
            <span className="font-semibold text-[#111113]">
              {PAYMENT_LABELS[lastOrder.paymentMethod]}
            </span>
          </div>

          <div className="flex items-start justify-between text-xs text-[#6E6E73] pb-3 border-b border-black/[0.06] gap-4">
            <span>Delivery To</span>
            <span className="font-semibold text-[#111113] text-right">
              {lastOrder.delivery.address}, {lastOrder.delivery.city} ·{' '}
              {lastOrder.delivery.phone}
            </span>
          </div>

          {lastOrder.paymentProofName && (
            <div className="flex items-center justify-between text-xs text-[#6E6E73] pb-3 border-b border-black/[0.06]">
              <span>Payment Proof</span>
              <span className="font-semibold text-emerald-700">
                {lastOrder.paymentProofName}
              </span>
            </div>
          )}

          <div className="space-y-2.5 pt-1">
            {lastOrder.items.map((item) => (
              <div
                key={item.key}
                className="flex items-center justify-between text-sm"
              >
                <span className="text-[#111113]">
                  {item.name} ({item.storage}, {item.color.name}) × {item.quantity}
                </span>
                <span className="font-bold text-[#111113] tabular-nums">
                  {formatETB(item.unitPriceETB * item.quantity)}
                </span>
              </div>
            ))}
          </div>

          <div className="pt-3 border-t border-black/[0.08] flex items-center justify-between">
            <span className="font-bold text-[#111113]">Total Paid / Due</span>
            <span className="text-lg font-extrabold text-[#FF6A00] tabular-nums">
              {formatETB(lastOrder.totalETB)}
            </span>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-3">
          <button
            type="button"
            onClick={() => navigate('shop')}
            className="flex-1 py-3.5 px-5 rounded-xl bg-[#FF6A00] hover:bg-[#E55E00] text-white text-sm font-bold inline-flex items-center justify-center gap-2 transition-colors"
          >
            <span>Continue Shopping</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>

          {currentUser && (
            <button
              type="button"
              onClick={() => navigate('account')}
              className="flex-1 py-3.5 px-5 rounded-xl bg-[#111113] hover:bg-black text-white text-sm font-bold inline-flex items-center justify-center gap-2 transition-colors"
            >
              <PackageCheck className="w-4 h-4" aria-hidden="true" />
              <span>View Order History</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
