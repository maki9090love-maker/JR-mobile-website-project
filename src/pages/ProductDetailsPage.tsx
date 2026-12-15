import { useEffect, useState } from 'react';
import {
  ArrowLeft,
  Check,
  Minus,
  Plus,
  ShieldCheck,
  ShoppingBag,
  Star,
  ZoomIn,
  X,
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { formatETB } from '../data/products';
import { ProductColor, StorageOption } from '../types';
import { ResilientImage } from '../components/ResilientImage';
import { ProductCard } from '../components/ProductCard';

export function ProductDetailsPage() {
  const {
    products,
    selectedProductId,
    navigate,
    addToCart,
    currentUser,
    getProductReviews,
    getProductRatingStats,
    addProductReview,
  } = useStore();

  const product =
    products.find((p) => p.id === selectedProductId) || products[0];

  const [activeImageIdx, setActiveImageIdx] = useState(0);
  const [zoomOpen, setZoomOpen] = useState(false);
  const [selectedStorage, setSelectedStorage] = useState<StorageOption>(
    product.storageOptions[0]
  );
  const [selectedColor, setSelectedColor] = useState<ProductColor>(
    product.colors[0]
  );
  const [quantity, setQuantity] = useState(1);

  // Review form state
  const [reviewRating, setReviewRating] = useState(5);
  const [reviewTitle, setReviewTitle] = useState('');
  const [reviewComment, setReviewComment] = useState('');
  const [reviewError, setReviewError] = useState('');
  const [reviewSuccess, setReviewSuccess] = useState('');

  // Reset variant selections when switching products
  useEffect(() => {
    setActiveImageIdx(0);
    setSelectedStorage(product.storageOptions[0]);
    setSelectedColor(product.colors[0]);
    setQuantity(1);
    setZoomOpen(false);
    setReviewError('');
    setReviewSuccess('');
  }, [product]);

  const priceDelta = product.storagePriceDelta[selectedStorage] ?? 0;
  const activePriceETB = product.basePriceETB + priceDelta;

  const productReviews = getProductReviews(product.id);
  const { average, count } = getProductRatingStats(product);

  const relatedProducts = products
    .filter((p) => p.id !== product.id)
    .sort((a, b) => {
      if (a.series === product.series && b.series !== product.series) return -1;
      if (b.series === product.series && a.series !== product.series) return 1;
      return b.releaseOrder - a.releaseOrder;
    })
    .slice(0, 3);

  const specRows: { label: string; value: string }[] = [
    { label: 'Name', value: product.specs.name },
    { label: 'Brand', value: product.specs.brand },
    { label: 'Camera', value: product.specs.camera },
    { label: 'Storage', value: selectedStorage },
    { label: 'Color', value: selectedColor.name },
    { label: 'Battery', value: product.specs.battery },
    { label: 'Processor', value: product.specs.processor },
    { label: 'Display', value: product.specs.display },
    { label: 'RAM', value: product.specs.ram },
    { label: 'Availability', value: product.specs.availability },
  ];

  const handleReviewSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setReviewError('');
    setReviewSuccess('');

    if (!reviewTitle.trim() || !reviewComment.trim()) {
      setReviewError('Please provide both a review headline and comment.');
      return;
    }

    const res = addProductReview({
      productId: product.id,
      rating: reviewRating,
      title: reviewTitle,
      comment: reviewComment,
    });

    if (!res.ok) {
      setReviewError(res.message);
      return;
    }

    setReviewTitle('');
    setReviewComment('');
    setReviewRating(5);
    setReviewSuccess('Your review is now live.');
  };

  return (
    <div className="bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-12">
        {/* Back Breadcrumb */}
        <button
          type="button"
          onClick={() => navigate('shop')}
          className="inline-flex items-center gap-2 text-xs font-semibold text-[#6E6E73] hover:text-[#FF6A00] mb-8 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          <span>Back to Shop</span>
        </button>

        {/* Contiguous PDP Split Module */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left: Sticky Gallery with Thumbnails & Zoom */}
          <div className="lg:col-span-7 lg:sticky lg:top-24 space-y-4">
            <div className="relative aspect-[4/3] w-full rounded-3xl overflow-hidden bg-[#F5F5F7] border border-black/[0.06] group">
              <ResilientImage
                src={product.images[activeImageIdx] || product.images[0]}
                alt={`${product.name} view ${activeImageIdx + 1}`}
                fallbackLabel={product.name}
                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
              />
              <button
                type="button"
                onClick={() => setZoomOpen(true)}
                aria-label="Zoom product image"
                className="absolute bottom-4 right-4 inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white/90 backdrop-blur-sm text-xs font-semibold text-[#111113] shadow-sm hover:bg-[#FF6A00] hover:text-white transition-colors"
              >
                <ZoomIn className="w-4 h-4" aria-hidden="true" />
                <span>Zoom</span>
              </button>
            </div>

            {/* Thumbnail Strip */}
            <div className="grid grid-cols-4 gap-3">
              {product.images.map((img, idx) => (
                <button
                  key={`${img}-${idx}`}
                  type="button"
                  onClick={() => setActiveImageIdx(idx)}
                  aria-label={`View thumbnail ${idx + 1}`}
                  className={`aspect-[4/3] rounded-xl overflow-hidden border-2 transition-all ${
                    activeImageIdx === idx
                      ? 'border-[#FF6A00] ring-2 ring-[#FF6A00]/20'
                      : 'border-black/[0.06] opacity-75 hover:opacity-100'
                  }`}
                >
                  <ResilientImage
                    src={img}
                    alt={`${product.name} thumbnail ${idx + 1}`}
                    className="w-full h-full object-cover"
                  />
                </button>
              ))}
            </div>
          </div>

          {/* Right: Contiguous Purchase Module */}
          <div className="lg:col-span-5 lg:sticky lg:top-24 space-y-6 bg-[#F5F5F7] rounded-3xl p-6 sm:p-8 border border-black/[0.06]">
            {/* Brand & Availability Metadata */}
            <div className="flex items-center justify-between text-xs">
              <span className="font-semibold text-[#6E6E73]">
                {product.brand} · {product.series}
              </span>
              <span
                className={`font-semibold ${
                  product.inStock ? 'text-emerald-700' : 'text-red-600'
                }`}
              >
                {product.specs.availability}
              </span>
            </div>

            {/* Product Name & Price */}
            <div>
              <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#111113]">
                {product.name}
              </h1>
              <div className="mt-3 flex items-center justify-between gap-4">
                <p className="text-2xl font-extrabold text-[#111113] tabular-nums">
                  {formatETB(activePriceETB)}
                </p>
                <div className="flex items-center gap-1.5 text-xs">
                  <Star className="w-4 h-4 fill-[#FF6A00] text-[#FF6A00]" aria-hidden="true" />
                  <span className="font-bold text-[#111113] tabular-nums">{average}</span>
                  <span className="text-[#6E6E73] tabular-nums">({count} reviews)</span>
                </div>
              </div>
              <p className="text-sm text-[#6E6E73] mt-3 leading-relaxed">
                {product.description}
              </p>
            </div>

            {/* Storage Selector */}
            <div className="pt-4 border-t border-black/[0.08]">
              <div className="flex items-center justify-between mb-2.5">
                <span className="text-xs font-bold text-[#111113]">Storage</span>
                <span className="text-xs text-[#6E6E73]">{selectedStorage}</span>
              </div>
              <div className="grid grid-cols-3 gap-2.5">
                {product.storageOptions.map((storage) => {
                  const active = selectedStorage === storage;
                  return (
                    <button
                      key={storage}
                      type="button"
                      onClick={() => setSelectedStorage(storage)}
                      className={`py-2.5 px-3 rounded-xl text-xs font-bold border transition-all ${
                        active
                          ? 'bg-[#111113] text-white border-[#111113]'
                          : 'bg-white text-[#111113] border-black/10 hover:border-[#FF6A00]'
                      }`}
                    >
                      {storage}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Color Selector */}
            <div>
              <div className="flex items-center justify-between mb-2.5">
                <span className="text-xs font-bold text-[#111113]">Finish / Color</span>
                <span className="text-xs text-[#6E6E73]">{selectedColor.name}</span>
              </div>
              <div className="flex flex-wrap gap-2.5">
                {product.colors.map((color) => {
                  const active = selectedColor.name === color.name;
                  return (
                    <button
                      key={color.name}
                      type="button"
                      onClick={() => setSelectedColor(color)}
                      aria-label={`Select color ${color.name}`}
                      className={`inline-flex items-center gap-2 px-3 py-2 rounded-xl text-xs border transition-all ${
                        active
                          ? 'border-[#FF6A00] bg-white font-semibold text-[#111113] ring-2 ring-[#FF6A00]/20'
                          : 'border-black/10 bg-white/70 text-[#111113]/80 hover:bg-white'
                      }`}
                    >
                      <span
                        className="w-4 h-4 rounded-full border border-black/15"
                        style={{ backgroundColor: color.hex }}
                      />
                      <span>{color.name}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Quantity & Add to Cart */}
            <div className="pt-2 flex items-center gap-3">
              <div className="inline-flex items-center rounded-xl bg-white border border-black/10 h-12">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  aria-label="Decrease quantity"
                  className="w-10 h-full inline-flex items-center justify-center text-[#111113] hover:text-[#FF6A00]"
                >
                  <Minus className="w-4 h-4" />
                </button>
                <span className="w-10 text-center text-sm font-bold tabular-nums">
                  {quantity}
                </span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.min(10, q + 1))}
                  aria-label="Increase quantity"
                  className="w-10 h-full inline-flex items-center justify-center text-[#111113] hover:text-[#FF6A00]"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>

              <button
                type="button"
                disabled={!product.inStock}
                onClick={() =>
                  addToCart(product, selectedStorage, selectedColor, quantity)
                }
                className={`flex-1 h-12 rounded-xl inline-flex items-center justify-center gap-2 text-sm font-bold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF6A00] ${
                  product.inStock
                    ? 'bg-[#FF6A00] hover:bg-[#E55E00] text-white'
                    : 'bg-black/10 text-[#6E6E73] cursor-not-allowed'
                }`}
              >
                <ShoppingBag className="w-4 h-4" aria-hidden="true" />
                <span>{product.inStock ? 'Add to Cart' : 'Out of Stock'}</span>
              </button>
            </div>

            <div className="pt-3 border-t border-black/[0.08] flex items-center gap-2.5 text-xs text-[#6E6E73]">
              <ShieldCheck className="w-4 h-4 text-[#FF6A00] shrink-0" aria-hidden="true" />
              <span>Includes 1-year JR Mobile warranty &amp; official Apple serial verification.</span>
            </div>
          </div>
        </div>

        {/* Specifications Table */}
        <section className="mt-16 pt-14 border-t border-black/[0.08]">
          <h2 className="text-2xl font-bold tracking-tight text-[#111113] mb-6">
            Technical Specifications
          </h2>
          <div className="overflow-hidden rounded-2xl border border-black/[0.08]">
            <table className="w-full text-left border-collapse">
              <tbody>
                {specRows.map((row, index) => (
                  <tr
                    key={row.label}
                    className={index % 2 === 0 ? 'bg-[#F5F5F7]/70' : 'bg-white'}
                  >
                    <th
                      scope="row"
                      className="py-3.5 px-5 text-xs sm:text-sm font-semibold text-[#6E6E73] w-40 sm:w-56 border-b border-black/[0.05]"
                    >
                      {row.label}
                    </th>
                    <td className="py-3.5 px-5 text-xs sm:text-sm font-medium text-[#111113] border-b border-black/[0.05]">
                      {row.value}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Customer Reviews Section */}
        <section className="mt-16 pt-14 border-t border-black/[0.08]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            {/* Review Summary & Form */}
            <div className="lg:col-span-5 space-y-6">
              <div>
                <h2 className="text-2xl font-bold tracking-tight text-[#111113]">
                  Customer Reviews
                </h2>
                <div className="mt-3 flex items-center gap-3">
                  <span className="text-4xl font-extrabold text-[#111113] tabular-nums">
                    {average}
                  </span>
                  <div>
                    <div className="flex items-center gap-1">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star
                          key={i}
                          className={`w-4 h-4 ${
                            i < Math.round(average)
                              ? 'fill-[#FF6A00] text-[#FF6A00]'
                              : 'text-black/15'
                          }`}
                        />
                      ))}
                    </div>
                    <p className="text-xs text-[#6E6E73] mt-0.5 tabular-nums">
                      Based on {count} {count === 1 ? 'review' : 'reviews'}
                    </p>
                  </div>
                </div>
              </div>

              {/* Write a Review Form */}
              <div className="p-6 rounded-2xl bg-[#F5F5F7] border border-black/[0.06]">
                <h3 className="text-base font-bold text-[#111113] mb-2">
                  Write a Review
                </h3>

                {currentUser ? (
                  <form onSubmit={handleReviewSubmit} className="space-y-4">
                    <div>
                      <label className="block text-xs font-semibold text-[#111113] mb-1.5">
                        Rating
                      </label>
                      <div className="flex items-center gap-1.5">
                        {[1, 2, 3, 4, 5].map((star) => (
                          <button
                            key={star}
                            type="button"
                            onClick={() => setReviewRating(star)}
                            aria-label={`Rate ${star} stars`}
                            className="p-1"
                          >
                            <Star
                              className={`w-5 h-5 ${
                                star <= reviewRating
                                  ? 'fill-[#FF6A00] text-[#FF6A00]'
                                  : 'text-black/20'
                              }`}
                            />
                          </button>
                        ))}
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="review-title"
                        className="block text-xs font-semibold text-[#111113] mb-1.5"
                      >
                        Headline
                      </label>
                      <input
                        id="review-title"
                        type="text"
                        value={reviewTitle}
                        onChange={(e) => setReviewTitle(e.target.value)}
                        placeholder="Summarize your experience"
                        className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-black/10 text-sm focus:outline-none focus:border-[#FF6A00]"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="review-comment"
                        className="block text-xs font-semibold text-[#111113] mb-1.5"
                      >
                        Review
                      </label>
                      <textarea
                        id="review-comment"
                        rows={3}
                        value={reviewComment}
                        onChange={(e) => setReviewComment(e.target.value)}
                        placeholder="Share camera quality, battery life, or delivery experience..."
                        className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-black/10 text-sm focus:outline-none focus:border-[#FF6A00]"
                      />
                    </div>

                    {reviewError && (
                      <p className="text-xs font-medium text-red-600">{reviewError}</p>
                    )}
                    {reviewSuccess && (
                      <p className="text-xs font-medium text-emerald-700 flex items-center gap-1">
                        <Check className="w-3.5 h-3.5" />
                        <span>{reviewSuccess}</span>
                      </p>
                    )}

                    <button
                      type="submit"
                      className="w-full py-2.5 px-4 rounded-xl bg-[#FF6A00] hover:bg-[#E55E00] text-white text-xs font-bold transition-colors"
                    >
                      Submit Review
                    </button>
                  </form>
                ) : (
                  <div className="space-y-3">
                    <p className="text-xs text-[#6E6E73] leading-relaxed">
                      Please log in to your JR Mobile customer account to post a verified review.
                    </p>
                    <button
                      type="button"
                      onClick={() => navigate('login')}
                      className="px-4 py-2 rounded-xl bg-[#111113] hover:bg-[#FF6A00] text-white text-xs font-semibold transition-colors"
                    >
                      Login to Review
                    </button>
                  </div>
                )}
              </div>
            </div>

            {/* Individual Reviews List */}
            <div className="lg:col-span-7 space-y-4">
              {productReviews.length === 0 ? (
                <div className="p-8 rounded-2xl bg-[#F5F5F7] text-center">
                  <p className="text-sm text-[#6E6E73]">
                    No reviews yet for {product.name}. Be the first customer to review!
                  </p>
                </div>
              ) : (
                productReviews.map((rev) => (
                  <article
                    key={rev.id}
                    className="p-6 rounded-2xl border border-black/[0.08] bg-white space-y-2.5"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-1">
                        {Array.from({ length: 5 }).map((_, i) => (
                          <Star
                            key={i}
                            className={`w-3.5 h-3.5 ${
                              i < rev.rating
                                ? 'fill-[#FF6A00] text-[#FF6A00]'
                                : 'text-black/15'
                            }`}
                          />
                        ))}
                      </div>
                      <span className="text-xs text-[#6E6E73] tabular-nums">
                        {rev.createdAt}
                      </span>
                    </div>
                    <h4 className="text-sm font-bold text-[#111113]">{rev.title}</h4>
                    <p className="text-sm text-[#6E6E73] leading-relaxed">{rev.comment}</p>
                    <p className="text-xs text-[#111113] font-medium pt-1">
                      {rev.authorName} · Verified JR Mobile Customer
                    </p>
                  </article>
                ))
              )}
            </div>
          </div>
        </section>

        {/* Related Products */}
        <section className="mt-16 pt-14 border-t border-black/[0.08]">
          <h2 className="text-2xl font-bold tracking-tight text-[#111113] mb-8">
            Related iPhones
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {relatedProducts.map((rel) => (
              <ProductCard key={rel.id} product={rel} />
            ))}
          </div>
        </section>
      </div>

      {/* Image Zoom Lightbox Modal */}
      {zoomOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Zoomed product preview"
          onClick={() => setZoomOpen(false)}
          className="fixed inset-0 z-50 bg-black/85 backdrop-blur-sm flex items-center justify-center p-4 sm:p-8"
        >
          <button
            type="button"
            onClick={() => setZoomOpen(false)}
            aria-label="Close zoom preview"
            className="absolute top-5 right-5 w-11 h-11 rounded-full bg-white/15 hover:bg-[#FF6A00] text-white flex items-center justify-center transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
          <div
            onClick={(e) => e.stopPropagation()}
            className="max-w-4xl w-full rounded-2xl overflow-hidden bg-white shadow-2xl"
          >
            <ResilientImage
              src={product.images[activeImageIdx] || product.images[0]}
              alt={`${product.name} zoomed preview`}
              className="w-full max-h-[80vh] object-contain bg-[#F5F5F7]"
            />
          </div>
        </div>
      )}
    </div>
  );
}
