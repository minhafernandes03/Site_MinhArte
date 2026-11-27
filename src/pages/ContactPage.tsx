import React, { useState } from 'react';
import { CheckCircle2, Clock, Instagram, Mail, MapPin } from 'lucide-react';
import { useStore } from '../context/StoreContext';

const FAQS = [
  {
    q: 'Qual é o prazo médio de produção artesanal?',
    a: 'Peças marcadas como disponíveis seguem em 2 dias úteis. Peças feitas por encomenda ou personalizadas levam entre 4 a 8 dias úteis, consoante a complexidade.',
  },
  {
    q: 'Como lavar e cuidar dos amigurumis, santinhos e anjinhos em croché?',
    a: 'Recomendamos limpeza suave à mão com água fria e sabão neutro, sem torcer. Secar naturalmente à sombra sobre uma toalha plana para manter a forma original.',
  },
  {
    q: 'É possível encomendar santinhos, anjinhos ou flores para batizados e eventos?',
    a: 'Sim. Para batizados, casamentos ou nascimentos com quantidades especiais, utilize a página de Personalização ou envie-nos mensagem com antecedência.',
  },
];

export function ContactPage() {
  const { storeSettings, showToast } = useStore();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('Dúvida sobre produto');
  const [message, setMessage] = useState('');
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;
    setSent(true);
    showToast('Mensagem enviada. Responderemos com a maior brevidade.');
    setName('');
    setEmail('');
    setMessage('');
  };

  return (
    <div className="craft-surface">
      <div className="bg-[#B5DCE6]/30 border-b border-[#B5DCE6]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <p className="font-subtitle text-xs font-medium tracking-widest uppercase text-[#839FB6]">
            Apoio ao Cliente
          </p>
          <h1 className="font-display text-5xl sm:text-6xl font-bold text-[#171717] mt-1">
            Contactos
          </h1>
          <p className="text-sm sm:text-base text-[#171717]/80 mt-2 max-w-2xl">
            Tem alguma dúvida sobre tamanhos, cores, envios ou encomendas especiais? Teremos todo o gosto em conversar consigo.
          </p>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-white border border-[#B5DCE6] rounded-2xl p-6 sm:p-8 space-y-5">
              <h2 className="font-display text-3xl font-bold text-[#171717]">
                Canais Diretos
              </h2>

              <div className="space-y-4 text-sm">
                <div className="flex items-start gap-3">
                  <Mail className="w-4 h-4 text-[#839FB6] mt-1 shrink-0" />
                  <div>
                    <p className="font-semibold text-[#171717]">Email</p>
                    <a
                      href={`mailto:${storeSettings.email}`}
                      className="text-[#171717]/75 hover:text-[#839FB6] transition-colors"
                    >
                      {storeSettings.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Instagram className="w-4 h-4 text-[#839FB6] mt-1 shrink-0" />
                  <div>
                    <p className="font-semibold text-[#171717]">Instagram</p>
                    <a
                      href={storeSettings.instagramUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="text-[#171717]/75 hover:text-[#839FB6] transition-colors"
                    >
                      {storeSettings.instagramHandle}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="w-4 h-4 text-[#839FB6] mt-1 shrink-0" />
                  <div>
                    <p className="font-semibold text-[#171717]">Atendimento</p>
                    <p className="text-[#171717]/75">
                      Segunda a Sexta · 09:30 às 18:00 (resposta até 24h úteis)
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-[#839FB6] mt-1 shrink-0" />
                  <div>
                    <p className="font-semibold text-[#171717]">Atelier</p>
                    <p className="text-[#171717]/75">{storeSettings.atelierLocation}</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-[#EECAB9]/30 border border-[#EECAB9] rounded-2xl p-6 sm:p-8 space-y-4">
              <h2 className="font-display text-3xl font-bold text-[#171717]">
                Perguntas Frequentes
              </h2>
              <div className="space-y-4">
                {FAQS.map((faq) => (
                  <div key={faq.q} className="space-y-1">
                    <p className="text-sm font-semibold text-[#171717]">{faq.q}</p>
                    <p className="text-xs text-[#171717]/75 leading-relaxed">{faq.a}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 bg-white border border-[#B5DCE6] rounded-2xl p-6 sm:p-8">
            <h2 className="font-display text-3xl font-bold text-[#171717] mb-6">
              Envie-nos uma mensagem
            </h2>

            {sent ? (
              <div className="py-10 text-center space-y-4">
                <CheckCircle2 className="w-10 h-10 text-[#5FCAE8] mx-auto" strokeWidth={1.6} />
                <p className="font-display text-3xl font-bold text-[#171717]">
                  Mensagem enviada com sucesso
                </p>
                <p className="text-sm text-[#171717]/75 max-w-md mx-auto">
                  Obrigada pelo seu contacto. Responderemos para o email indicado assim que possível.
                </p>
                <button
                  type="button"
                  onClick={() => setSent(false)}
                  className="px-5 py-2.5 rounded-lg border border-[#B5DCE6] text-sm font-medium text-[#171717] hover:bg-[#B5DCE6]/25 cursor-pointer"
                >
                  Enviar nova mensagem
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-[#171717]/75 mb-1">
                      Nome *
                    </label>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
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
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="o.seu.email@exemplo.pt"
                      className="w-full px-3.5 py-2.5 rounded-lg bg-white border border-[#B5DCE6] text-sm text-[#171717]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#171717]/75 mb-1">
                    Assunto
                  </label>
                  <select
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-lg bg-white border border-[#B5DCE6] text-sm text-[#171717]"
                  >
                    <option value="Dúvida sobre produto">Dúvida sobre produto</option>
                    <option value="Acompanhamento de encomenda">Acompanhamento de encomenda</option>
                    <option value="Pedido personalizado / Evento">Pedido personalizado / Evento</option>
                    <option value="Outro assunto">Outro assunto</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#171717]/75 mb-1">
                    Mensagem *
                  </label>
                  <textarea
                    required
                    rows={5}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Escreva aqui a sua mensagem..."
                    className="w-full px-3.5 py-2.5 rounded-lg bg-white border border-[#B5DCE6] text-sm text-[#171717]"
                  />
                </div>

                <button
                  type="submit"
                  className="px-6 py-3 rounded-lg bg-[#171717] text-white text-sm font-medium hover:bg-[#333333] transition-colors cursor-pointer"
                >
                  Enviar Mensagem
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
