import React from 'react';
import { Instagram, Mail } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { MinhArteLogo } from './CrochetMotifs';

export function Footer() {
  const { navigate, storeSettings } = useStore();

  return (
    <footer className="bg-[#B5DCE6]/25 border-t border-[#B5DCE6] text-[#171717]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand summary with official logo */}
          <div className="space-y-4">
            <MinhArteLogo size="lg" />
            <p className="text-sm text-[#171717]/75 leading-relaxed max-w-xs">
              Uma identidade que traduz o cuidado, a criatividade e a beleza de criar com as próprias mãos. Inspirada no coração de Viana do Castelo.
            </p>
            <div className="flex items-center gap-4 pt-1 text-sm text-[#171717]">
              <a
                href={`mailto:${storeSettings.email}`}
                className="inline-flex items-center gap-1.5 hover:text-[#839FB6] transition-colors"
              >
                <Mail className="w-4 h-4" />
                <span>Email</span>
              </a>
              <a
                href={storeSettings.instagramUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 hover:text-[#839FB6] transition-colors"
              >
                <Instagram className="w-4 h-4" />
                <span>{storeSettings.instagramHandle}</span>
              </a>
            </div>
          </div>

          {/* Loja & Categorias */}
          <div className="space-y-3">
            <h3 className="font-display text-2xl font-bold text-[#171717]">
              Coleções
            </h3>
            <ul className="space-y-2 text-sm text-[#171717]/75">
              <li>
                <button
                  type="button"
                  onClick={() => navigate('shop', { category: 'all' })}
                  className="hover:text-[#171717] transition-colors cursor-pointer"
                >
                  Toda a Loja
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => navigate('shop', { category: 'amigurumis' })}
                  className="hover:text-[#171717] transition-colors cursor-pointer"
                >
                  Amigurumis
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => navigate('shop', { category: 'decoracao' })}
                  className="hover:text-[#171717] transition-colors cursor-pointer"
                >
                  Decoração · Santinhos & Anjinhos
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => navigate('shop', { category: 'flores' })}
                  className="hover:text-[#171717] transition-colors cursor-pointer"
                >
                  Flores de Croché
                </button>
              </li>
            </ul>
          </div>

          {/* Marca & Serviços */}
          <div className="space-y-3">
            <h3 className="font-display text-2xl font-bold text-[#171717]">
              Atelier
            </h3>
            <ul className="space-y-2 text-sm text-[#171717]/75">
              <li>
                <button
                  type="button"
                  onClick={() => navigate('about')}
                  className="hover:text-[#171717] transition-colors cursor-pointer"
                >
                  Sobre Nós e Essência
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => navigate('custom')}
                  className="hover:text-[#171717] transition-colors cursor-pointer"
                >
                  Pedidos Personalizados
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => navigate('favorites')}
                  className="hover:text-[#171717] transition-colors cursor-pointer"
                >
                  Os Meus Favoritos
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => navigate('contact')}
                  className="hover:text-[#171717] transition-colors cursor-pointer"
                >
                  Contactos e Apoio
                </button>
              </li>
            </ul>
          </div>

          {/* Encomendas & Informação */}
          <div className="space-y-3">
            <h3 className="font-display text-2xl font-bold text-[#171717]">
              Encomendas e Envios
            </h3>
            <ul className="space-y-2 text-sm text-[#171717]/75">
              <li>
                <button
                  type="button"
                  onClick={() => navigate('orders')}
                  className="hover:text-[#171717] transition-colors cursor-pointer"
                >
                  Acompanhar e Gerir Encomendas
                </button>
              </li>
              <li>Envio gratuito a partir de {storeSettings.freeShippingThreshold} €</li>
              <li>Pagamentos via MB WAY, Multibanco e Cartão</li>
              <li className="text-xs pt-1">{storeSettings.atelierLocation}</li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-[#B5DCE6] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#171717]/70">
          <p>
            © {new Date().getFullYear()} {storeSettings.brandName}. Todos os direitos reservados.
          </p>
          <p className="font-subtitle">
            Feito à mão com carinho e dedicação
          </p>
        </div>
      </div>
    </footer>
  );
}
