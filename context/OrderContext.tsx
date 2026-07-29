'use client';

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { Product, OrderItemState } from '../types';

interface OrderContextType {
  items: OrderItemState[];
  addToOrder: (product: Product, quantity?: number) => void;
  removeFromOrder: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  clearOrder: () => void;
  totalCount: number;
  estimatedTotal: number;
  isDrawerOpen: boolean;
  openDrawer: () => void;
  closeDrawer: () => void;
  toggleDrawer: () => void;
}

const OrderContext = createContext<OrderContextType | undefined>(undefined);

const LOCAL_STORAGE_KEY = 'dentiq_selected_order_items';

export function OrderProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<OrderItemState[]>([]);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [isInitialized, setIsInitialized] = useState(false);

  // Load initial order selection from localStorage
  useEffect(() => {
    try {
      const saved = localStorage.getItem(LOCAL_STORAGE_KEY);
      if (saved) {
        setItems(JSON.parse(saved));
      }
    } catch {
      // Ignore localStorage errors
    } finally {
      setIsInitialized(true);
    }
  }, []);

  // Sync to localStorage
  useEffect(() => {
    if (!isInitialized) return;
    try {
      localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(items));
    } catch {
      // Ignore storage errors
    }
  }, [items, isInitialized]);

  const addToOrder = (product: Product, quantity: number = 1) => {
    if (quantity <= 0 || product.stock <= 0) return;

    setItems((prevItems) => {
      const existingIndex = prevItems.findIndex((i) => i.product._id === product._id);
      if (existingIndex > -1) {
        const updated = [...prevItems];
        const validStock = typeof product.stock === 'number' && product.stock > 0 ? product.stock : 9999;
        const newQty = Math.min(validStock, updated[existingIndex].quantity + quantity);
        updated[existingIndex] = {
          ...updated[existingIndex],
          quantity: newQty,
        };
        return updated;
      }
      const validStock = typeof product.stock === 'number' && product.stock > 0 ? product.stock : 9999;
      return [...prevItems, { product, quantity: Math.min(validStock, quantity) }];

    });
  };

  const removeFromOrder = (productId: string) => {
    setItems((prevItems) => prevItems.filter((i) => i.product._id !== productId));
  };

  const updateQuantity = (productId: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromOrder(productId);
      return;
    }
    setItems((prevItems) =>
      prevItems.map((item) => {
        if (item.product._id === productId) {
          const maxStock = item.product.stock || 100;
          return {
            ...item,
            quantity: Math.min(maxStock, quantity),
          };
        }
        return item;
      })
    );
  };

  const clearOrder = () => {
    setItems([]);
  };

  const totalCount = items.reduce((sum, item) => sum + item.quantity, 0);

  const estimatedTotal = items.reduce((sum, item) => sum + item.product.price * item.quantity, 0);

  const openDrawer = () => setIsDrawerOpen(true);
  const closeDrawer = () => setIsDrawerOpen(false);
  const toggleDrawer = () => setIsDrawerOpen((prev) => !prev);

  return (
    <OrderContext.Provider
      value={{
        items,
        addToOrder,
        removeFromOrder,
        updateQuantity,
        clearOrder,
        totalCount,
        estimatedTotal,
        isDrawerOpen,
        openDrawer,
        closeDrawer,
        toggleDrawer,
      }}
    >
      {children}
    </OrderContext.Provider>
  );
}

export function useOrder() {
  const context = useContext(OrderContext);
  if (!context) {
    throw new Error('useOrder must be used within an OrderProvider');
  }
  return context;
}
