import React, { createContext, useContext, useEffect, useState } from 'react';
import {
  CartItem,
  ColorOption,
  CustomRequest,
  Order,
  OrderCustomer,
  OrderStatus,
  PageRoute,
  PaymentMethodId,
  Product,
  ShippingMethodId,
  StoreSettings,
  Testimonial,
} from '../types';
import {
  DEFAULT_STORE_SETTINGS,
  INITIAL_PRODUCTS,
  SHIPPING_METHODS,
} from '../data/catalog';

const STORAGE_KEYS = {
  products: 'minharte_products_v3',
  cart: 'minharte_cart_v1',
  favorites: 'minharte_favorites_v1',
  orders: 'minharte_orders_v1',
  customRequests: 'minharte_custom_requests_v1',
  testimonials: 'minharte_testimonials_v1',
  newsletter: 'minharte_newsletter_v1',
  settings: 'minharte_settings_v2',
};

function readStorage<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

interface StoreContextValue {
  route: PageRoute;
  activeProductId: string | null;
  shopInitialCategory: string;
  navigate: (route: PageRoute, options?: { productId?: string; category?: string }) => void;
  products: Product[];
  addProduct: (product: Product) => void;
  updateProduct: (product: Product) => void;
  deleteProduct: (id: string) => void;
  cart: CartItem[];
  isCartOpen: boolean;
  setIsCartOpen: (open: boolean) => void;
  addToCart: (product: Product, color: ColorOption, quantity?: number, customNote?: string) => void;
  updateCartQuantity: (key: string, quantity: number) => void;
  removeFromCart: (key: string) => void;
  clearCart: () => void;
  cartCount: number;
  cartSubtotal: number;
  hasUnpricedCartItems: boolean;
  favorites: string[];
  toggleFavorite: (productId: string) => void;
  isFavorite: (productId: string) => boolean;
  orders: Order[];
  placeOrder: (params: {
    customer: OrderCustomer;
    shippingMethod: ShippingMethodId;
    paymentMethod: PaymentMethodId;
  }) => Order;
  updateOrderStatus: (orderId: string, status: OrderStatus) => void;
  customRequests: CustomRequest[];
  submitCustomRequest: (
    req: Omit<CustomRequest, 'id' | 'createdAt' | 'status'>
  ) => CustomRequest;
  testimonials: Testimonial[];
  submitTestimonial: (
    t: Omit<Testimonial, 'id' | 'createdAt' | 'approved'>
  ) => Testimonial;
  toggleTestimonialApproval: (id: string) => void;
  newsletterSubscribers: string[];
  subscribeNewsletter: (email: string) => { ok: boolean; message: string };
  storeSettings: StoreSettings;
  updateStoreSettings: (next: StoreSettings) => void;
  toastMessage: string | null;
  showToast: (msg: string) => void;
}

