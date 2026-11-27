import React from 'react';
import { Heart } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { ProductCard } from '../components/ProductCard';

export function FavoritesPage() {
  const { products, favorites, navigate } = useStore();
  const favProducts = products.filter((p) => favorites.includes(p.id));

  return (
    <div className="craft-surface min-h-[70vh]">
      <div className="bg-[#B5DCE6]/30 border-b border-[#B5DCE6]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <p className="font-subtitle text-xs font-medium tracking-widest uppercase text-[#839FB6]">
            Seleção Pessoal
          </p>
          <h1 className="font-display text-5xl sm:text-6xl font-bold text-[#171717] mt-1">
            Os Meus Favoritos
          </h1>
          <p className="text-sm sm:text-base text-[#171717]/80 mt-2">
            Guarde aqui as peças de croché que mais lhe tocaram para encomendar quando desejar.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {favProducts.length === 0 ? (
          <div className="py-20 text-center bg-white border border-[#B5DCE6] rounded-2xl space-y-4">
            <div className="w-12 h-12 rounded-full bg-[#B5DCE6]/30 mx-auto flex items-center justify-center text-[#839FB6]">
              <Heart className="w-5 h-5" />
            </div>
            <div className="space-y-1">
              <p className="font-display text-3xl font-bold text-[#171717]">
                Ainda não guardou nenhuma peça
              </p>
              <p className="text-sm text-[#171717]/75 max-w-md mx-auto">
                Toque no coração em qualquer produto da loja para o adicionar à sua lista de favoritos.
              </p>
            </div>
            <button
              type="button"
              onClick={() => navigate('shop')}
              className="px-6 py-3 rounded-lg bg-[#171717] text-white text-sm font-medium hover:bg-[#333333] transition-colors cursor-pointer"
            >
              Explorar a Loja
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {favProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
