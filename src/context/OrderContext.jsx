import { createContext, useContext, useEffect, useMemo, useState } from 'react';

const OrderContext = createContext(null);
const STORAGE_KEY = 'masala_tapri_order_tray';

export function OrderProvider({ children }) {
  const [items, setItems] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [toast, setToast] = useState({ visible: false, message: '' });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      // Ignore storage quota errors
    }
  }, [items]);

  useEffect(() => {
    if (!toast.visible) return undefined;
    const timer = setTimeout(() => {
      setToast((prev) => ({ ...prev, visible: false }));
    }, 4000);
    return () => clearTimeout(timer);
  }, [toast.visible, toast.message]);

  const addItem = (menuItem) => {
    const id = menuItem._id || menuItem.slug || menuItem.name;
    setItems((prev) => {
      const existing = prev.find((entry) => entry.id === id);
      if (existing) {
        return prev.map((entry) =>
          entry.id === id
            ? { ...entry, quantity: entry.quantity + 1 }
            : entry
        );
      }
      return [
        ...prev,
        {
          id,
          menuItemId: menuItem._id || null,
          name: menuItem.name,
          price: Number(menuItem.price),
          category: menuItem.category,
          quantity: 1,
        },
      ];
    });
    setToast({
      visible: true,
      message: `${menuItem.name} added to custom order enquiry`,
    });
  };

  const updateQuantity = (id, delta) => {
    setItems((prev) =>
      prev
        .map((entry) =>
          entry.id === id
            ? { ...entry, quantity: entry.quantity + delta }
            : entry
        )
        .filter((entry) => entry.quantity > 0)
    );
  };

  const removeItem = (id) => {
    setItems((prev) => prev.filter((entry) => entry.id !== id));
  };

  const clearTray = () => {
    setItems([]);
  };

  const hideToast = () => {
    setToast((prev) => ({ ...prev, visible: false }));
  };

  const totalCount = useMemo(
    () => items.reduce((sum, item) => sum + item.quantity, 0),
    [items]
  );

  const subtotal = useMemo(
    () => items.reduce((sum, item) => sum + item.price * item.quantity, 0),
    [items]
  );

  return (
    <OrderContext.Provider
      value={{
        items,
        totalCount,
        subtotal,
        drawerOpen,
        setDrawerOpen,
        toast,
        hideToast,
        addItem,
        updateQuantity,
        removeItem,
        clearTray,
      }}
    >
      {children}
    </OrderContext.Provider>
  );
}

export function useOrder() {
  const ctx = useContext(OrderContext);
  if (!ctx) {
    throw new Error('useOrder must be used within an OrderProvider');
  }
  return ctx;
}
