import React from 'react';
import { Heart, ShoppingBag } from 'lucide-react';
import { Product } from '../types';
import { formatPrice, useStore } from '../context/StoreContext';
import { SafeImage } from './CrochetMotifs';

const CATEGORY_LABELS: Record<Product['category'], string> = {
  amigurumis: 'Amigurumis',
  decoracao: 'Decoração',
  flores: 'Flores de Croché',
};

const AVAILABILITY_LABELS: Record<Product['availability'], string> = {
  disponivel: 'Disponível',
  por_encomenda: 'Por encomenda',
  esgotado: 'Esgotado',
};

export function ProductCard({ product }: { product: Product }) {
  const { navigate, addToCart, toggleFavorite, isFavorite } = useStore();
  const fav = isFavorite(product.id);

  return (
    <article className="group flex flex-col bg-white border border-[#B5DCE6]/80 rounded-xl overflow-hidden transition-transform duration-200 hover:-translate-y-0.5 hover:shadow-sm">
      <div className="relative aspect-[4/3] bg-[#B5DCE6]/15 overflow-hidden">
        <button
          type="button"
          onClick={() => navigate('product', { productId: product.id })}
          className="w-full h-full block text-left cursor-pointer"
          aria-label={`Ver detalhes de ${product.name}`}
        >
          <SafeImage
            src={product.images[0]}
            alt={product.name}
            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
          />
        </button>

        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            toggleFavorite(product.id);
          }}
          className="absolute top-3 right-3 w-9 h-9 rounded-full bg-white/95 backdrop-blur-sm border border-[#B5DCE6] flex items-center justify-center text-[#171717]/70 hover:text-[#CE8381] transition-colors cursor-pointer"
          aria-label={fav ? `Remover ${product.name} dos favoritos` : `Guardar ${product.name} nos favoritos`}
        >
          <Heart
            className={`w-4 h-4 ${fav ? 'fill-[#F9AFAD] text-[#CE8381]' : ''}`}
            strokeWidth={1.75}
          />
        </button>
      </div>

      <div className="p-5 flex-1 flex flex-col justify-between gap-4">
        <div>
          <div className="font-subtitle flex items-center gap-1.5 text-xs text-[#839FB6]">
            <span>{CATEGORY_LABELS[product.category]}</span>
            <span aria-hidden="true">·</span>
            <span>{AVAILABILITY_LABELS[product.availability]}</span>
            {product.isNew && (
              <>
                <span aria-hidden="true">·</span>
                <span className="text-[#CE8381] font-medium">Novidade</span>
              </>
            )}
          </div>

          <button
            type="button"
            onClick={() => navigate('product', { productId: product.id })}
            className="mt-1.5 block text-left w-full cursor-pointer"
          >
            <h3 className="font-display text-2xl sm:text-[1.65rem] font-bold text-[#171717] leading-tight group-hover:text-[#839FB6] transition-colors">
              {product.name}
            </h3>
          </button>

          <p className="mt-1.5 text-sm text-[#171717]/75 line-clamp-2 leading-relaxed">
            {product.shortDescription}
          </p>
        </div>

        <div className="pt-3 border-t border-[#B5DCE6]/60 flex items-center justify-between gap-3">
          <span
            className={
              product.price !== null
                ? 'text-base font-semibold text-[#171717] tabular-nums'
                : 'text-sm font-medium text-[#839FB6] min-h-[1.5rem] flex items-center'
            }
          >
            {formatPrice(product.price)}
          </span>

          <button
            type="button"
            disabled={product.availability === 'esgotado'}
            onClick={() => addToCart(product, product.colors[0], 1)}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#B5DCE6]/45 border border-[#839FB6]/40 text-[#171717] text-xs font-semibold hover:bg-[#171717] hover:text-white hover:border-[#171717] transition-colors whitespace-nowrap shrink-0 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
          >
            <ShoppingBag className="w-3.5 h-3.5" strokeWidth={1.75} />
            <span>Adicionar</span>
          </button>
        </div>
      </div>
    </article>
  );
}
