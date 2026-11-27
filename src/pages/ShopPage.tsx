import React, { useEffect, useMemo, useState } from 'react';
import { Search, SlidersHorizontal, X } from 'lucide-react';
import { CATEGORIES } from '../data/catalog';
import { useStore } from '../context/StoreContext';
import { ProductCard } from '../components/ProductCard';

type PriceRange = 'all' | 'under25' | '25to45' | 'over45';
type CollectionFilter = 'all' | 'popular' | 'new' | 'available';
type SortOption = 'popular' | 'newest' | 'price_asc' | 'price_desc' | 'name_asc';

export function ShopPage() {
  const { products, shopInitialCategory } = useStore();

  const [selectedCategory, setSelectedCategory] = useState<string>(shopInitialCategory || 'all');
  const [priceRange, setPriceRange] = useState<PriceRange>('all');
  const [collectionFilter, setCollectionFilter] = useState<CollectionFilter>('all');
  const [sortBy, setSortBy] = useState<SortOption>('popular');
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    setSelectedCategory(shopInitialCategory || 'all');
  }, [shopInitialCategory]);

  const filteredProducts = useMemo(() => {
    let list = [...products];

    if (selectedCategory !== 'all') {
      list = list.filter((p) => p.category === selectedCategory);
    }

    if (priceRange === 'under25') {
      list = list.filter((p) => p.price !== null && p.price < 25);
    } else if (priceRange === '25to45') {
      list = list.filter((p) => p.price !== null && p.price >= 25 && p.price <= 45);
    } else if (priceRange === 'over45') {
      list = list.filter((p) => p.price !== null && p.price > 45);
    }

    if (collectionFilter === 'popular') {
      list = list.filter((p) => p.isPopular);
    } else if (collectionFilter === 'new') {
      list = list.filter((p) => p.isNew);
    } else if (collectionFilter === 'available') {
      list = list.filter((p) => p.availability === 'disponivel');
    }

    if (searchQuery.trim()) {
      const q = searchQuery.trim().toLowerCase();
      list = list.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.shortDescription.toLowerCase().includes(q) ||
          p.subcategory.toLowerCase().includes(q)
      );
    }

    list.sort((a, b) => {
      if (sortBy === 'price_asc') {
        if (a.price === null && b.price === null) return 0;
        if (a.price === null) return 1;
        if (b.price === null) return -1;
        return a.price - b.price;
      }
      if (sortBy === 'price_desc') {
        if (a.price === null && b.price === null) return 0;
        if (a.price === null) return 1;
        if (b.price === null) return -1;
        return b.price - a.price;
      }
      if (sortBy === 'name_asc') return a.name.localeCompare(b.name, 'pt-PT');
      if (sortBy === 'newest') return b.createdAt.localeCompare(a.createdAt);
      if (a.isPopular !== b.isPopular) return a.isPopular ? -1 : 1;
      return b.createdAt.localeCompare(a.createdAt);
    });

    return list;
  }, [products, selectedCategory, priceRange, collectionFilter, sortBy, searchQuery]);

  const resetFilters = () => {
    setSelectedCategory('all');
    setPriceRange('all');
    setCollectionFilter('all');
    setSearchQuery('');
    setSortBy('popular');
  };

  const hasActiveFilters =
    selectedCategory !== 'all' ||
    priceRange !== 'all' ||
    collectionFilter !== 'all' ||
    searchQuery.trim() !== '';

  return (
    <div className="craft-surface min-h-[75vh]">
      <div className="bg-[#B5DCE6]/30 border-b border-[#B5DCE6]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <p className="font-subtitle text-xs font-medium tracking-widest uppercase text-[#839FB6]">
            Catálogo MinhArte Handmade
          </p>
          <h1 className="font-display text-5xl sm:text-6xl font-bold text-[#171717] mt-1">
            Loja de Croché Artesanal
          </h1>
          <p className="text-sm sm:text-base text-[#171717]/80 mt-2 max-w-2xl">
            Explore amigurumis, santinhos e anjinhos decorativos e flores eternas feitos à mão.
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setSelectedCategory('all')}
              className={`px-4 py-2 rounded-lg text-xs sm:text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                selectedCategory === 'all'
                  ? 'bg-[#171717] text-white'
                  : 'bg-white border border-[#B5DCE6] text-[#171717] hover:bg-[#B5DCE6]/35'
              }`}
            >
              Todas as Categorias
            </button>
            {CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-4 py-2 rounded-lg text-xs sm:text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  selectedCategory === cat.id
                    ? 'bg-[#171717] text-white'
                    : 'bg-white border border-[#B5DCE6] text-[#171717] hover:bg-[#B5DCE6]/35'
                }`}
              >
                {cat.name}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-6 border-b border-[#B5DCE6]">
          <div className="relative w-full lg:max-w-xs">
            <Search className="w-4 h-4 text-[#839FB6] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Pesquisar peça..."
              aria-label="Pesquisar na loja"
              className="w-full pl-10 pr-4 py-2.5 rounded-lg bg-white border border-[#B5DCE6] text-sm text-[#171717] placeholder:text-[#839FB6]"
            />
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="flex items-center gap-1.5 text-xs text-[#839FB6] mr-1">
              <SlidersHorizontal className="w-3.5 h-3.5" />
              <span>Filtros:</span>
            </div>

            <select
              aria-label="Filtrar por coleção"
              value={collectionFilter}
              onChange={(e) => setCollectionFilter(e.target.value as CollectionFilter)}
              className="px-3 py-2 rounded-lg bg-white border border-[#B5DCE6] text-xs sm:text-sm text-[#171717]"
            >
              <option value="all">Todas as coleções</option>
              <option value="popular">Populares</option>
              <option value="new">Novidades</option>
              <option value="available">Pronta entrega</option>
            </select>

            <select
              aria-label="Filtrar por preço"
              value={priceRange}
              onChange={(e) => setPriceRange(e.target.value as PriceRange)}
              className="px-3 py-2 rounded-lg bg-white border border-[#B5DCE6] text-xs sm:text-sm text-[#171717]"
            >
              <option value="all">Qualquer preço</option>
              <option value="under25">Até 25 €</option>
              <option value="25to45">25 € a 45 €</option>
              <option value="over45">Mais de 45 €</option>
            </select>

            <select
              aria-label="Ordenar produtos"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortOption)}
              className="px-3 py-2 rounded-lg bg-white border border-[#B5DCE6] text-xs sm:text-sm text-[#171717]"
            >
              <option value="popular">Ordenar: Mais Populares</option>
              <option value="newest">Ordenar: Novidades</option>
              <option value="price_asc">Preço: Menor para Maior</option>
              <option value="price_desc">Preço: Maior para Menor</option>
              <option value="name_asc">Nome (A–Z)</option>
            </select>

            {hasActiveFilters && (
              <button
                type="button"
                onClick={resetFilters}
                className="inline-flex items-center gap-1 px-3 py-2 rounded-lg text-xs font-medium text-[#CE8381] hover:bg-[#F9AFAD]/25 transition-colors cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
                <span>Limpar</span>
              </button>
            )}
          </div>
        </div>

        <div className="py-5 text-xs text-[#839FB6] tabular-nums">
          A mostrar {filteredProducts.length}{' '}
          {filteredProducts.length === 1 ? 'peça artesanal' : 'peças artesanais'}
        </div>

        {filteredProducts.length === 0 ? (
          <div className="py-20 text-center bg-white border border-[#B5DCE6] rounded-2xl space-y-3">
            <p className="font-display text-3xl font-bold text-[#171717]">
              Nenhuma peça corresponde aos filtros atuais
            </p>
            <p className="text-sm text-[#171717]/75">
              Experimente ajustar a categoria ou o intervalo de preço.
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="mt-2 px-5 py-2.5 rounded-lg bg-[#171717] text-white text-sm font-medium hover:bg-[#333333] transition-colors cursor-pointer"
            >
              Repor filtros
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 pb-12">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
