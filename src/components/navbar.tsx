"use client";

import Link from 'next/link';
import { ShoppingCart, User, Menu, Search, Leaf } from 'lucide-react';
import { Button } from './ui/button';
import { useAppContext } from '@/app/lib/store';
import { useState } from 'react';

export default function Navbar() {
  const { cart, user } = useAppContext();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const cartCount = cart.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <nav className="sticky top-0 z-50 w-full glassmorphism border-b">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          <div className="flex items-center gap-2">
            <Link href="/" className="flex items-center gap-2 group">
              <div className="bg-primary p-2 rounded-lg group-hover:rotate-12 transition-transform">
                <Leaf className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-headline font-bold text-foreground">AyurVedaAI</span>
            </Link>
          </div>

          <div className="hidden md:flex items-center space-x-8">
            <Link href="/marketplace" className="text-sm font-medium hover:text-primary transition-colors">Marketplace</Link>
            <Link href="/quiz" className="text-sm font-medium hover:text-primary transition-colors">Dosha Quiz</Link>
            <Link href="/chat" className="text-sm font-medium hover:text-primary transition-colors">AI Assistant</Link>
            {user && <Link href="/dashboard" className="text-sm font-medium hover:text-primary transition-colors">Dashboard</Link>}
          </div>

          <div className="flex items-center space-x-4">
            <Link href="/cart">
              <Button variant="ghost" size="icon" className="relative">
                <ShoppingCart className="w-5 h-5" />
                {cartCount > 0 && (
                  <span className="absolute -top-1 -right-1 bg-secondary text-secondary-foreground text-[10px] font-bold px-1.5 py-0.5 rounded-full ring-2 ring-background">
                    {cartCount}
                  </span>
                )}
              </Button>
            </Link>
            
            <Link href={user ? "/dashboard" : "/quiz"}>
              <Button variant="ghost" size="icon">
                <User className="w-5 h-5" />
              </Button>
            </Link>

            <Button variant="ghost" size="icon" className="md:hidden" onClick={() => setIsMenuOpen(!isMenuOpen)}>
              <Menu className="w-5 h-5" />
            </Button>
          </div>
        </div>
      </div>

      {isMenuOpen && (
        <div className="md:hidden glassmorphism border-t px-4 py-4 flex flex-col space-y-4">
          <Link href="/marketplace" className="text-lg font-medium" onClick={() => setIsMenuOpen(false)}>Marketplace</Link>
          <Link href="/quiz" className="text-lg font-medium" onClick={() => setIsMenuOpen(false)}>Dosha Quiz</Link>
          <Link href="/chat" className="text-lg font-medium" onClick={() => setIsMenuOpen(false)}>AI Assistant</Link>
          {user && <Link href="/dashboard" className="text-lg font-medium" onClick={() => setIsMenuOpen(false)}>Dashboard</Link>}
        </div>
      )}
    </nav>
  );
}
