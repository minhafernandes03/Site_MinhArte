import React, { useState } from 'react';
import { Package, Plus, Settings, Sparkles, Trash2 } from 'lucide-react';
import { BRAND_COLORS, BRAND_IMAGES, CATEGORIES } from '../data/catalog';
import { formatEUR, formatPrice, useStore } from '../context/StoreContext';
import { AvailabilityStatus, CategoryId, OrderStatus, Product } from '../types';

const ORDER_STATUSES: OrderStatus[] = [
  'Pendente',
  'Em Produção Artesanal',
  'Enviada',
  'Entregue',
];

export function OrdersManagementPage() {
  const {
    orders,
    updateOrderStatus,
    customRequests,
    products,
    addProduct,
    updateProduct,
    deleteProduct,
    storeSettings,
    updateStoreSettings,
    navigate,
  } = useStore();

  const [activeTab, setActiveTab] = useState<'orders' | 'custom' | 'catalog' | 'settings'>('orders');
  const [searchCode, setSearchCode] = useState('');

  const [showAddProduct, setShowAddProduct] = useState(false);
  const [newName, setNewName] = useState('');
  const [newCategory, setNewCategory] = useState<CategoryId>('decoracao');
  const [newSubcategory, setNewSubcategory] = useState('');
  const [newPrice, setNewPrice] = useState('');
  const [newAvailability, setNewAvailability] = useState<AvailabilityStatus>('por_encomenda');
  const [newShortDesc, setNewShortDesc] = useState('');
  const [newImage, setNewImage] = useState(BRAND_IMAGES.prodAnjinho);

  const [brandName, setBrandName] = useState(storeSettings.brandName);
  const [email, setEmail] = useState(storeSettings.email);
  const [instagramHandle, setInstagramHandle] = useState(storeSettings.instagramHandle);
  const [atelierLocation, setAtelierLocation] = useState(storeSettings.atelierLocation);
  const [freeThreshold, setFreeThreshold] = useState(String(storeSettings.freeShippingThreshold));

  const filteredOrders = orders.filter((o) => {
    if (!searchCode.trim()) return true;
    const q = searchCode.trim().toLowerCase();
    return (
      o.id.toLowerCase().includes(q) ||
      o.customer.fullName.toLowerCase().includes(q) ||
      o.customer.email.toLowerCase().includes(q)
    );
  });

  const handleCreateProduct = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName.trim()) return;
    const slug = newName
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/[^a-z0-9]+/g, '-');

    const parsedPrice = newPrice.trim() ? Number(newPrice) : null;

    const product: Product = {
      id: `mh-${Date.now()}`,
      slug,
      name: newName.trim(),
      category: newCategory,
      subcategory: newSubcategory.trim() || 'Artesanal',
      price: parsedPrice !== null && !Number.isNaN(parsedPrice) && parsedPrice > 0 ? parsedPrice : null,
      availability: newAvailability,
      productionDays: newAvailability === 'disponivel' ? 'Envio em 2 dias úteis' : '5 a 7 dias úteis',
      shortDescription: newShortDesc.trim() || 'Peça artesanal em croché feita à mão.',
      description: newShortDesc.trim() || 'Peça artesanal em croché feita à mão em fio 100% algodão.',
      materials: 'Fio 100% algodão natural.',
      dimensions: 'Medidas sob consulta',
      images: [newImage],
      colors: BRAND_COLORS,
      customizable: true,
      isPopular: false,
      isNew: true,
      createdAt: new Date().toISOString().slice(0, 10),
    };
    addProduct(product);
    setNewName('');
    setNewSubcategory('');
    setNewShortDesc('');
    setShowAddProduct(false);
  };

  const handleSaveSettings = (e: React.FormEvent) => {
    e.preventDefault();
    updateStoreSettings({
      ...storeSettings,
      brandName: brandName.trim() || 'MinhArte Handmade',
      email: email.trim() || storeSettings.email,
      instagramHandle: instagramHandle.trim() || storeSettings.instagramHandle,
      atelierLocation: atelierLocation.trim() || storeSettings.atelierLocation,
      freeShippingThreshold: Number(freeThreshold) || 60,
    });
  };

  return (
    <div className="craft-surface min-h-[75vh]">
      <div className="bg-[#B5DCE6]/30 border-b border-[#B5DCE6]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <p className="font-subtitle text-xs font-medium tracking-widest uppercase text-[#839FB6]">
            Acompanhamento & Administração
          </p>
          <h1 className="font-display text-5xl sm:text-6xl font-bold text-[#171717] mt-1">
            Gestão de Encomendas e Loja
          </h1>
          <p className="text-sm sm:text-base text-[#171717]/80 mt-2 max-w-2xl">
            Consulte o estado das encomendas, reveja pedidos personalizados ou atualize os produtos e informações reais da sua marca.
          </p>

          <div className="mt-7 flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setActiveTab('orders')}
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs sm:text-sm font-medium transition-colors cursor-pointer ${
                activeTab === 'orders'
                  ? 'bg-[#171717] text-white'
                  : 'bg-white border border-[#B5DCE6] text-[#171717]'
              }`}
            >
              <Package className="w-4 h-4" />
              <span>Encomendas ({orders.length})</span>
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('custom')}
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs sm:text-sm font-medium transition-colors cursor-pointer ${
                activeTab === 'custom'
                  ? 'bg-[#171717] text-white'
                  : 'bg-white border border-[#B5DCE6] text-[#171717]'
              }`}
            >
              <Sparkles className="w-4 h-4" />
              <span>Personalizações ({customRequests.length})</span>
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('catalog')}
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs sm:text-sm font-medium transition-colors cursor-pointer ${
                activeTab === 'catalog'
                  ? 'bg-[#171717] text-white'
                  : 'bg-white border border-[#B5DCE6] text-[#171717]'
              }`}
            >
              <span>Catálogo ({products.length})</span>
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('settings')}
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs sm:text-sm font-medium transition-colors cursor-pointer ${
                activeTab === 'settings'
                  ? 'bg-[#171717] text-white'
                  : 'bg-white border border-[#B5DCE6] text-[#171717]'
              }`}
            >
              <Settings className="w-4 h-4" />
              <span>Dados da Marca</span>
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {activeTab === 'orders' && (
          <div className="space-y-6">
            <div className="max-w-sm">
              <input
                type="search"
                value={searchCode}
                onChange={(e) => setSearchCode(e.target.value)}
                placeholder="Procurar por código (MH-2026-...) ou cliente..."
                className="w-full px-4 py-2.5 rounded-lg bg-white border border-[#B5DCE6] text-sm text-[#171717]"
              />
            </div>

            {filteredOrders.length === 0 ? (
              <div className="p-12 text-center bg-white border border-[#B5DCE6] rounded-2xl space-y-3">
                <p className="font-display text-3xl font-bold text-[#171717]">
                  Ainda não existem encomendas registadas
                </p>
                <p className="text-sm text-[#171717]/75">
                  As encomendas submetidas no checkout aparecerão aqui para acompanhamento e gestão de estado.
                </p>
                <button
                  type="button"
                  onClick={() => navigate('shop')}
                  className="px-5 py-2.5 rounded-lg bg-[#171717] text-white text-sm font-medium hover:bg-[#333333] cursor-pointer"
                >
                  Ir para a Loja
                </button>
              </div>
            ) : (
              <div className="space-y-4">
                {filteredOrders.map((order) => (
                  <div
                    key={order.id}
                    className="p-6 rounded-2xl bg-white border border-[#B5DCE6] space-y-4"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-[#B5DCE6]/60">
                      <div>
                        <p className="text-xs text-[#839FB6]">
                          {new Date(order.createdAt).toLocaleDateString('pt-PT', {
                            day: '2-digit',
                            month: 'short',
                            year: 'numeric',
                          })}
                        </p>
                        <h3 className="font-display text-3xl font-bold text-[#171717] tabular-nums">
                          {order.id} · {order.customer.fullName}
                        </h3>
                        <p className="text-xs text-[#171717]/75 mt-0.5">
                          {order.customer.email} · {order.customer.city}
                        </p>
                      </div>

                      <div className="flex items-center gap-3">
                        <span className="text-lg font-semibold text-[#171717] tabular-nums">
                          {order.items.some((i) => i.price === null)
                            ? 'A confirmar'
                            : formatEUR(order.total)}
                        </span>
                        <select
                          aria-label={`Estado da encomenda ${order.id}`}
                          value={order.status}
                          onChange={(e) =>
                            updateOrderStatus(order.id, e.target.value as OrderStatus)
                          }
                          className="px-3 py-2 rounded-lg bg-[#B5DCE6]/25 border border-[#B5DCE6] text-xs font-medium text-[#171717]"
                        >
                          {ORDER_STATUSES.map((st) => (
                            <option key={st} value={st}>
                              {st}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div className="space-y-2 text-sm">
                      {order.items.map((item, idx) => (
                        <div key={`${item.productId}-${idx}`} className="flex justify-between">
                          <span className="text-[#171717]">
                            {item.quantity}× {item.name} ({item.colorName})
                            {item.customNote ? ` — "${item.customNote}"` : ''}
                          </span>
                          <span className="tabular-nums text-[#171717]/75">
                            {item.price !== null
                              ? formatEUR(item.price * item.quantity)
                              : formatPrice(null)}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {activeTab === 'custom' && (
          <div className="space-y-4">
            {customRequests.length === 0 ? (
              <div className="p-12 text-center bg-white border border-[#B5DCE6] rounded-2xl space-y-3">
                <p className="font-display text-3xl font-bold text-[#171717]">
                  Nenhum pedido de personalização recebido
                </p>
                <p className="text-sm text-[#171717]/75">
                  Os formulários submetidos na página de Personalização ficam listados aqui.
                </p>
                <button
                  type="button"
                  onClick={() => navigate('custom')}
                  className="px-5 py-2.5 rounded-lg bg-[#171717] text-white text-sm font-medium hover:bg-[#333333] cursor-pointer"
                >
                  Abrir formulário de personalização
                </button>
              </div>
            ) : (
              customRequests.map((req) => (
                <div
                  key={req.id}
                  className="p-6 rounded-2xl bg-white border border-[#B5DCE6] space-y-2"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="font-display text-3xl font-bold text-[#171717]">
                      {req.id} · {req.customerName}
                    </h3>
                    <span className="text-xs font-semibold text-[#839FB6]">
                      {req.status}
                    </span>
                  </div>
                  <p className="text-xs text-[#171717]/75">
                    Categoria: {req.category} · Tamanho: {req.size} · Cores:{' '}
                    {req.selectedColors.join(', ')}
                  </p>
                  <p className="text-sm text-[#171717] pt-1">{req.details}</p>
                  <p className="text-xs text-[#171717]/70">
                    Contacto: {req.customerEmail} {req.customerPhone ? `· ${req.customerPhone}` : ''}
                  </p>
                </div>
              ))
            )}
          </div>
        )}

        {activeTab === 'catalog' && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <p className="text-sm text-[#171717]/75">
                Adicione novos produtos reais ou remova artigos do catálogo da loja.
              </p>
              <button
                type="button"
                onClick={() => setShowAddProduct((v) => !v)}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#171717] text-white text-xs sm:text-sm font-medium hover:bg-[#333333] cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                <span>Nova Peça</span>
              </button>
            </div>

            {showAddProduct && (
              <form
                onSubmit={handleCreateProduct}
                className="p-6 rounded-2xl bg-white border border-[#B5DCE6] space-y-4"
              >
                <h3 className="font-display text-3xl font-bold text-[#171717]">
                  Adicionar Peça ao Catálogo
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-[#171717]/75 mb-1">
                      Nome da peça *
                    </label>
                    <input
                      type="text"
                      required
                      value={newName}
                      onChange={(e) => setNewName(e.target.value)}
                      placeholder="Ex.: Anjinho Decorativo"
                      className="w-full px-3.5 py-2.5 rounded-lg bg-white border border-[#B5DCE6] text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#171717]/75 mb-1">
                      Categoria
                    </label>
                    <select
                      value={newCategory}
                      onChange={(e) => setNewCategory(e.target.value as CategoryId)}
                      className="w-full px-3.5 py-2.5 rounded-lg bg-white border border-[#B5DCE6] text-sm"
                    >
                      {CATEGORIES.map((c) => (
                        <option key={c.id} value={c.id}>
                          {c.name}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#171717]/75 mb-1">
                      Preço (€) (opcional)
                    </label>
                    <input
                      type="number"
                      min="1"
                      step="0.5"
                      value={newPrice}
                      onChange={(e) => setNewPrice(e.target.value)}
                      placeholder="Definir depois"
                      className="w-full px-3.5 py-2.5 rounded-lg bg-white border border-[#B5DCE6] text-sm tabular-nums"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-[#171717]/75 mb-1">
                      Subcategoria
                    </label>
                    <input
                      type="text"
                      value={newSubcategory}
                      onChange={(e) => setNewSubcategory(e.target.value)}
                      placeholder="Ex.: Santinhos / Anjinhos / Ramos"
                      className="w-full px-3.5 py-2.5 rounded-lg bg-white border border-[#B5DCE6] text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#171717]/75 mb-1">
                      Disponibilidade
                    </label>
                    <select
                      value={newAvailability}
                      onChange={(e) => setNewAvailability(e.target.value as AvailabilityStatus)}
                      className="w-full px-3.5 py-2.5 rounded-lg bg-white border border-[#B5DCE6] text-sm"
                    >
                      <option value="disponivel">Disponível</option>
                      <option value="por_encomenda">Por encomenda</option>
                      <option value="esgotado">Esgotado</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#171717]/75 mb-1">
                      Fotografia base do atelier
                    </label>
                    <select
                      value={newImage}
                      onChange={(e) => setNewImage(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-lg bg-white border border-[#B5DCE6] text-sm"
                    >
                      <option value={BRAND_IMAGES.prodAnjinho}>Anjinho da Guarda Decorativo</option>
                      <option value={BRAND_IMAGES.catDecoracao}>Santinho e Anjinho de Mesa</option>
                      <option value={BRAND_IMAGES.prodSantinha}>Santinha em Croché</option>
                      <option value={BRAND_IMAGES.prodCoelho}>Coelho Amigurumi</option>
                      <option value={BRAND_IMAGES.prodRamoPessego}>Arranjo Floral Pêssego</option>
                      <option value={BRAND_IMAGES.catFlores}>Ramo Flores Kraft</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#171717]/75 mb-1">
                    Descrição breve
                  </label>
                  <input
                    type="text"
                    value={newShortDesc}
                    onChange={(e) => setNewShortDesc(e.target.value)}
                    placeholder="Breve descrição da peça artesanal..."
                    className="w-full px-3.5 py-2.5 rounded-lg bg-white border border-[#B5DCE6] text-sm"
                  />
                </div>

                <div className="flex gap-3">
                  <button
                    type="submit"
                    className="px-5 py-2.5 rounded-lg bg-[#171717] text-white text-sm font-medium hover:bg-[#333333] cursor-pointer"
                  >
                    Guardar Produto
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowAddProduct(false)}
                    className="px-4 py-2.5 rounded-lg text-sm text-[#171717]/70 hover:text-[#171717] cursor-pointer"
                  >
                    Cancelar
                  </button>
                </div>
              </form>
            )}

            <div className="bg-white border border-[#B5DCE6] rounded-2xl divide-y divide-[#B5DCE6]/60">
              {products.map((p) => (
                <div
                  key={p.id}
                  className="p-4 flex flex-wrap items-center justify-between gap-4"
                >
                  <div className="min-w-0">
                    <p className="font-semibold text-sm text-[#171717] truncate">
                      {p.name}
                    </p>
                    <p className="text-xs text-[#839FB6]">
                      {p.category} · {p.subcategory} · {formatPrice(p.price)}
                    </p>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <label className="sr-only" htmlFor={`price-edit-${p.id}`}>
                      Preço de {p.name}
                    </label>
                    <input
                      id={`price-edit-${p.id}`}
                      type="number"
                      min="0"
                      step="0.5"
                      defaultValue={p.price ?? ''}
                      placeholder="Definir €"
                      onBlur={(e) => {
                        const raw = e.target.value.trim();
                        const nextPrice = raw === '' ? null : Number(raw);
                        if (nextPrice !== null && (Number.isNaN(nextPrice) || nextPrice <= 0)) return;
                        if (nextPrice !== p.price) {
                          updateProduct({ ...p, price: nextPrice });
                        }
                      }}
                      className="w-24 px-2.5 py-1.5 rounded-lg border border-[#B5DCE6] text-xs tabular-nums text-[#171717] placeholder:text-[#839FB6]"
                    />
                    <button
                      type="button"
                      onClick={() => navigate('product', { productId: p.id })}
                      className="px-3 py-1.5 rounded-lg border border-[#B5DCE6] text-xs font-medium text-[#171717] hover:bg-[#B5DCE6]/25 cursor-pointer"
                    >
                      Ver
                    </button>
                    <button
                      type="button"
                      onClick={() => deleteProduct(p.id)}
                      className="p-2 rounded-lg text-[#171717]/60 hover:text-[#CE8381] cursor-pointer"
                      aria-label={`Remover ${p.name}`}
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'settings' && (
          <form
            onSubmit={handleSaveSettings}
            className="max-w-2xl bg-white border border-[#B5DCE6] rounded-2xl p-6 sm:p-8 space-y-4"
          >
            <h2 className="font-display text-3xl font-bold text-[#171717]">
              Personalizar Informações Comerciais Reais
            </h2>
            <p className="text-xs text-[#171717]/75">
              Atualize os dados oficiais da marca exibidos no cabeçalho, rodapé e contactos.
            </p>
            <div className="space-y-3">
              <div>
                <label className="block text-xs font-semibold text-[#171717]/75 mb-1">
                  Nome da Marca
                </label>
                <input
                  type="text"
                  value={brandName}
                  onChange={(e) => setBrandName(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-lg bg-white border border-[#B5DCE6] text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#171717]/75 mb-1">
                  Email de Contacto
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-lg bg-white border border-[#B5DCE6] text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#171717]/75 mb-1">
                  Instagram (@utilizador)
                </label>
                <input
                  type="text"
                  value={instagramHandle}
                  onChange={(e) => setInstagramHandle(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-lg bg-white border border-[#B5DCE6] text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#171717]/75 mb-1">
                  Localização / Morada do Atelier
                </label>
                <input
                  type="text"
                  value={atelierLocation}
                  onChange={(e) => setAtelierLocation(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-lg bg-white border border-[#B5DCE6] text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#171717]/75 mb-1">
                  Envio gratuito a partir de (€)
                </label>
                <input
                  type="number"
                  min="0"
                  value={freeThreshold}
                  onChange={(e) => setFreeThreshold(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-lg bg-white border border-[#B5DCE6] text-sm tabular-nums"
                />
              </div>
            </div>
            <button
              type="submit"
              className="px-6 py-2.5 rounded-lg bg-[#171717] text-white text-sm font-medium hover:bg-[#333333] cursor-pointer"
            >
              Guardar Definições
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
