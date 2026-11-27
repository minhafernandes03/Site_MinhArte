import React from 'react';
import { ArrowRight } from 'lucide-react';
import { BRAND_IMAGES } from '../data/catalog';
import { useStore } from '../context/StoreContext';
import { CrochetStitchDivider, MinhArteLogo, SafeImage } from '../components/CrochetMotifs';

export function AboutPage() {
  const { navigate } = useStore();

  return (
    <div className="craft-surface">
      {/* Editorial Intro com Logótipo Vertical Oficial */}
      <section className="bg-[#B5DCE6]/30 border-b border-[#B5DCE6]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20 text-center space-y-6">
          <div className="flex justify-center">
            <MinhArteLogo size="xl" />
          </div>
          <p className="font-subtitle text-xs font-medium tracking-widest uppercase text-[#839FB6]">
            Essência da Marca
          </p>
          <h1 className="font-display text-5xl sm:text-6xl font-bold text-[#171717] leading-tight text-balance">
            O cuidado, a criatividade e a beleza de criar com as próprias mãos
          </h1>
          <p className="text-base sm:text-lg text-[#171717]/80 max-w-2xl mx-auto leading-relaxed">
            A MinhArte Handmade une o universo do feito à mão a uma linguagem visual leve, afetiva e contemporânea. O nosso coração construído com fios e atravessado por uma agulha é inspirado no coração de Viana do Castelo.
          </p>
        </div>
      </section>

      {/* Story Split */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
          <div className="lg:col-span-6">
            <div className="h-full min-h-[320px] rounded-2xl overflow-hidden border border-[#B5DCE6] bg-white">
              <SafeImage
                src={BRAND_IMAGES.aboutCraft}
                alt="Processo artesanal de croché na MinhArte Handmade"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          <div className="lg:col-span-6 flex flex-col justify-center space-y-5">
            <h2 className="font-display text-4xl sm:text-5xl font-bold text-[#171717]">
              O valor do gesto humano em cada ponto
            </h2>
            <p className="text-base text-[#171717]/80 leading-relaxed">
              Num mundo acelerado, escolher uma peça feita à mão é escolher tempo, intenção e carinho. Cada amigurumi, cada santinho, cada anjinho decorativo e cada flor de croché é construída ponto a ponto — o que torna cada criação subtilmente única.
            </p>
            <p className="text-base text-[#171717]/80 leading-relaxed">
              Cada projeto nasce da escolha livre do cliente: desde tons serenos e pastel até combinações vibrantes ou clássicas, adaptamos sempre os fios e os detalhes ao gosto de quem encomenda.
            </p>
          </div>
        </div>
      </section>

      <CrochetStitchDivider />

      {/* Four Brand Pillars */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="p-7 rounded-2xl bg-[#B5DCE6]/25 border border-[#B5DCE6] space-y-2">
            <p className="font-subtitle text-xs font-medium text-[#839FB6]">01. Delicada</p>
            <h3 className="font-display text-3xl font-bold text-[#171717]">
              Formas Suaves
            </h3>
            <p className="text-sm text-[#171717]/75 leading-relaxed">
              Traços suaves e acabamentos delicados que acolhem cada detalhe do seu espaço.
            </p>
          </div>

          <div className="p-7 rounded-2xl bg-[#EECAB9]/30 border border-[#EECAB9] space-y-2">
            <p className="font-subtitle text-xs font-medium text-[#CE8381]">02. Artesanal</p>
            <h3 className="font-display text-3xl font-bold text-[#171717]">
              Feito à Mão
            </h3>
            <p className="text-sm text-[#171717]/75 leading-relaxed">
              Cada fio é tecido manualmente com agulha, dedicação e algodão 100% natural.
            </p>
          </div>

          <div className="p-7 rounded-2xl bg-[#9DC3E4]/25 border border-[#9DC3E4] space-y-2">
            <p className="font-subtitle text-xs font-medium text-[#839FB6]">03. Acolhedora</p>
            <h3 className="font-display text-3xl font-bold text-[#171717]">
              Cores à Sua Escolha
            </h3>
            <p className="text-sm text-[#171717]/75 leading-relaxed">
              Liberdade total na escolha das cores e combinações para cada projeto único.
            </p>
          </div>

          <div className="p-7 rounded-2xl bg-[#F9AFAD]/25 border border-[#F9AFAD] space-y-2">
            <p className="font-subtitle text-xs font-medium text-[#CE8381]">04. Autoral</p>
            <h3 className="font-display text-3xl font-bold text-[#171717]">
              Tradição de Viana
            </h3>
            <p className="text-sm text-[#171717]/75 leading-relaxed">
              Identidade inspirada no coração de Viana do Castelo e no afeto familiar.
            </p>
          </div>
        </div>

        <div className="mt-12 text-center flex flex-wrap justify-center gap-4">
          <button
            type="button"
            onClick={() => navigate('shop')}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#171717] text-white text-sm font-medium hover:bg-[#333333] transition-colors cursor-pointer"
          >
            <span>Explorar a Loja</span>
            <ArrowRight className="w-4 h-4 text-[#5FCAE8]" />
          </button>
          <button
            type="button"
            onClick={() => navigate('custom')}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-lg border border-[#839FB6]/60 bg-white text-[#171717] text-sm font-medium hover:bg-[#B5DCE6]/30 transition-colors cursor-pointer"
          >
            <span>Pedir Peça Personalizada</span>
          </button>
        </div>
      </section>
    </div>
  );
}
