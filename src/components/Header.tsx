import React, { useState } from 'react';
import { Heart, Menu, Search, ShoppingBag, X } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { MinhArteLogo } from './CrochetMotifs';
import { PageRoute } from '../types';

interface HeaderProps {
  onOpenSearch: () => void;
}

const NAV_ITEMS: { label: string; route: PageRoute }[] = [
  { label: 'Início', route: 'home' },
  { label: 'Loja', route: 'shop' },
  { label: 'Personalização', route: 'custom' },
  { label: 'Sobre Nós', route: 'about' },
  { label: 'Contactos', route: 'contact' },
];

export function Header({ onOpenSearch }: HeaderProps) {
  const { route, navigate, cartCount, setIsCartOpen, favorites, storeSettings } = useStore();
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNav = (target: PageRoute) => {
    navigate(target);
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-[#B5DCE6]/70">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-8">
        {/* Zone 1: Logótipo Oficial Horizontal (proporção original preservada) */}
        <button
          type="button"
          onClick={() => handleNav('home')}
          className="py-1 text-left whitespace-nowrap shrink-0 cursor-pointer flex items-center"
          aria-label={`${storeSettings.brandName} — Página inicial`}
        >
          <MinhArteLogo layout="horizontal" size="md" />
        </button>

        {/* Zone 2: Clean Single-Line Navigation Links */}
        <nav
          aria-label="Navegação principal"
          className="hidden lg:flex items-center gap-7 text-sm font-medium text-[#171717]/75"
        >
          {NAV_ITEMS.map((item) => {
            const active = route === item.route;
            return (
              <button
                key={item.route}
                type="button"
                onClick={() => handleNav(item.route)}
                className={`relative py-1 whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer ${
                  active ? 'text-[#171717] font-semibold' : 'hover:text-[#171717]'
                }`}
              >
                {item.label}
                {active && (
                  <span
                    aria-hidden="true"
                    className="absolute left-0 right-0 -bottom-0.5 h-[2px] bg-[#5FCAE8]"
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Compact Utility Actions + Primary Cart Action */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          <button
            type="button"
            onClick={onOpenSearch}
            className="w-10 h-10 flex items-center justify-center rounded-lg text-[#171717]/75 hover:text-[#171717] hover:bg-[#B5DCE6]/30 transition-colors cursor-pointer"
            aria-label="Pesquisar produtos"
          >
            <Search className="w-[18px] h-[18px]" strokeWidth={1.75} />
          </button>

          <button
            type="button"
            onClick={() => handleNav('favorites')}
            className="relative w-10 h-10 flex items-center justify-center rounded-lg text-[#171717]/75 hover:text-[#171717] hover:bg-[#B5DCE6]/30 transition-colors cursor-pointer"
            aria-label={`Favoritos (${favorites.length})`}
          >
            <Heart
              className={`w-[18px] h-[18px] ${
                route === 'favorites' ? 'fill-[#F9AFAD] text-[#CE8381]' : ''
              }`}
              strokeWidth={1.75}
            />
            {favorites.length > 0 && (
              <span className="absolute top-1.5 right-1.5 min-w-[16px] h-4 px-1 rounded-full bg-[#F9B5A5] text-[#171717] text-[10px] font-bold flex items-center justify-center tabular-nums">
                {favorites.length}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={() => setIsCartOpen(true)}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#B5DCE6] text-[#171717] border border-[#171717]/15 text-sm font-semibold hover:bg-[#9DC3E4] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            aria-label={`Abrir carrinho com ${cartCount} artigos`}
          >
            <ShoppingBag className="w-4 h-4" strokeWidth={1.85} />
            <span className="hidden sm:inline">Carrinho</span>
            <span className="tabular-nums">({cartCount})</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            className="lg:hidden w-10 h-10 flex items-center justify-center rounded-lg text-[#171717] hover:bg-[#B5DCE6]/30 transition-colors cursor-pointer"
            aria-label={mobileOpen ? 'Fechar menu' : 'Abrir menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-[#B5DCE6]/60 bg-white px-4 py-4">
          <nav aria-label="Menu móvel" className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => {
              const active = route === item.route;
              return (
                <button
                  key={item.route}
                  type="button"
                  onClick={() => handleNav(item.route)}
                  className={`w-full text-left px-3 py-3 rounded-lg text-base transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#B5DCE6]/35 text-[#171717] font-semibold'
                      : 'text-[#171717]/75 hover:bg-[#B5DCE6]/20 hover:text-[#171717]'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
            <button
              type="button"
              onClick={() => handleNav('orders')}
              className="w-full text-left px-3 py-3 rounded-lg text-base text-[#171717]/75 hover:bg-[#B5DCE6]/20 hover:text-[#171717] transition-colors cursor-pointer"
            >
              Encomendas e Gestão
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
