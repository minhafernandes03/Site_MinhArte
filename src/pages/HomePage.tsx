import React, { useMemo, useState } from 'react';
import { ArrowRight, Check, MessageSquarePlus } from 'lucide-react';
import { BRAND_IMAGES, CATEGORIES } from '../data/catalog';
import { useStore } from '../context/StoreContext';
import { BotanicalLineAccent, CrochetStitchDivider, SafeImage } from '../components/CrochetMotifs';
import { ProductCard } from '../components/ProductCard';

export function HomePage() {
  const {
    products,
    navigate,
    testimonials,
    submitTestimonial,
    subscribeNewsletter,
  } = useStore();

  const [showcaseTab, setShowcaseTab] = useState<'popular' | 'new'>('popular');
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterFeedback, setNewsletterFeedback] = useState<{
    ok: boolean;
    message: string;
  } | null>(null);

  const [showReviewForm, setShowReviewForm] = useState(false);
  const [reviewAuthor, setReviewAuthor] = useState('');
  const [reviewLocation, setReviewLocation] = useState('');
  const [reviewProduct, setReviewProduct] = useState('');
  const [reviewComment, setReviewComment] = useState('');

  const showcaseProducts = useMemo(() => {
    const filtered =
      showcaseTab === 'popular'
        ? products.filter((p) => p.isPopular)
        : products.filter((p) => p.isNew);
    return filtered.slice(0, 3);
  }, [products, showcaseTab]);

  const approvedTestimonials = testimonials.filter((t) => t.approved);

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const res = subscribeNewsletter(newsletterEmail);
    setNewsletterFeedback(res);
    if (res.ok) setNewsletterEmail('');
  };

  const handleTestimonialSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!reviewAuthor.trim() || !reviewComment.trim()) return;
    submitTestimonial({
      authorName: reviewAuthor.trim(),
      location: reviewLocation.trim() || 'Portugal',
      productName: reviewProduct.trim() || 'Peça MinhArte Handmade',
      comment: reviewComment.trim(),
    });
    setReviewAuthor('');
    setReviewLocation('');
    setReviewProduct('');
    setReviewComment('');
    setShowReviewForm(false);
  };

  return (
    <div className="craft-surface">
      {/* 1. Hero Section — Fundo em Azul Névoa suave + Branco */}
      <section className="relative overflow-hidden border-b border-[#B5DCE6] bg-gradient-to-br from-white via-[#B5DCE6]/30 to-[#EECAB9]/25">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            <div className="lg:col-span-5 flex flex-col justify-center space-y-6">
              <div className="font-subtitle flex items-center gap-2 text-xs tracking-widest text-[#839FB6] uppercase">
                <span>Croché Artesanal</span>
                <span aria-hidden="true">·</span>
                <span>Coração de Viana</span>
              </div>

              <h1 className="font-display text-5xl sm:text-6xl lg:text-[4.25rem] font-bold text-[#171717] leading-[1.02] text-balance">
                O cuidado e a beleza de criar com as próprias mãos
              </h1>

              <p className="text-base sm:text-lg text-[#171717]/80 leading-relaxed max-w-lg">
                Amigurumis, santinhos e anjinhos decorativos e flores eternas em croché. Cada peça traduz dedicação, leveza e acolhimento para o seu lar.
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <button
                  type="button"
                  onClick={() => navigate('shop')}
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg bg-[#171717] text-white text-sm font-medium hover:bg-[#333333] transition-colors cursor-pointer"
                >
                  <span>Comprar agora</span>
                  <ArrowRight className="w-4 h-4 text-[#5FCAE8]" />
                </button>
                <button
                  type="button"
                  onClick={() => navigate('custom')}
                  className="inline-flex items-center gap-2 px-5 py-3.5 rounded-lg border border-[#839FB6]/60 bg-white text-[#171717] text-sm font-medium hover:bg-[#B5DCE6]/35 transition-colors cursor-pointer"
                >
                  <span>Personalizar peça</span>
                </button>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="relative h-full min-h-[300px] sm:min-h-[400px] lg:min-h-[460px] rounded-2xl overflow-hidden border border-[#B5DCE6] bg-[#B5DCE6]/20">
                <SafeImage
                  src={BRAND_IMAGES.hero}
                  alt="Peças artesanais de croché MinhArte Handmade com flores em jarra, amigurumi e novelos"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Categorias em Destaque */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div className="space-y-1.5 max-w-xl">
            <p className="font-subtitle text-xs font-medium tracking-widest uppercase text-[#839FB6]">
              As Nossas Coleções
            </p>
            <h2 className="font-display text-4xl sm:text-5xl font-bold text-[#171717] text-balance">
              Três universos feitos à mão
            </h2>
          </div>
          <button
            type="button"
            onClick={() => navigate('shop')}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#171717] hover:text-[#839FB6] transition-colors self-start md:self-auto cursor-pointer"
          >
            <span>Explorar todo o catálogo</span>
            <ArrowRight className="w-4 h-4 text-[#5FCAE8]" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {CATEGORIES.map((category) => (
            <button
              key={category.id}
              type="button"
              onClick={() => navigate('shop', { category: category.id })}
              className="group text-left bg-white border border-[#B5DCE6]/80 rounded-xl overflow-hidden transition-transform duration-200 hover:-translate-y-0.5 hover:shadow-sm cursor-pointer flex flex-col"
            >
              <div className="aspect-[4/3] w-full bg-[#B5DCE6]/15 overflow-hidden">
                <SafeImage
                  src={category.image}
                  alt={category.name}
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                />
              </div>
              <div className="p-6 space-y-2 flex-1 flex flex-col justify-between">
                <div>
                  <p className="font-subtitle text-xs text-[#839FB6]">{category.subtitle}</p>
                  <h3 className="font-display text-3xl font-bold text-[#171717] mt-1 group-hover:text-[#839FB6] transition-colors">
                    {category.name}
                  </h3>
                  <p className="text-sm text-[#171717]/75 mt-2 leading-relaxed">
                    {category.description}
                  </p>
                </div>
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#171717] pt-3">
                  <span>Ver coleção</span>
                  <ArrowRight className="w-3.5 h-3.5 text-[#5FCAE8] transition-transform group-hover:translate-x-0.5" />
                </span>
              </div>
            </button>
          ))}
        </div>
      </section>

      <CrochetStitchDivider />

      {/* 3. Produtos Populares & Novidades */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-10">
          <div className="space-y-1.5">
            <p className="font-subtitle text-xs font-medium tracking-widest uppercase text-[#839FB6]">
              Curadoria do Atelier
            </p>
            <h2 className="font-display text-4xl sm:text-5xl font-bold text-[#171717]">
              {showcaseTab === 'popular' ? 'Peças Populares' : 'Últimas Novidades'}
            </h2>
          </div>

          <div
            className="inline-flex items-center gap-1 p-1 rounded-lg bg-[#B5DCE6]/30 border border-[#B5DCE6]"
            role="tablist"
            aria-label="Filtrar destaques"
          >
            <button
              type="button"
              role="tab"
              aria-selected={showcaseTab === 'popular'}
              onClick={() => setShowcaseTab('popular')}
              className={`px-4 py-2 rounded-md text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                showcaseTab === 'popular'
                  ? 'bg-white text-[#171717] shadow-xs'
                  : 'text-[#171717]/70 hover:text-[#171717]'
              }`}
            >
              Populares
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={showcaseTab === 'new'}
              onClick={() => setShowcaseTab('new')}
              className={`px-4 py-2 rounded-md text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                showcaseTab === 'new'
                  ? 'bg-white text-[#171717] shadow-xs'
                  : 'text-[#171717]/70 hover:text-[#171717]'
              }`}
            >
              Novidades
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {showcaseProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        <div className="mt-10 text-center">
          <button
            type="button"
            onClick={() => navigate('shop')}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-lg border border-[#839FB6]/60 bg-white text-[#171717] text-sm font-medium hover:bg-[#B5DCE6]/30 transition-colors cursor-pointer"
          >
            <span>Ver todos os produtos da loja</span>
            <ArrowRight className="w-4 h-4 text-[#5FCAE8]" />
          </button>
        </div>
      </section>

      {/* 4. Processo Artesanal */}
      <section className="bg-[#B5DCE6]/25 border-y border-[#B5DCE6]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            <div className="lg:col-span-6">
              <div className="h-full min-h-[300px] sm:min-h-[380px] rounded-2xl overflow-hidden border border-[#B5DCE6] bg-white">
                <SafeImage
                  src={BRAND_IMAGES.aboutCraft}
                  alt="Mãos de mulher a trabalhar croché artesanal com agulha de bambu e fio de algodão"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            <div className="lg:col-span-6 flex flex-col justify-center space-y-6">
              <BotanicalLineAccent className="w-12 h-12 text-[#839FB6]" />
              <h2 className="font-display text-4xl sm:text-5xl font-bold text-[#171717] text-balance">
                O ritmo tranquilo do trabalho manual
              </h2>
              <p className="text-base text-[#171717]/80 leading-relaxed">
                Na MinhArte Handmade não há produção em série. Cada amigurumi, santinho, anjinho ou pétala de croché começa com a escolha cuidadosa de fios 100% algodão, sempre adaptados às cores e aos detalhes escolhidos por cada cliente para o seu projeto.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 pt-3 border-t border-[#839FB6]/40">
                <div>
                  <p className="font-display text-2xl font-bold text-[#171717]">
                    01. Escolha do Fio
                  </p>
                  <p className="text-xs text-[#171717]/75 mt-1 leading-relaxed">
                    Algodão natural macio e fibra antialérgica segura.
                  </p>
                </div>
                <div>
                  <p className="font-display text-2xl font-bold text-[#171717]">
                    02. Ponto a Ponto
                  </p>
                  <p className="text-xs text-[#171717]/75 mt-1 leading-relaxed">
                    Horas de croché manual com acabamento minucioso.
                  </p>
                </div>
                <div>
                  <p className="font-display text-2xl font-bold text-[#171717]">
                    03. Feito para Si
                  </p>
                  <p className="text-xs text-[#171717]/75 mt-1 leading-relaxed">
                    Embrulho cuidado e opções personalizadas à sua medida.
                  </p>
                </div>
              </div>
              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => navigate('about')}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#171717] hover:text-[#839FB6] transition-colors cursor-pointer"
                >
                  <span>Conhecer a essência da marca</span>
                  <ArrowRight className="w-4 h-4 text-[#5FCAE8]" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Testemunhos de Clientes (Sem avaliações inventadas) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div className="space-y-1.5 max-w-xl">
            <p className="font-subtitle text-xs font-medium tracking-widest uppercase text-[#839FB6]">
              Experiências Reais
            </p>
            <h2 className="font-display text-4xl sm:text-5xl font-bold text-[#171717]">
              Testemunhos de Clientes
            </h2>
          </div>

          <button
            type="button"
            onClick={() => setShowReviewForm((v) => !v)}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-[#839FB6]/60 bg-white text-sm font-medium text-[#171717] hover:bg-[#B5DCE6]/25 transition-colors self-start md:self-auto cursor-pointer"
          >
            <MessageSquarePlus className="w-4 h-4 text-[#839FB6]" />
            <span>Partilhar testemunho</span>
          </button>
        </div>

        {showReviewForm && (
          <form
            onSubmit={handleTestimonialSubmit}
            className="mb-10 p-6 sm:p-8 rounded-xl bg-[#B5DCE6]/20 border border-[#B5DCE6] space-y-4"
          >
            <h3 className="font-display text-3xl font-bold text-[#171717]">
              Deixe a sua nota sobre uma peça real
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs font-medium text-[#171717]/75 mb-1">
                  O seu nome *
                </label>
                <input
                  type="text"
                  required
                  value={reviewAuthor}
                  onChange={(e) => setReviewAuthor(e.target.value)}
                  placeholder="Ex.: Mariana S."
                  className="w-full px-3.5 py-2.5 rounded-lg bg-white border border-[#839FB6]/50 text-sm text-[#171717]"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-[#171717]/75 mb-1">
                  Localidade
                </label>
                <input
                  type="text"
                  value={reviewLocation}
                  onChange={(e) => setReviewLocation(e.target.value)}
                  placeholder="Ex.: Viana do Castelo"
                  className="w-full px-3.5 py-2.5 rounded-lg bg-white border border-[#839FB6]/50 text-sm text-[#171717]"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-[#171717]/75 mb-1">
                  Peça adquirida
                </label>
                <input
                  type="text"
                  value={reviewProduct}
                  onChange={(e) => setReviewProduct(e.target.value)}
                  placeholder="Ex.: Anjinho da Guarda"
                  className="w-full px-3.5 py-2.5 rounded-lg bg-white border border-[#839FB6]/50 text-sm text-[#171717]"
                />
              </div>
            </div>
            <div>
              <label className="block text-xs font-medium text-[#171717]/75 mb-1">
                O seu testemunho *
              </label>
              <textarea
                required
                rows={3}
                value={reviewComment}
                onChange={(e) => setReviewComment(e.target.value)}
                placeholder="Conte-nos como foi receber a sua peça artesanal..."
                className="w-full px-3.5 py-2.5 rounded-lg bg-white border border-[#839FB6]/50 text-sm text-[#171717]"
              />
            </div>
            <div className="flex items-center gap-3">
              <button
                type="submit"
                className="px-5 py-2.5 rounded-lg bg-[#171717] text-white text-sm font-medium hover:bg-[#333333] transition-colors cursor-pointer"
              >
                Publicar testemunho
              </button>
              <button
                type="button"
                onClick={() => setShowReviewForm(false)}
                className="px-4 py-2.5 rounded-lg text-sm text-[#171717]/70 hover:text-[#171717] cursor-pointer"
              >
                Cancelar
              </button>
            </div>
          </form>
        )}

        {approvedTestimonials.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {approvedTestimonials.map((item) => (
              <blockquote
                key={item.id}
                className="p-6 rounded-xl bg-white border border-[#B5DCE6] flex flex-col justify-between gap-4"
              >
                <p className="text-sm text-[#171717] leading-relaxed italic">
                  “{item.comment}”
                </p>
                <footer className="pt-3 border-t border-[#B5DCE6]/60 text-xs text-[#171717]/75">
                  <p className="font-semibold text-[#171717]">{item.authorName}</p>
                  <p className="mt-0.5">
                    {item.productName} · {item.location}
                  </p>
                </footer>
              </blockquote>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="p-7 rounded-xl bg-white border border-dashed border-[#839FB6] space-y-2">
              <p className="font-subtitle text-xs font-medium text-[#839FB6]">
                Secção preparada para avaliações verificadas
              </p>
              <p className="font-display text-3xl font-bold text-[#171717]">
                Os testemunhos reais dos clientes serão exibidos aqui
              </p>
              <p className="text-sm text-[#171717]/75 leading-relaxed">
                Para preservar a autenticidade da marca, não exibimos avaliações fictícias. Assim que os clientes partilharem a sua experiência através do botão acima, os relatos reais ficam visíveis neste espaço.
              </p>
            </div>
            <div className="p-7 rounded-xl bg-[#EECAB9]/30 border border-[#EECAB9] flex flex-col justify-between gap-4">
              <div className="space-y-2">
                <p className="font-subtitle text-xs font-medium text-[#CE8381]">
                  Pronta para personalização
                </p>
                <p className="font-display text-3xl font-bold text-[#171717]">
                  Já recebeu uma peça MinhArte Handmade?
                </p>
                <p className="text-sm text-[#171717]/75 leading-relaxed">
                  Partilhe connosco o que sentiu ao abrir a encomenda ou envie uma mensagem diretamente para a página de contactos.
                </p>
              </div>
              <div>
                <button
                  type="button"
                  onClick={() => setShowReviewForm(true)}
                  className="text-sm font-semibold text-[#171717] hover:text-[#CE8381] inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <span>Escrever o primeiro testemunho real</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        )}
      </section>

      {/* 6. Newsletter */}
      <section className="bg-gradient-to-r from-[#B5DCE6]/45 via-[#EECAB9]/35 to-[#F9AFAD]/35 border-t border-[#B5DCE6]">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center space-y-5">
          <p className="font-subtitle text-xs font-medium tracking-widest uppercase text-[#839FB6]">
            Carta do Atelier
          </p>
          <h2 className="font-display text-4xl sm:text-5xl font-bold text-[#171717] text-balance">
            Receba novidades e novas coleções com serenidade
          </h2>
          <p className="text-sm sm:text-base text-[#171717]/80 max-w-xl mx-auto">
            Subscreva para saber em primeira mão quando abrimos vagas de personalização ou lançamos novos santinhos, anjinhos, flores e amigurumis.
          </p>

          <form
            onSubmit={handleNewsletterSubmit}
            className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto pt-2"
          >
            <label htmlFor="home-newsletter-email" className="sr-only">
              Endereço de email
            </label>
            <input
              id="home-newsletter-email"
              type="email"
              required
              value={newsletterEmail}
              onChange={(e) => setNewsletterEmail(e.target.value)}
              placeholder="O seu email..."
              className="flex-1 px-4 py-3 rounded-lg bg-white border border-[#839FB6]/60 text-sm text-[#171717] placeholder:text-[#839FB6]"
            />
            <button
              type="submit"
              className="px-6 py-3 rounded-lg bg-[#171717] text-white text-sm font-medium hover:bg-[#333333] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Subscrever
            </button>
          </form>

          {newsletterFeedback && (
            <p
              className={`inline-flex items-center gap-1.5 text-xs font-semibold ${
                newsletterFeedback.ok ? 'text-[#171717]' : 'text-[#CE8381]'
              }`}
            >
              {newsletterFeedback.ok && <Check className="w-3.5 h-3.5 text-[#5FCAE8]" />}
              <span>{newsletterFeedback.message}</span>
            </p>
          )}
        </div>
      </section>
    </div>
  );
}
