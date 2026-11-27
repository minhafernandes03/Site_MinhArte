import React, { useState } from 'react';
import { Check, CheckCircle2 } from 'lucide-react';
import { BRAND_COLORS, CATEGORIES } from '../data/catalog';
import { useStore } from '../context/StoreContext';
import { CategoryId, CustomRequest } from '../types';

export function CustomOrderPage() {
  const { submitCustomRequest, navigate } = useStore();

  const [category, setCategory] = useState<CategoryId>('decoracao');
  const [size, setSize] = useState<'Pequeno' | 'Médio' | 'Grande'>('Médio');
  const [selectedColors, setSelectedColors] = useState<string[]>(['Azul Névoa', 'Branco']);
  const [customColorNote, setCustomColorNote] = useState('');
  const [occasion, setOccasion] = useState('');
  const [details, setDetails] = useState('');
  const [desiredDate, setDesiredDate] = useState('');
  const [customerName, setCustomerName] = useState('');
  const [customerEmail, setCustomerEmail] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [submitted, setSubmitted] = useState<CustomRequest | null>(null);

  const toggleColor = (name: string) => {
    setSelectedColors((prev) => {
      if (prev.includes(name)) {
        return prev.length > 1 ? prev.filter((c) => c !== name) : prev;
      }
      if (prev.length >= 3) {
        return [...prev.slice(1), name];
      }
      return [...prev, name];
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customerName.trim() || !customerEmail.trim() || !details.trim()) return;

    const combinedColors = [
      ...selectedColors,
      ...(customColorNote.trim() ? [customColorNote.trim()] : []),
    ];

    const created = submitCustomRequest({
      customerName: customerName.trim(),
      customerEmail: customerEmail.trim(),
      customerPhone: customerPhone.trim(),
      category,
      size,
      selectedColors: combinedColors,
      occasion: occasion.trim() || 'Presente / Decoração',
      details: details.trim(),
      desiredDate: desiredDate || undefined,
    });
    setSubmitted(created);
    setCustomColorNote('');
  };

  if (submitted) {
    return (
      <div className="craft-surface py-16">
        <div className="max-w-xl mx-auto px-4">
          <div className="bg-white border border-[#B5DCE6] rounded-2xl p-8 sm:p-10 text-center space-y-5">
            <CheckCircle2 className="w-10 h-10 text-[#5FCAE8] mx-auto" strokeWidth={1.6} />
            <div className="space-y-2">
              <p className="font-subtitle text-xs font-medium text-[#839FB6] tabular-nums">
                Pedido {submitted.id}
              </p>
              <h1 className="font-display text-4xl font-bold text-[#171717]">
                Pedido de personalização recebido
              </h1>
              <p className="text-sm text-[#171717]/75 leading-relaxed">
                Obrigada, {submitted.customerName}. Analisaremos os detalhes e as cores escolhidas ({submitted.selectedColors.join(', ')}) e enviaremos orçamento e prazo por email.
              </p>
            </div>
            <div className="flex flex-wrap justify-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => {
                  setSubmitted(null);
                  setDetails('');
                  setOccasion('');
                }}
                className="px-5 py-2.5 rounded-lg bg-[#171717] text-white text-sm font-medium hover:bg-[#333333] transition-colors cursor-pointer"
              >
                Fazer outro pedido
              </button>
              <button
                type="button"
                onClick={() => navigate('orders')}
                className="px-5 py-2.5 rounded-lg border border-[#B5DCE6] bg-white text-[#171717] text-sm font-medium hover:bg-[#B5DCE6]/25 transition-colors cursor-pointer"
              >
                Ver nos Pedidos & Encomendas
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="craft-surface">
      <div className="bg-[#B5DCE6]/30 border-b border-[#B5DCE6]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <p className="font-subtitle text-xs font-medium tracking-widest uppercase text-[#839FB6]">
            Atelier Sob Medida
          </p>
          <h1 className="font-display text-5xl sm:text-6xl font-bold text-[#171717] mt-1">
            Personalização Artesanal
          </h1>
          <p className="text-sm sm:text-base text-[#171717]/80 mt-2 max-w-2xl">
            Imagine um santinho ou anjinho com as cores de um batizado, um ramo eterno para uma ocasião especial ou um amigurumi único. Escolha a paleta, o tamanho e conte-nos os detalhes.
          </p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <form
          onSubmit={handleSubmit}
          className="bg-white border border-[#B5DCE6] rounded-2xl p-6 sm:p-10 space-y-8"
        >
          <div className="space-y-3">
            <label className="block text-sm font-semibold text-[#171717]">
              01. Que tipo de peça gostaria de criar?
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {CATEGORIES.map((cat) => {
                const active = category === cat.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => setCategory(cat.id)}
                    className={`p-4 rounded-xl border text-left transition-colors cursor-pointer ${
                      active
                        ? 'bg-[#B5DCE6]/30 border-[#171717]'
                        : 'bg-white border-[#B5DCE6] hover:bg-[#B5DCE6]/15'
                    }`}
                  >
                    <p className="font-display text-3xl font-bold text-[#171717]">
                      {cat.name}
                    </p>
                    <p className="text-xs text-[#171717]/75 mt-1">{cat.subtitle}</p>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <label className="block text-sm font-semibold text-[#171717]">
                02. Cores pretendidas para o seu projeto
              </label>
              <span className="text-xs text-[#839FB6]">
                Selecionadas: {[...selectedColors, ...(customColorNote.trim() ? [customColorNote.trim()] : [])].join(', ')}
              </span>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {BRAND_COLORS.map((color) => {
                const active = selectedColors.includes(color.name);
                return (
                  <button
                    key={color.id}
                    type="button"
                    onClick={() => toggleColor(color.name)}
                    className={`flex items-center gap-3 p-3 rounded-xl border text-left transition-colors cursor-pointer ${
                      active
                        ? 'bg-[#B5DCE6]/25 border-[#171717]'
                        : 'bg-white border-[#B5DCE6] hover:bg-[#B5DCE6]/15'
                    }`}
                  >
                    <span
                      className="w-6 h-6 rounded-full border border-[#171717]/25 flex items-center justify-center shrink-0"
                      style={{ backgroundColor: color.hex }}
                    >
                      {active && <Check className="w-3.5 h-3.5 text-[#171717]" />}
                    </span>
                    <span className="text-xs sm:text-sm font-medium text-[#171717]">
                      {color.name}
                    </span>
                  </button>
                );
              })}
            </div>
            <div className="pt-1">
              <label htmlFor="custom-free-colors" className="block text-xs font-semibold text-[#171717]/75 mb-1">
                Outras cores à sua escolha (opcional — tem total liberdade fora das sugestões acima)
              </label>
              <input
                id="custom-free-colors"
                type="text"
                value={customColorNote}
                onChange={(e) => setCustomColorNote(e.target.value)}
                placeholder="Ex.: Verde azeitona, dourado, terracota, lavanda, castanho..."
                className="w-full px-3.5 py-2.5 rounded-lg bg-white border border-[#B5DCE6] text-sm text-[#171717]"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="space-y-2.5">
              <label className="block text-sm font-semibold text-[#171717]">
                03. Dimensão pretendida
              </label>
              <div className="grid grid-cols-3 gap-2">
                {(['Pequeno', 'Médio', 'Grande'] as const).map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => setSize(s)}
                    className={`py-2.5 px-3 rounded-lg border text-xs sm:text-sm font-medium transition-colors cursor-pointer ${
                      size === s
                        ? 'bg-[#171717] text-white border-[#171717]'
                        : 'bg-white text-[#171717] border-[#B5DCE6] hover:bg-[#B5DCE6]/20'
                    }`}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-2">
              <label htmlFor="custom-date" className="block text-sm font-semibold text-[#171717]">
                Data ideal de entrega (opcional)
              </label>
              <input
                id="custom-date"
                type="date"
                value={desiredDate}
                onChange={(e) => setDesiredDate(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-lg bg-white border border-[#B5DCE6] text-sm text-[#171717]"
              />
            </div>
          </div>

          <div className="space-y-4">
            <div>
              <label htmlFor="custom-occasion" className="block text-xs font-semibold text-[#171717]/75 mb-1">
                Ocasião ou ambiente (Ex.: Batizado, Quarto de bebé, Oferta especial)
              </label>
              <input
                id="custom-occasion"
                type="text"
                value={occasion}
                onChange={(e) => setOccasion(e.target.value)}
                placeholder="Ex.: Lembrança de batizado / Decoração de sala"
                className="w-full px-3.5 py-2.5 rounded-lg bg-white border border-[#B5DCE6] text-sm text-[#171717]"
              />
            </div>

            <div>
              <label htmlFor="custom-details" className="block text-xs font-semibold text-[#171717]/75 mb-1">
                Descreva os detalhes pretendidos *
              </label>
              <textarea
                id="custom-details"
                required
                rows={4}
                value={details}
                onChange={(e) => setDetails(e.target.value)}
                placeholder="Conte-nos os elementos desejados: tipo de flor, nome ou inicial a bordar, modelo do santinho, anjinho ou animal..."
                className="w-full px-3.5 py-2.5 rounded-lg bg-white border border-[#B5DCE6] text-sm text-[#171717]"
              />
            </div>
          </div>

          <div className="pt-4 border-t border-[#B5DCE6] space-y-4">
            <h2 className="text-sm font-semibold text-[#171717]">
              04. Os seus dados para resposta e orçamento
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs font-semibold text-[#171717]/75 mb-1">
                  Nome *
                </label>
                <input
                  type="text"
                  required
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder="O seu nome"
                  className="w-full px-3.5 py-2.5 rounded-lg bg-white border border-[#B5DCE6] text-sm text-[#171717]"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#171717]/75 mb-1">
                  Email *
                </label>
                <input
                  type="email"
                  required
                  value={customerEmail}
                  onChange={(e) => setCustomerEmail(e.target.value)}
                  placeholder="email@exemplo.pt"
                  className="w-full px-3.5 py-2.5 rounded-lg bg-white border border-[#B5DCE6] text-sm text-[#171717]"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#171717]/75 mb-1">
                  Telemóvel (opcional)
                </label>
                <input
                  type="tel"
                  value={customerPhone}
                  onChange={(e) => setCustomerPhone(e.target.value)}
                  placeholder="+351 9XX XXX XXX"
                  className="w-full px-3.5 py-2.5 rounded-lg bg-white border border-[#B5DCE6] text-sm text-[#171717]"
                />
              </div>
            </div>
          </div>

          <div className="pt-2">
            <button
              type="submit"
              className="w-full sm:w-auto px-8 py-3.5 rounded-lg bg-[#171717] text-white text-sm font-medium hover:bg-[#333333] transition-colors cursor-pointer"
            >
              Enviar Pedido de Personalização
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