const StoreContext = createContext<StoreContextValue | null>(null);

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [route, setRoute] = useState<PageRoute>('home');
  const [activeProductId, setActiveProductId] = useState<string | null>(null);
  const [shopInitialCategory, setShopInitialCategory] = useState<string>('all');
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const [products, setProducts] = useState<Product[]>(() =>
    readStorage(STORAGE_KEYS.products, INITIAL_PRODUCTS)
  );
  const [cart, setCart] = useState<CartItem[]>(() => readStorage(STORAGE_KEYS.cart, []));
  const [favorites, setFavorites] = useState<string[]>(() =>
    readStorage(STORAGE_KEYS.favorites, [])
  );
  const [orders, setOrders] = useState<Order[]>(() => readStorage(STORAGE_KEYS.orders, []));
  const [customRequests, setCustomRequests] = useState<CustomRequest[]>(() =>
    readStorage(STORAGE_KEYS.customRequests, [])
  );
  const [testimonials, setTestimonials] = useState<Testimonial[]>(() =>
    readStorage(STORAGE_KEYS.testimonials, [])
  );
  const [newsletterSubscribers, setNewsletterSubscribers] = useState<string[]>(() =>
    readStorage(STORAGE_KEYS.newsletter, [])
  );
  const [storeSettings, setStoreSettings] = useState<StoreSettings>(() =>
    readStorage(STORAGE_KEYS.settings, DEFAULT_STORE_SETTINGS)
  );

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEYS.products, JSON.stringify(products));
  }, [products]);
  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEYS.cart, JSON.stringify(cart));
  }, [cart]);
  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEYS.favorites, JSON.stringify(favorites));
  }, [favorites]);
  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEYS.orders, JSON.stringify(orders));
  }, [orders]);
  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEYS.customRequests, JSON.stringify(customRequests));
  }, [customRequests]);
  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEYS.testimonials, JSON.stringify(testimonials));
  }, [testimonials]);
  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEYS.newsletter, JSON.stringify(newsletterSubscribers));
  }, [newsletterSubscribers]);
  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEYS.settings, JSON.stringify(storeSettings));
  }, [storeSettings]);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    window.setTimeout(() => {
      setToastMessage((prev) => (prev === msg ? null : prev));
    }, 3200);
  };

  const navigate = (
    nextRoute: PageRoute,
    options?: { productId?: string; category?: string }
  ) => {
    setRoute(nextRoute);
    if (options?.productId !== undefined) {
      setActiveProductId(options.productId);
    }
    if (options?.category !== undefined) {
      setShopInitialCategory(options.category);
    } else if (nextRoute === 'shop' && !options?.category) {
      setShopInitialCategory('all');
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const addProduct = (product: Product) => {
    setProducts((prev) => [product, ...prev]);
    showToast(`Peça "${product.name}" adicionada ao catálogo.`);
  };

  const updateProduct = (product: Product) => {
    setProducts((prev) => prev.map((p) => (p.id === product.id ? product : p)));
    showToast(`Peça "${product.name}" atualizada.`);
  };

  const deleteProduct = (id: string) => {
    setProducts((prev) => prev.filter((p) => p.id !== id));
    showToast('Peça removida do catálogo.');
  };

  const addToCart = (
    product: Product,
    color: ColorOption,
    quantity = 1,
    customNote = ''
  ) => {
    const cleanNote = customNote.trim();
    const key = `${product.id}__${color.id}__${cleanNote}`;
    setCart((prev) => {
      const existing = prev.find((item) => item.key === key);
      if (existing) {
        return prev.map((item) =>
          item.key === key ? { ...item, quantity: item.quantity + quantity } : item
        );
      }
      return [
        ...prev,
        {
          key,
          productId: product.id,
          quantity,
          selectedColor: color,
          customNote: cleanNote || undefined,
        },
      ];
    });
    setIsCartOpen(true);
    showToast(`"${product.name}" adicionado ao carrinho.`);
  };

  const updateCartQuantity = (key: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(key);
      return;
    }
    setCart((prev) => prev.map((item) => (item.key === key ? { ...item, quantity } : item)));
  };

  const removeFromCart = (key: string) => {
    setCart((prev) => prev.filter((item) => item.key !== key));
  };

  const clearCart = () => setCart([]);

  const cartCount = cart.reduce((acc, item) => acc + item.quantity, 0);

  const hasUnpricedCartItems = cart.some((item) => {
    const product = products.find((p) => p.id === item.productId);
    return !product || product.price === null;
  });

  const cartSubtotal = cart.reduce((acc, item) => {
    const product = products.find((p) => p.id === item.productId);
    return acc + (product && product.price !== null ? product.price * item.quantity : 0);
  }, 0);

  const toggleFavorite = (productId: string) => {
    setFavorites((prev) => {
      const exists = prev.includes(productId);
      const next = exists ? prev.filter((id) => id !== productId) : [...prev, productId];
      showToast(exists ? 'Removido dos favoritos.' : 'Guardado nos favoritos.');
      return next;
    });
  };

  const isFavorite = (productId: string) => favorites.includes(productId);

  const placeOrder = ({
    customer,
    shippingMethod,
    paymentMethod,
  }: {
    customer: OrderCustomer;
    shippingMethod: ShippingMethodId;
    paymentMethod: PaymentMethodId;
  }): Order => {
    const items = cart
      .map((item) => {
        const product = products.find((p) => p.id === item.productId);
        if (!product) return null;
        return {
          productId: product.id,
          name: product.name,
          price: product.price,
          quantity: item.quantity,
          colorName: item.selectedColor.name,
          colorHex: item.selectedColor.hex,
          customNote: item.customNote,
          image: product.images[0] || '',
        };
      })
      .filter((x): x is NonNullable<typeof x> => x !== null);

    const subtotal = items.reduce(
      (sum, i) => sum + (i.price !== null ? i.price * i.quantity : 0),
      0
    );
    const shippingDef = SHIPPING_METHODS.find((m) => m.id === shippingMethod);
    let shippingCost = shippingDef ? shippingDef.price : 4.5;
    if (shippingMethod === 'standard' && subtotal >= storeSettings.freeShippingThreshold) {
      shippingCost = 0;
    }

    const orderNumber = Math.floor(1000 + Math.random() * 9000);
    const paymentRef =
      paymentMethod === 'multibanco'
        ? `Entidade 21800 · Ref. ${Math.floor(100 + Math.random() * 899)} ${Math.floor(
            100 + Math.random() * 899
          )} ${Math.floor(100 + Math.random() * 899)}`
        : undefined;

    const newOrder: Order = {
      id: `MH-2026-${orderNumber}`,
      createdAt: new Date().toISOString(),
      customer,
      shippingMethod,
      paymentMethod,
      items,
      subtotal,
      shippingCost,
      total: subtotal + shippingCost,
      status: 'Pendente',
      paymentReference: paymentRef,
    };

    setOrders((prev) => [newOrder, ...prev]);
    setCart([]);
    return newOrder;
  };

  const updateOrderStatus = (orderId: string, status: OrderStatus) => {
    setOrders((prev) => prev.map((o) => (o.id === orderId ? { ...o, status } : o)));
    showToast(`Estado da encomenda ${orderId} atualizado para "${status}".`);
  };

  const submitCustomRequest = (
    req: Omit<CustomRequest, 'id' | 'createdAt' | 'status'>
  ): CustomRequest => {
    const newReq: CustomRequest = {
      ...req,
      id: `PERS-${Math.floor(1000 + Math.random() * 9000)}`,
      createdAt: new Date().toISOString(),
      status: 'Recebido',
    };
    setCustomRequests((prev) => [newReq, ...prev]);
    return newReq;
  };

  const submitTestimonial = (
    t: Omit<Testimonial, 'id' | 'createdAt' | 'approved'>
  ): Testimonial => {
    const entry: Testimonial = {
      ...t,
      id: `test-${Date.now()}`,
      createdAt: new Date().toISOString(),
      approved: true,
    };
    setTestimonials((prev) => [entry, ...prev]);
    showToast('Obrigada por partilhar a sua experiência com a MinhArte Handmade.');
    return entry;
  };

  const toggleTestimonialApproval = (id: string) => {
    setTestimonials((prev) =>
      prev.map((t) => (t.id === id ? { ...t, approved: !t.approved } : t))
    );
  };

  const subscribeNewsletter = (email: string) => {
    const normalized = email.trim().toLowerCase();
    if (!normalized || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalized)) {
      return { ok: false, message: 'Por favor, introduza um endereço de email válido.' };
    }
    if (newsletterSubscribers.includes(normalized)) {
      return { ok: true, message: 'Este email já está inscrito na nossa newsletter.' };
    }
    setNewsletterSubscribers((prev) => [normalized, ...prev]);
    return {
      ok: true,
      message: 'Inscrição confirmada. Receberá novidades serenas do atelier.',
    };
  };

  const updateStoreSettings = (next: StoreSettings) => {
    setStoreSettings(next);
    showToast('Definições da marca guardadas.');
  };

  return (
    <StoreContext.Provider
      value={{
        route,
        activeProductId,
        shopInitialCategory,
        navigate,
        products,
        addProduct,
        updateProduct,
        deleteProduct,
        cart,
        isCartOpen,
        setIsCartOpen,
        addToCart,
        updateCartQuantity,
        removeFromCart,
        clearCart,
        cartCount,
        cartSubtotal,
        hasUnpricedCartItems,
        favorites,
        toggleFavorite,
        isFavorite,
        orders,
        placeOrder,
        updateOrderStatus,
        customRequests,
        submitCustomRequest,
        testimonials,
        submitTestimonial,
        toggleTestimonialApproval,
        newsletterSubscribers,
        subscribeNewsletter,
        storeSettings,
        updateStoreSettings,
        toastMessage,
        showToast,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error('useStore must be used inside StoreProvider');
  return ctx;
}

export function formatEUR(value: number) {
  return new Intl.NumberFormat('pt-PT', {
    style: 'currency',
    currency: 'EUR',
  }).format(value);
}

export function formatPrice(price: number | null, fallback = 'Preço a definir') {
  if (price === null) return fallback;
  return formatEUR(price);
}
