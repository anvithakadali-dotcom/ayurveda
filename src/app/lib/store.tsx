"use client";

import React, { createContext, useContext, useState, useEffect } from 'react';
import { DoshaQuizOutput } from '@/ai/flows/ai-dosha-detection-quiz-flow';
import { Product } from './products';

interface UserProfile {
  name: string;
  email: string;
  dosha?: DoshaQuizOutput;
}

interface CartItem extends Product {
  quantity: number;
}

interface AppContextType {
  user: UserProfile | null;
  setUser: (user: UserProfile | null) => void;
  cart: CartItem[];
  addToCart: (product: Product) => void;
  removeFromCart: (productId: string) => void;
  clearCart: () => void;
  quizResult: DoshaQuizOutput | null;
  setQuizResult: (result: DoshaQuizOutput) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<UserProfile | null>(null);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [quizResult, setQuizResult] = useState<DoshaQuizOutput | null>(null);

  useEffect(() => {
    const savedUser = localStorage.getItem('ayurveda_user');
    const savedCart = localStorage.getItem('ayurveda_cart');
    const savedQuiz = localStorage.getItem('ayurveda_quiz');
    if (savedUser) setUser(JSON.parse(savedUser));
    if (savedCart) setCart(JSON.parse(savedCart));
    if (savedQuiz) setQuizResult(JSON.parse(savedQuiz));
  }, []);

  useEffect(() => {
    localStorage.setItem('ayurveda_user', JSON.stringify(user));
  }, [user]);

  useEffect(() => {
    localStorage.setItem('ayurveda_cart', JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem('ayurveda_quiz', JSON.stringify(quizResult));
  }, [quizResult]);

  const addToCart = (product: Product) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item => item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item);
      }
      return [...prev, { ...product, quantity: 1 }];
    });
  };

  const removeFromCart = (productId: string) => {
    setCart(prev => prev.filter(item => item.id !== productId));
  };

  const clearCart = () => setCart([]);

  return (
    <AppContext.Provider value={{ user, setUser, cart, addToCart, removeFromCart, clearCart, quizResult, setQuizResult }}>
      {children}
    </AppContext.Provider>
  );
};

export const useAppContext = () => {
  const context = useContext(AppContext);
  if (!context) throw new Error('useAppContext must be used within AppProvider');
  return context;
};
