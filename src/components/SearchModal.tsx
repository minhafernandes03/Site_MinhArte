import React, { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowRight, Search, X } from 'lucide-react';
import { formatPrice, useStore } from '../context/StoreContext';
import { SafeImage } from './CrochetMotifs';

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function SearchModal({ isOpen, onClose }: SearchModalProps) {
  const { products, navigate } = useStore();
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen) {
      window.setTimeout(() => inputRef.current?.focus(), 60);
    } else {
      setQuery('');
    }
  }, [isOpen]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return products.slice(0, 4);
    return products.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.shortDescription.toLowerCase().includes(q) ||
        p.subcategory.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q)
    );
  }, [products, query]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center pt-16 sm:pt-24 px-4 bg-[#171717]/35 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-label="Pesquisar no catálogo"
    >
      <div className="fixed inset-0" onClick={onClose} aria-hidden="true" />
      <div className="relative z-10 w-full max-w-2xl bg-white border border-[#B5DCE6] rounded-2xl shadow-xl overflow-hidden">
        <div className="flex items-center gap-3 px-5 py-4 border-b border-[#B5DCE6]">
          <Search className="w-5 h-5 text-[#839FB6] shrink-0" />
          <input
            ref={inputRef}
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Procurar amigurumis, santinhos, anjinhos, flores de croché..."
            className="w-full bg-transparent text-sm sm:text-base text-[#171717] placeholder:text-[#839FB6] focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            className="w-9 h-9 flex items-center justify-center rounded-lg text-[#171717]/70 hover:bg-[#B5DCE6]/30 hover:text-[#171717] transition-colors cursor-pointer"
            aria-label="Fechar pesquisa"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="max-h-[60vh] overflow-y-auto p-5">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-medium text-[#839FB6]">
              {query.trim()
                ? `${results.length} resultado${results.length === 1 ? '' : 's'} encontrado${
                    results.length === 1 ? '' : 's'
                  }`
                : 'Sugestões do atelier'}
            </span>
            <button
              type="button"
              onClick={() => {
                onClose();
                navigate('shop');
              }}
              className="inline-flex items-center gap-1 text-xs font-semibold text-[#171717] hover:text-[#839FB6] cursor-pointer"
            >
              <span>Ver loja completa</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {results.length === 0 ? (
            <p className="py-8 text-center text-sm text-[#171717]/70">
              Não encontrámos peças para "{query}". Experimente outro termo ou peça uma criação personalizada.
            </p>
          ) : (
            <div className="divide-y divide-[#B5DCE6]/50">
              {results.map((product) => (
                <button
                  key={product.id}
                  type="button"
                  onClick={() => {
                    onClose();
                    navigate('product', { productId: product.id });
                  }}
                  className="w-full py-3 flex items-center gap-4 text-left hover:bg-[#B5DCE6]/20 px-2 rounded-lg transition-colors cursor-pointer"
                >
                  <div className="w-14 h-14 rounded-lg overflow-hidden bg-[#B5DCE6]/20 shrink-0">
                    <SafeImage
                      src={product.images[0]}
                      alt={product.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-display text-2xl font-bold text-[#171717] truncate">
                      {product.name}
                    </p>
                    <p className="text-xs text-[#171717]/70 truncate">
                      {product.subcategory} · {product.shortDescription}
                    </p>
                  </div>
                  <span
                    className={`text-sm shrink-0 ${
                      product.price !== null
                        ? 'font-semibold text-[#171717] tabular-nums'
                        : 'font-medium text-[#839FB6]'
                    }`}
                  >
                    {formatPrice(product.price)}
                  </span>
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
