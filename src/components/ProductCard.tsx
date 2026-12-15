import { Star, ShoppingBag } from 'lucide-react';
import { Product } from '../types';
import { formatETB } from '../data/products';
import { useStore } from '../context/StoreContext';
import { ResilientImage } from './ResilientImage';

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const { navigate, addToCart, getProductRatingStats } = useStore();
  const { average, count } = getProductRatingStats(product);

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.stopPropagation();
    addToCart(product, product.storageOptions[0], product.colors[0], 1);
  };

  return (
    <article
      onClick={() => navigate('product', { productId: product.id })}
      className="group cursor-pointer flex flex-col bg-white border border-black/[0.07] rounded-2xl overflow-hidden transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_14px_34px_-12px_rgba(17,17,19,0.12)]"
    >
      {/* Product Image Stage */}
      <div className="relative aspect-[4/3] w-full bg-[#F5F5F7] overflow-hidden">
        <ResilientImage
          src={product.images[0]}
          alt={`${product.name} in ${product.colors[0].name}`}
          fallbackLabel={product.name}
          className="w-full h-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]"
        />
      </div>

      {/* Product Body */}
      <div className="flex flex-col flex-1 p-5 gap-3">
        {/* Clean unboxed metadata row (no pill sandwiches) */}
        <div className="flex items-center justify-between gap-2 text-xs text-[#6E6E73]">
          <div className="flex items-center gap-1.5 min-w-0 truncate">
            <span className="font-medium text-[#111113]/70">{product.series}</span>
            <span aria-hidden="true">·</span>
            <span>{product.storageOptions[0]}</span>
          </div>
          <span
            className={`whitespace-nowrap shrink-0 font-medium ${
              product.inStock ? 'text-emerald-700' : 'text-red-600'
            }`}
          >
            {product.inStock ? 'In Stock' : 'Out of Stock'}
          </span>
        </div>

        {/* Name & Short summary */}
        <div>
          <h3 className="text-base font-semibold text-[#111113] tracking-tight group-hover:text-[#FF6A00] transition-colors">
            {product.name}
          </h3>
          <p className="text-xs text-[#6E6E73] mt-1 line-clamp-2 leading-relaxed">
            {product.shortDescription}
          </p>
        </div>

        {/* Color Dots */}
        <div className="flex items-center gap-1.5 pt-0.5" aria-label="Available finishes">
          {product.colors.map((c) => (
            <span
              key={c.name}
              title={c.name}
              className="w-3.5 h-3.5 rounded-full border border-black/15"
              style={{ backgroundColor: c.hex }}
            />
          ))}
        </div>

        {/* Rating & Price + Action Footer */}
        <div className="mt-auto pt-3 border-t border-black/[0.06] flex items-center justify-between gap-3">
          <div>
            <p className="text-[15px] font-bold text-[#111113] tabular-nums">
              {formatETB(product.basePriceETB)}
            </p>
            <div className="flex items-center gap-1 mt-0.5 text-xs text-[#6E6E73]">
              <Star className="w-3.5 h-3.5 fill-[#FF6A00] text-[#FF6A00]" aria-hidden="true" />
              <span className="font-medium text-[#111113] tabular-nums">{average}</span>
              <span className="tabular-nums">({count})</span>
            </div>
          </div>

          <button
            type="button"
            onClick={handleQuickAdd}
            disabled={!product.inStock}
            className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-semibold whitespace-nowrap shrink-0 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF6A00] ${
              product.inStock
                ? 'bg-[#FF6A00] text-white hover:bg-[#E55E00]'
                : 'bg-[#F5F5F7] text-[#6E6E73] cursor-not-allowed'
            }`}
          >
            <ShoppingBag className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{product.inStock ? 'Add to Cart' : 'Sold Out'}</span>
          </button>
        </div>
      </div>
    </article>
  );
}
