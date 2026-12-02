import React from 'react';
import { Heart, ShoppingBag, Trash2 } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { ProductImage } from './ProductImage';

export const WishlistView: React.FC = () => {
  const { products, wishlistIds, toggleWishlist, addToCart, navigate } = useStore();

  const savedProducts = products.filter((p) => wishlistIds.includes(p.id));

  return (
    <div className="mx-auto max-w-[1360px] px-4 py-12 sm:px-6 lg:px-10 lg:py-16">
      <div className="border-b border-[#E6DFD5] pb-6">
        <p className="text-xs font-medium uppercase tracking-[0.2em] text-[#9A7440]">
          Saved Pieces
        </p>
        <div className="mt-1.5 flex items-baseline justify-between">
          <h1 className="font-display text-4xl font-medium text-[#1C1917]">Your Wishlist</h1>
          <span className="text-xs font-medium tabular-nums text-[#6B625B]">
            {savedProducts.length} saved
          </span>
        </div>
      </div>

      {savedProducts.length === 0 ? (
        <div className="mt-12 flex flex-col items-center justify-center border border-[#E6DFD5] bg-[#F2EDE7]/45 px-6 py-20 text-center">
          <Heart className="h-8 w-8 text-[#9A7440]" strokeWidth={1.4} />
          <h2 className="mt-4 font-display text-3xl font-medium text-[#1C1917]">
            No saved pieces yet
          </h2>
          <p className="mt-2 max-w-md text-sm text-[#6B625B]">
            Tap the heart icon on any dress, abaya, gown, beauty essential, or jewel to curate
            your personal wishlist.
          </p>
          <button
            type="button"
            onClick={() => navigate('catalog', { category: 'all' })}
            className="mt-6 bg-[#1C1917] px-7 py-3.5 text-xs font-semibold uppercase tracking-widest text-[#FAF8F5] transition-colors hover:bg-[#9A7440]"
          >
            Explore Collection
          </button>
        </div>
      ) : (
        <div className="mt-10 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {savedProducts.map((product) => (
            <article
              key={product.id}
              className="flex flex-col border border-[#E6DFD5] bg-[#FAF8F5]"
            >
              <button
                type="button"
                onClick={() => navigate('product', { productId: product.id })}
                className="aspect-[4/3] w-full overflow-hidden bg-[#F2EDE7]"
              >
                <ProductImage
                  src={product.image}
                  alt={product.name}
                  focusClass={product.imageFocus}
                  fallbackTitle={product.name}
                  className="transition-transform duration-500 hover:scale-[1.03]"
                />
              </button>

              <div className="flex flex-1 flex-col justify-between p-5">
                <div>
                  <p className="text-xs text-[#6B625B]">
                    {product.categoryLabel} · {product.subCategory}
                  </p>
                  <button
                    type="button"
                    onClick={() => navigate('product', { productId: product.id })}
                    className="mt-1 text-left text-base font-semibold text-[#1C1917] hover:text-[#9A7440]"
                  >
                    {product.name}
                  </button>
                  <p className="mt-1.5 text-sm font-semibold tabular-nums text-[#1C1917]">
                    ${product.price.toFixed(2)}
                  </p>
                </div>

                <div className="mt-5 flex gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      addToCart(
                        product,
                        product.sizes.includes('M') ? 'M' : product.sizes[0] || 'One Size',
                        product.colors[0],
                        1
                      )
                    }
                    className="flex flex-1 items-center justify-center gap-2 bg-[#1C1917] py-2.5 text-xs font-medium text-[#FAF8F5] transition-colors hover:bg-[#9A7440]"
                  >
                    <ShoppingBag className="h-3.5 w-3.5" />
                    <span>Move to Bag</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => toggleWishlist(product.id)}
                    aria-label={`Remove ${product.name} from wishlist`}
                    className="flex h-10 w-10 items-center justify-center border border-[#E6DFD5] text-[#6B625B] transition-colors hover:border-[#1C1917] hover:text-[#1C1917]"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
};
