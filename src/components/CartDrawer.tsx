import React from 'react';
import { Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import { formatEUR, formatPrice, useStore } from '../context/StoreContext';
import { SafeImage } from './CrochetMotifs';

export function CartDrawer() {
  const {
    cart,
    isCartOpen,
    setIsCartOpen,
    products,
    updateCartQuantity,
    removeFromCart,
    cartSubtotal,
    hasUnpricedCartItems,
    storeSettings,
    navigate,
  } = useStore();

  if (!isCartOpen) return null;

  const freeThreshold = storeSettings.freeShippingThreshold;
  const remainingForFree = Math.max(0, freeThreshold - cartSubtotal);
  const estimatedShipping =
    cart.length === 0
      ? 0
      : !hasUnpricedCartItems && cartSubtotal >= freeThreshold
      ? 0
      : storeSettings.standardShippingCost;
  const estimatedTotal = cartSubtotal + estimatedShipping;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-[#171717]/35 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-label="Carrinho de compras"
    >
      <div
        className="fixed inset-0"
        onClick={() => setIsCartOpen(false)}
        aria-hidden="true"
      />
      <aside className="relative z-10 w-full max-w-md bg-white h-full flex flex-col border-l border-[#B5DCE6] shadow-xl">
        <div className="px-6 py-5 border-b border-[#B5DCE6]/70 flex items-center justify-between">
          <div>
            <h2 className="font-display text-3xl font-bold text-[#171717]">
              O Seu Carrinho
            </h2>
            <p className="font-subtitle text-xs text-[#171717]/70 mt-0.5">
              Peças feitas à mão com dedicação
            </p>
          </div>
          <button
            type="button"
            onClick={() => setIsCartOpen(false)}
            className="w-10 h-10 flex items-center justify-center rounded-lg text-[#171717]/70 hover:text-[#171717] hover:bg-[#B5DCE6]/30 transition-colors cursor-pointer"
            aria-label="Fechar carrinho"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Free shipping indicator */}
        {cart.length > 0 && !hasUnpricedCartItems && (
          <div className="px-6 py-3 bg-[#B5DCE6]/25 border-b border-[#B5DCE6]/60 text-xs text-[#171717]">
            {remainingForFree === 0 ? (
              <p className="font-semibold text-[#171717]">
                Beneficia de envio nacional standard gratuito.
              </p>
            ) : (
              <p>
                Faltam{' '}
                <span className="font-semibold tabular-nums">
                  {formatEUR(remainingForFree)}
                </span>{' '}
                para envio standard gratuito (a partir de {formatEUR(freeThreshold)}).
              </p>
            )}
            <div className="w-full h-1.5 bg-[#B5DCE6]/50 rounded-full overflow-hidden mt-2">
              <div
                className="h-full bg-[#5FCAE8] transition-all duration-300"
                style={{
                  width: `${Math.min(100, (cartSubtotal / freeThreshold) * 100)}%`,
                }}
              />
            </div>
          </div>
        )}

        {/* Cart items */}
        <div className="flex-1 overflow-y-auto px-6 py-5 space-y-5">
          {cart.length === 0 ? (
            <div className="py-16 text-center space-y-4">
              <div className="w-14 h-14 mx-auto rounded-full bg-[#B5DCE6]/35 flex items-center justify-center text-[#171717]">
                <ShoppingBag className="w-6 h-6" strokeWidth={1.5} />
              </div>
              <div className="space-y-1">
                <p className="font-display text-3xl font-bold text-[#171717]">
                  O carrinho está vazio
                </p>
                <p className="text-sm text-[#171717]/70 max-w-xs mx-auto">
                  Explore os nossos amigurumis, flores eternas e santinhos e anjinhos decorativos.
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  setIsCartOpen(false);
                  navigate('shop');
                }}
                className="inline-flex items-center justify-center px-5 py-2.5 rounded-lg bg-[#171717] text-white text-sm font-medium hover:bg-[#333333] transition-colors cursor-pointer"
              >
                Explorar a Loja
              </button>
            </div>
          ) : (
            cart.map((item) => {
              const product = products.find((p) => p.id === item.productId);
              if (!product) return null;

              return (
                <div
                  key={item.key}
                  className="flex gap-4 pb-5 border-b border-[#B5DCE6]/50 last:border-b-0"
                >
                  <button
                    type="button"
                    onClick={() => {
                      setIsCartOpen(false);
                      navigate('product', { productId: product.id });
                    }}
                    className="w-20 h-20 rounded-lg overflow-hidden bg-[#B5DCE6]/20 shrink-0 cursor-pointer"
                  >
                    <SafeImage
                      src={product.images[0]}
                      alt={product.name}
                      className="w-full h-full object-cover"
                    />
                  </button>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <button
                        type="button"
                        onClick={() => {
                          setIsCartOpen(false);
                          navigate('product', { productId: product.id });
                        }}
                        className="text-left text-sm font-semibold text-[#171717] hover:text-[#839FB6] transition-colors truncate cursor-pointer"
                      >
                        {product.name}
                      </button>
                      <button
                        type="button"
                        onClick={() => removeFromCart(item.key)}
                        className="text-[#171717]/60 hover:text-[#CE8381] p-1 transition-colors cursor-pointer"
                        aria-label={`Remover ${product.name}`}
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>

                    <div className="flex items-center gap-2 text-xs text-[#171717]/70 mt-1">
                      <span
                        className="w-3 h-3 rounded-full border border-[#171717]/20 shrink-0"
                        style={{ backgroundColor: item.selectedColor.hex }}
                      />
                      <span>{item.selectedColor.name}</span>
                    </div>

                    {item.customNote && (
                      <p className="text-xs text-[#171717]/70 mt-1 italic break-words">
                        Nota: {item.customNote}
                      </p>
                    )}

                    <div className="flex items-center justify-between mt-3">
                      <div className="inline-flex items-center border border-[#839FB6]/50 rounded-lg bg-white">
                        <button
                          type="button"
                          onClick={() => updateCartQuantity(item.key, item.quantity - 1)}
                          className="w-8 h-8 flex items-center justify-center text-[#171717]/70 hover:text-[#171717] cursor-pointer"
                          aria-label="Diminuir quantidade"
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span className="w-8 text-center text-xs font-medium tabular-nums text-[#171717]">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => updateCartQuantity(item.key, item.quantity + 1)}
                          className="w-8 h-8 flex items-center justify-center text-[#171717]/70 hover:text-[#171717] cursor-pointer"
                          aria-label="Aumentar quantidade"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      <span
                        className={`text-sm ${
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
                  </div>
                </div>
              );
            })
          )}
        </div>

        {/* Summary & Checkout Action */}
        {cart.length > 0 && (
          <div className="px-6 py-5 border-t border-[#B5DCE6] bg-[#B5DCE6]/15 space-y-4">
            <div className="space-y-1.5 text-sm">
              <div className="flex items-center justify-between text-[#171717]/75">
                <span>Subtotal</span>
                <span className="tabular-nums text-[#171717]">
                  {hasUnpricedCartItems ? 'A definir' : formatEUR(cartSubtotal)}
                </span>
              </div>
              <div className="flex items-center justify-between text-[#171717]/75">
                <span>Envio estimado (Standard)</span>
                <span className="tabular-nums text-[#171717]">
                  {estimatedShipping === 0 ? 'Gratuito' : formatEUR(estimatedShipping)}
                </span>
              </div>
              <div className="flex items-center justify-between pt-2 border-t border-[#B5DCE6] text-base font-semibold text-[#171717]">
                <span>Total estimado</span>
                <span className="tabular-nums">
                  {hasUnpricedCartItems ? 'A confirmar' : formatEUR(estimatedTotal)}
                </span>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-2.5">
              <button
                type="button"
                onClick={() => {
                  setIsCartOpen(false);
                  navigate('checkout');
                }}
                className="w-full py-3 px-5 rounded-lg bg-[#171717] text-white text-sm font-medium hover:bg-[#333333] transition-colors cursor-pointer"
              >
                Finalizar Encomenda
              </button>
              <button
                type="button"
                onClick={() => setIsCartOpen(false)}
                className="w-full py-2.5 px-5 rounded-lg border border-[#839FB6]/50 bg-white text-[#171717] text-sm font-medium hover:bg-[#B5DCE6]/20 transition-colors cursor-pointer"
              >
                Continuar a Comprar
              </button>
            </div>
          </div>
        )}
      </aside>
    </div>
  );
}
