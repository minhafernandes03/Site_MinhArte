import React, { useState } from 'react';
import { ArrowLeft, CheckCircle2, Lock, ShieldCheck, Truck } from 'lucide-react';
import { PAYMENT_METHODS, SHIPPING_METHODS } from '../data/catalog';
import { formatEUR, formatPrice, useStore } from '../context/StoreContext';
import { Order, PaymentMethodId, ShippingMethodId } from '../types';
import { SafeImage } from '../components/CrochetMotifs';

export function CheckoutPage() {
  const {
    cart,
    products,
    cartSubtotal,
    hasUnpricedCartItems,
    storeSettings,
    placeOrder,
    navigate,
  } = useStore();

  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [postalCode, setPostalCode] = useState('');
  const [city, setCity] = useState('');
  const [country, setCountry] = useState('Portugal');
  const [notes, setNotes] = useState('');

  const [shippingMethod, setShippingMethod] = useState<ShippingMethodId>('standard');
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethodId>('mbway');
  const [confirmedOrder, setConfirmedOrder] = useState<Order | null>(null);
  const [errorMsg, setErrorMsg] = useState('');

  const shippingOption = SHIPPING_METHODS.find((m) => m.id === shippingMethod);
  let shippingCost = shippingOption ? shippingOption.price : 4.5;
  if (
    shippingMethod === 'standard' &&
    !hasUnpricedCartItems &&
    cartSubtotal >= storeSettings.freeShippingThreshold
  ) {
    shippingCost = 0;
  }
  const total = cartSubtotal + shippingCost;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (cart.length === 0) return;

    if (!fullName.trim() || !email.trim() || !phone.trim() || !address.trim() || !postalCode.trim() || !city.trim()) {
      setErrorMsg('Por favor, preencha todos os campos obrigatórios de entrega.');
      return;
    }
    setErrorMsg('');

    const order = placeOrder({
      customer: {
        fullName: fullName.trim(),
        email: email.trim(),
        phone: phone.trim(),
        address: address.trim(),
        postalCode: postalCode.trim(),
        city: city.trim(),
        country: country.trim(),
        notes: notes.trim() || undefined,
      },
      shippingMethod,
      paymentMethod,
    });
    setConfirmedOrder(order);
  };

  if (confirmedOrder) {
    return (
      <div className="craft-surface py-14 sm:py-20">
        <div className="max-w-2xl mx-auto px-4 sm:px-6">
          <div className="bg-white border border-[#B5DCE6] rounded-2xl p-8 sm:p-10 space-y-6">
            <div className="flex items-center gap-3 text-[#171717]">
              <CheckCircle2 className="w-8 h-8 text-[#5FCAE8] shrink-0" strokeWidth={1.6} />
              <div>
                <p className="font-subtitle text-xs font-medium uppercase tracking-widest text-[#839FB6]">
                  Encomenda Registada
                </p>
                <h1 className="font-display text-4xl font-bold text-[#171717]">
                  Obrigada, {confirmedOrder.customer.fullName}
                </h1>
              </div>
            </div>

            <div className="p-4 rounded-xl bg-[#B5DCE6]/25 border border-[#B5DCE6] flex flex-wrap items-center justify-between gap-4 text-sm">
              <div>
                <span className="text-xs text-[#839FB6] block">Número da Encomenda</span>
                <span className="font-semibold text-[#171717] tabular-nums">
                  {confirmedOrder.id}
                </span>
              </div>
              <div>
                <span className="text-xs text-[#839FB6] block">Estado Atual</span>
                <span className="font-semibold text-[#171717]">{confirmedOrder.status}</span>
              </div>
              <div>
                <span className="text-xs text-[#839FB6] block">Total</span>
                <span className="font-semibold text-[#171717] tabular-nums">
                  {confirmedOrder.items.some((i) => i.price === null)
                    ? 'A confirmar'
                    : formatEUR(confirmedOrder.total)}
                </span>
              </div>
            </div>

            {confirmedOrder.paymentReference && !confirmedOrder.items.some((i) => i.price === null) && (
              <div className="p-4 rounded-xl bg-[#9DC3E4]/25 border border-[#9DC3E4] text-sm text-[#171717]">
                <p className="font-semibold">Dados para Pagamento Multibanco</p>
                <p className="text-xs text-[#171717]/75 mt-1 tabular-nums">
                  {confirmedOrder.paymentReference} · Valor: {formatEUR(confirmedOrder.total)}
                </p>
              </div>
            )}

            <div className="space-y-3">
              <h2 className="font-display text-3xl font-bold text-[#171717]">
                Resumo das Peças
              </h2>
              <div className="divide-y divide-[#B5DCE6]/60 border-y border-[#B5DCE6]/60">
                {confirmedOrder.items.map((item, idx) => (
                  <div key={`${item.productId}-${idx}`} className="py-3 flex items-center justify-between gap-4 text-sm">
                    <div>
                      <p className="font-medium text-[#171717]">
                        {item.quantity}× {item.name}
                      </p>
                      <p className="text-xs text-[#171717]/70">
                        Cor: {item.colorName}
                        {item.customNote ? ` · Nota: ${item.customNote}` : ''}
                      </p>
                    </div>
                    <span className="font-medium text-[#171717] tabular-nums">
                      {item.price !== null
                        ? formatEUR(item.price * item.quantity)
                        : formatPrice(null)}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="text-xs text-[#171717]/75 space-y-1">
              <p>
                <span className="font-semibold text-[#171717]">Envio para:</span>{' '}
                {confirmedOrder.customer.address}, {confirmedOrder.customer.postalCode}{' '}
                {confirmedOrder.customer.city} ({confirmedOrder.customer.country})
              </p>
              <p>
                <span className="font-semibold text-[#171717]">Email de contacto:</span>{' '}
                {confirmedOrder.customer.email}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => navigate('orders')}
                className="px-5 py-2.5 rounded-lg bg-[#171717] text-white text-sm font-medium hover:bg-[#333333] transition-colors cursor-pointer"
              >
                Gerir ou acompanhar encomenda
              </button>
              <button
                type="button"
                onClick={() => navigate('shop')}
                className="px-5 py-2.5 rounded-lg border border-[#B5DCE6] bg-white text-[#171717] text-sm font-medium hover:bg-[#B5DCE6]/25 transition-colors cursor-pointer"
              >
                Voltar à Loja
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (cart.length === 0) {
    return (
      <div className="craft-surface py-20">
        <div className="max-w-lg mx-auto px-4 text-center space-y-4">
          <h1 className="font-display text-5xl font-bold text-[#171717]">
            O seu carrinho está vazio
          </h1>
          <p className="text-sm text-[#171717]/75">
            Adicione uma ou mais peças artesanais antes de avançar para o checkout.
          </p>
          <button
            type="button"
            onClick={() => navigate('shop')}
            className="px-6 py-3 rounded-lg bg-[#171717] text-white text-sm font-medium hover:bg-[#333333] transition-colors cursor-pointer"
          >
            Ir para a Loja
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="craft-surface py-10 sm:py-14">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <button
          type="button"
          onClick={() => navigate('shop')}
          className="inline-flex items-center gap-2 text-sm text-[#171717]/75 hover:text-[#171717] transition-colors mb-6 cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Voltar à Loja</span>
        </button>

        <h1 className="font-display text-5xl font-bold text-[#171717] mb-8">
          Finalizar Encomenda
        </h1>

        <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-7 space-y-8">
            <section className="bg-white border border-[#B5DCE6] rounded-2xl p-6 sm:p-8 space-y-5">
              <h2 className="font-display text-3xl font-bold text-[#171717]">
                01. Dados de Entrega
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="sm:col-span-2">
                  <label className="block text-xs font-semibold text-[#171717]/75 mb-1">
                    Nome completo *
                  </label>
                  <input
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Ex.: Inês Ferreira"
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

                <div>
                  <label className="block text-xs font-semibold text-[#171717]/75 mb-1">
                    Telemóvel *
                  </label>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+351 9XX XXX XXX"
                    className="w-full px-3.5 py-2.5 rounded-lg bg-white border border-[#B5DCE6] text-sm text-[#171717]"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="block text-xs font-semibold text-[#171717]/75 mb-1">
                    Morada completa *
                  </label>
                  <input
                    type="text"
                    required
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    placeholder="Rua, número, andar..."
                    className="w-full px-3.5 py-2.5 rounded-lg bg-white border border-[#B5DCE6] text-sm text-[#171717]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#171717]/75 mb-1">
                    Código Postal *
                  </label>
                  <input
                    type="text"
                    required
                    value={postalCode}
                    onChange={(e) => setPostalCode(e.target.value)}
                    placeholder="0000-000"
                    className="w-full px-3.5 py-2.5 rounded-lg bg-white border border-[#B5DCE6] text-sm text-[#171717]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#171717]/75 mb-1">
                    Localidade *
                  </label>
                  <input
                    type="text"
                    required
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    placeholder="Cidade / Concelho"
                    className="w-full px-3.5 py-2.5 rounded-lg bg-white border border-[#B5DCE6] text-sm text-[#171717]"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="block text-xs font-semibold text-[#171717]/75 mb-1">
                    País
                  </label>
                  <select
                    value={country}
                    onChange={(e) => setCountry(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-lg bg-white border border-[#B5DCE6] text-sm text-[#171717]"
                  >
                    <option value="Portugal">Portugal (Continente e Ilhas)</option>
                    <option value="Espanha">Espanha</option>
                    <option value="União Europeia">Outro país da União Europeia</option>
                  </select>
                </div>

                <div className="sm:col-span-2">
                  <label className="block text-xs font-semibold text-[#171717]/75 mb-1">
                    Notas de entrega ou embrulho para oferta
                  </label>
                  <textarea
                    rows={2}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Ex.: Embrulho de oferta com cartão manuscrito..."
                    className="w-full px-3.5 py-2.5 rounded-lg bg-white border border-[#B5DCE6] text-sm text-[#171717]"
                  />
                </div>
              </div>
            </section>

            <section className="bg-white border border-[#B5DCE6] rounded-2xl p-6 sm:p-8 space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="font-display text-3xl font-bold text-[#171717]">
                  02. Método de Envio
                </h2>
                <Truck className="w-5 h-5 text-[#839FB6]" />
              </div>

              <div className="space-y-3">
                {SHIPPING_METHODS.map((method) => {
                  const isFreeStandard =
                    method.id === 'standard' &&
                    cartSubtotal >= storeSettings.freeShippingThreshold;
                  const price = isFreeStandard ? 0 : method.price;
                  const active = shippingMethod === method.id;

                  return (
                    <label
                      key={method.id}
                      className={`flex items-start justify-between gap-4 p-4 rounded-xl border cursor-pointer transition-colors ${
                        active
                          ? 'bg-[#B5DCE6]/25 border-[#171717]'
                          : 'bg-white border-[#B5DCE6] hover:bg-[#B5DCE6]/15'
                      }`}
                    >
                      <div className="flex items-start gap-3">
                        <input
                          type="radio"
                          name="shippingMethod"
                          value={method.id}
                          checked={active}
                          onChange={() => setShippingMethod(method.id)}
                          className="mt-1 accent-[#171717]"
                        />
                        <div>
                          <p className="text-sm font-semibold text-[#171717]">
                            {method.name}
                          </p>
                          <p className="text-xs text-[#839FB6] mt-0.5">{method.eta}</p>
                          <p className="text-xs text-[#171717]/75 mt-1">{method.description}</p>
                        </div>
                      </div>
                      <span className="text-sm font-semibold text-[#171717] tabular-nums shrink-0">
                        {price === 0 ? 'Gratuito' : formatEUR(price)}
                      </span>
                    </label>
                  );
                })}
              </div>
            </section>

            <section className="bg-white border border-[#B5DCE6] rounded-2xl p-6 sm:p-8 space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="font-display text-3xl font-bold text-[#171717]">
                  03. Método de Pagamento
                </h2>
                <Lock className="w-4 h-4 text-[#839FB6]" />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {PAYMENT_METHODS.map((pm) => {
                  const active = paymentMethod === pm.id;
                  return (
                    <label
                      key={pm.id}
                      className={`p-4 rounded-xl border cursor-pointer transition-colors ${
                        active
                          ? 'bg-[#B5DCE6]/25 border-[#171717]'
                          : 'bg-white border-[#B5DCE6] hover:bg-[#B5DCE6]/15'
                      }`}
                    >
                      <div className="flex items-center gap-2.5">
                        <input
                          type="radio"
                          name="paymentMethod"
                          value={pm.id}
                          checked={active}
                          onChange={() => setPaymentMethod(pm.id)}
                          className="accent-[#171717]"
                        />
                        <span className="text-sm font-semibold text-[#171717]">
                          {pm.name}
                        </span>
                      </div>
                      <p className="text-xs text-[#171717]/75 mt-1.5 pl-6">
                        {pm.description}
                      </p>
                    </label>
                  );
                })}
              </div>

              <p className="text-xs text-[#171717]/75 flex items-center gap-1.5 pt-1">
                <ShieldCheck className="w-4 h-4 text-[#5FCAE8] shrink-0" />
                <span>
                  Fluxo preparado para integração direta com gateway de pagamentos (Stripe, Ifthenpay ou Easypay).
                </span>
              </p>
            </section>
          </div>

          <aside className="lg:col-span-5 bg-white border border-[#B5DCE6] rounded-2xl p-6 sm:p-8 space-y-6 lg:sticky lg:top-24">
            <h2 className="font-display text-3xl font-bold text-[#171717]">
              Resumo da Encomenda
            </h2>

            <div className="divide-y divide-[#B5DCE6]/60 max-h-80 overflow-y-auto pr-1">
              {cart.map((item) => {
                const product = products.find((p) => p.id === item.productId);
                if (!product) return null;
                return (
                  <div key={item.key} className="py-3.5 flex items-center gap-3.5">
                    <div className="w-14 h-14 rounded-lg overflow-hidden bg-[#B5DCE6]/15 shrink-0">
                      <SafeImage
                        src={product.images[0]}
                        alt={product.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-[#171717] truncate">
                        {product.name}
                      </p>
                      <p className="text-xs text-[#171717]/70">
                        {item.quantity}× · {item.selectedColor.name}
                      </p>
                      {item.customNote && (
                        <p className="text-xs text-[#171717]/70 italic truncate">
                          {item.customNote}
                        </p>
                      )}
                    </div>
                    <span
                      className={`text-sm shrink-0 ${
                        product.price !== null
                          ? 'font-semibold text-[#171717] tabular-nums'
                          : 'font-medium text-[#839FB6]'
                      }`}
                    >
                      {product.price !== null
                        ? formatEUR(product.price * item.quantity)
                        : formatPrice(null)}
                    </span>
                  </div>
                );
              })}
            </div>

            <div className="space-y-2 pt-3 border-t border-[#B5DCE6] text-sm">
              <div className="flex justify-between text-[#171717]/75">
                <span>Subtotal</span>
                <span className="tabular-nums text-[#171717]">
                  {hasUnpricedCartItems ? 'A definir' : formatEUR(cartSubtotal)}
                </span>
              </div>
              <div className="flex justify-between text-[#171717]/75">
                <span>Envio ({shippingOption?.name})</span>
                <span className="tabular-nums text-[#171717]">
                  {shippingCost === 0 ? 'Gratuito' : formatEUR(shippingCost)}
                </span>
              </div>
              <div className="flex justify-between pt-3 border-t border-[#B5DCE6] text-lg font-semibold text-[#171717]">
                <span>Total</span>
                <span className="tabular-nums">
                  {hasUnpricedCartItems ? 'A confirmar' : formatEUR(total)}
                </span>
              </div>
            </div>

            {errorMsg && (
              <p className="text-xs text-[#CE8381] font-semibold">{errorMsg}</p>
            )}

            <button
              type="submit"
              className="w-full py-3.5 px-6 rounded-lg bg-[#171717] text-white text-sm font-medium hover:bg-[#333333] transition-colors cursor-pointer"
            >
              {hasUnpricedCartItems
                ? 'Submeter Pedido de Encomenda'
                : `Confirmar Encomenda (${formatEUR(total)})`}
            </button>
          </aside>
        </form>
      </div>
    </div>
  );
}
