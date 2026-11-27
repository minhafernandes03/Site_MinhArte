import React, { useEffect, useMemo, useState } from 'react';
import { ArrowLeft, Check, Heart, Minus, Plus, ShoppingBag } from 'lucide-react';
import { formatPrice, useStore } from '../context/StoreContext';
import { SafeImage } from '../components/CrochetMotifs';
import { ProductCard } from '../components/ProductCard';
import { ColorOption } from '../types';

const CATEGORY_NAMES = {
  amigurumis: 'Amigurumis',
  decoracao: 'Decoração',
  flores: 'Flores de Croché',
};

export function ProductDetailPage() {
  const {
    products,
    activeProductId,
    navigate,
    addToCart,
    toggleFavorite,
    isFavorite,
  } = useStore();

  const product = useMemo(
    () => products.find((p) => p.id === activeProductId) || products[0],
    [products, activeProductId]
  );

  const [selectedImageIdx, setSelectedImageIdx] = useState(0);
  const [selectedColor, setSelectedColor] = useState<ColorOption>(product.colors[0]);
  const [quantity, setQuantity] = useState(1);
  const [customNote, setCustomNote] = useState('');

  useEffect(() => {
    setSelectedImageIdx(0);
    setSelectedColor(product.colors[0]);
    setQuantity(1);
    setCustomNote('');
  }, [product]);

  const relatedProducts = useMemo(() => {
    const sameCat = products.filter(
      (p) => p.id !== product.id && p.category === product.category
    );
    const others = products.filter(
      (p) => p.id !== product.id && p.category !== product.category
    );
    return [...sameCat, ...others].slice(0, 3);
  }, [products, product]);

  const fav = isFavorite(product.id);

  const availabilityText =
    product.availability === 'disponivel'
      ? 'Disponível para envio imediato'
      : product.availability === 'por_encomenda'
      ? 'Feito artesanalmente por encomenda'
      : 'Temporariamente esgotado';

  return (
    <div className="craft-surface">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        <button
          type="button"
          onClick={() => navigate('shop', { category: product.category })}
          className="inline-flex items-center gap-2 text-sm text-[#171717]/75 hover:text-[#171717] transition-colors mb-8 cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Voltar a {CATEGORY_NAMES[product.category]}</span>
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Gallery */}
          <div className="lg:col-span-7 space-y-4">
            <div className="aspect-[4/3] w-full rounded-2xl overflow-hidden bg-[#B5DCE6]/15 border border-[#B5DCE6]">
              <SafeImage
                src={product.images[selectedImageIdx] || product.images[0]}
                alt={`${product.name} — vista ${selectedImageIdx + 1}`}
                className="w-full h-full object-cover"
              />
            </div>

            {product.images.length > 1 && (
              <div className="flex items-center gap-3">
                {product.images.map((img, idx) => (
                  <button
                    key={`${img}-${idx}`}
                    type="button"
                    onClick={() => setSelectedImageIdx(idx)}
                    className={`w-24 aspect-[4/3] rounded-lg overflow-hidden border transition-all cursor-pointer ${
                      selectedImageIdx === idx
                        ? 'border-[#171717] ring-2 ring-[#5FCAE8]/50'
                        : 'border-[#B5DCE6] opacity-75 hover:opacity-100'
                    }`}
                  >
                    <SafeImage
                      src={img}
                      alt={`${product.name} miniatura ${idx + 1}`}
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Contiguous Purchase Module */}
          <div className="lg:col-span-5 bg-white border border-[#B5DCE6] rounded-2xl p-6 sm:p-8 space-y-6 lg:sticky lg:top-24">
            <div className="space-y-2">
              <div className="font-subtitle flex items-center gap-2 text-xs text-[#839FB6]">
                <span>{CATEGORY_NAMES[product.category]}</span>
                <span aria-hidden="true">·</span>
                <span>{product.subcategory}</span>
              </div>
              <h1 className="font-display text-4xl sm:text-5xl font-bold text-[#171717] leading-tight">
                {product.name}
              </h1>
              <div className="flex items-baseline justify-between pt-1">
                <span
                  className={
                    product.price !== null
                      ? 'text-2xl font-semibold text-[#171717] tabular-nums'
                      : 'text-lg font-medium text-[#839FB6]'
                  }
                >
                  {formatPrice(product.price)}
                </span>
                <span className="text-xs font-semibold text-[#839FB6]">
                  {availabilityText}
                </span>
              </div>
              <p className="text-xs text-[#171717]/70">
                Prazo estimado: {product.productionDays}
              </p>
            </div>

            <p className="text-sm text-[#171717]/80 leading-relaxed">
              {product.description}
            </p>

            <div className="space-y-2.5 pt-2 border-t border-[#B5DCE6]/60">
              <div className="flex items-center justify-between text-xs">
                <span className="font-semibold text-[#171717]">Cor principal</span>
                <span className="text-[#839FB6]">{selectedColor.name}</span>
              </div>
              <div className="flex flex-wrap items-center gap-2.5">
                {product.colors.map((color) => {
                  const active = selectedColor.id === color.id;
                  return (
                    <button
                      key={color.id}
                      type="button"
                      onClick={() => setSelectedColor(color)}
                      aria-label={`Selecionar cor ${color.name}`}
                      aria-pressed={active}
                      className={`w-9 h-9 rounded-full border flex items-center justify-center transition-transform cursor-pointer ${
                        active
                          ? 'border-[#171717] ring-2 ring-[#5FCAE8] scale-105'
                          : 'border-[#171717]/25 hover:scale-105'
                      }`}
                      style={{ backgroundColor: color.hex }}
                    >
                      {active && (
                        <Check className="w-4 h-4 text-[#171717]" strokeWidth={2.2} />
                      )}
                    </button>
                  );
                })}
              </div>
              <p className="text-xs text-[#171717]/65">
                Prefere outras cores? Indique a sua combinação livremente no campo abaixo.
              </p>
            </div>

            {product.customizable && (
              <div className="space-y-2">
                <label
                  htmlFor="pdp-custom-note"
                  className="block text-xs font-semibold text-[#171717]"
                >
                  Personalização opcional
                </label>
                {product.customizationHint && (
                  <p className="text-xs text-[#171717]/70">{product.customizationHint}</p>
                )}
                <input
                  id="pdp-custom-note"
                  type="text"
                  value={customNote}
                  onChange={(e) => setCustomNote(e.target.value)}
                  placeholder="Ex.: Cor secundária, nome para etiqueta ou mensagem..."
                  className="w-full px-3.5 py-2.5 rounded-lg bg-[#B5DCE6]/15 border border-[#B5DCE6] text-sm text-[#171717] placeholder:text-[#839FB6]"
                />
              </div>
            )}

            <div className="space-y-3 pt-2">
              <div className="flex items-center gap-3">
                <div className="inline-flex items-center border border-[#B5DCE6] rounded-lg bg-white">
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    className="w-10 h-11 flex items-center justify-center text-[#171717]/70 hover:text-[#171717] cursor-pointer"
                    aria-label="Diminuir quantidade"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="w-10 text-center text-sm font-medium tabular-nums text-[#171717]">
                    {quantity}
                  </span>
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => q + 1)}
                    className="w-10 h-11 flex items-center justify-center text-[#171717]/70 hover:text-[#171717] cursor-pointer"
                    aria-label="Aumentar quantidade"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>

                <button
                  type="button"
                  disabled={product.availability === 'esgotado'}
                  onClick={() => addToCart(product, selectedColor, quantity, customNote)}
                  className="flex-1 inline-flex items-center justify-center gap-2 py-3 px-5 rounded-lg bg-[#171717] text-white text-sm font-medium hover:bg-[#333333] transition-colors disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
                >
                  <ShoppingBag className="w-4 h-4 text-[#5FCAE8]" />
                  <span>Adicionar ao carrinho</span>
                </button>

                <button
                  type="button"
                  onClick={() => toggleFavorite(product.id)}
                  className="w-11 h-11 rounded-lg border border-[#B5DCE6] bg-white flex items-center justify-center text-[#171717]/70 hover:text-[#CE8381] transition-colors cursor-pointer"
                  aria-label={fav ? 'Remover dos favoritos' : 'Adicionar aos favoritos'}
                >
                  <Heart
                    className={`w-4 h-4 ${fav ? 'fill-[#F9AFAD] text-[#CE8381]' : ''}`}
                  />
                </button>
              </div>
            </div>

            <div className="pt-4 border-t border-[#B5DCE6]/60 space-y-2 text-xs text-[#171717]/75">
              <p>
                <span className="font-semibold text-[#171717]">Materiais:</span>{' '}
                {product.materials}
              </p>
              <p>
                <span className="font-semibold text-[#171717]">Dimensões:</span>{' '}
                {product.dimensions}
              </p>
            </div>
          </div>
        </div>

        <section className="mt-20 pt-12 border-t border-[#B5DCE6]">
          <div className="flex items-end justify-between mb-8">
            <div>
              <p className="font-subtitle text-xs font-medium text-[#839FB6] uppercase tracking-widest">
                Sugestões do Atelier
              </p>
              <h2 className="font-display text-4xl font-bold text-[#171717] mt-1">
                Produtos Relacionados
              </h2>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            {relatedProducts.map((rel) => (
              <ProductCard key={rel.id} product={rel} />
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
