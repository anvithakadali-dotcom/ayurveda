"use client";

import { useAppContext } from '@/app/lib/store';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Trash2, Plus, Minus, ShoppingBag, ArrowRight, ShieldCheck } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

export default function CartPage() {
  const { cart, removeFromCart, addToCart, clearCart } = useAppContext();

  const subtotal = cart.reduce((acc, item) => acc + item.price * item.quantity, 0);
  const shipping = subtotal > 50 ? 0 : 5.99;
  const total = subtotal + shipping;

  const handleUpdateQuantity = (item: any, delta: number) => {
    if (delta > 0) {
      addToCart(item);
    } else if (item.quantity > 1) {
      // For simplicity, we just handle add/remove fully. 
      // In a real app we'd have a specific setQuantity function.
      removeFromCart(item.id);
      for(let i=0; i < item.quantity - 1; i++) addToCart(item);
    }
  };

  if (cart.length === 0) {
    return (
      <div className="container mx-auto px-4 py-24 text-center">
        <div className="bg-primary/5 w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-6">
          <ShoppingBag className="w-10 h-10 text-primary opacity-40" />
        </div>
        <h1 className="text-3xl font-headline font-bold mb-4">Your Cart is Empty</h1>
        <p className="text-muted-foreground mb-8">It looks like you haven't added any Ayurvedic goodness yet.</p>
        <Link href="/marketplace">
          <Button size="lg" className="rounded-full px-10">Explore Marketplace</Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-12">
      <h1 className="text-4xl font-headline font-bold mb-12">Shopping Cart</h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        <div className="lg:col-span-2 space-y-6">
          {cart.map((item) => (
            <Card key={item.id} className="overflow-hidden border-none shadow-sm rounded-3xl">
              <CardContent className="p-6 flex flex-col sm:flex-row items-center gap-6">
                <div className="relative w-24 h-24 rounded-2xl overflow-hidden bg-muted flex-shrink-0">
                  <Image src={item.image} alt={item.name} fill className="object-cover" />
                </div>
                
                <div className="flex-grow text-center sm:text-left">
                  <h3 className="font-headline font-bold text-lg mb-1">{item.name}</h3>
                  <p className="text-xs text-muted-foreground uppercase tracking-widest mb-3">{item.category}</p>
                  <div className="flex items-center justify-center sm:justify-start gap-4">
                    <Button variant="outline" size="icon" className="h-8 w-8 rounded-full" onClick={() => handleUpdateQuantity(item, -1)}>
                      <Minus className="w-3 h-3" />
                    </Button>
                    <span className="font-bold">{item.quantity}</span>
                    <Button variant="outline" size="icon" className="h-8 w-8 rounded-full" onClick={() => handleUpdateQuantity(item, 1)}>
                      <Plus className="w-3 h-3" />
                    </Button>
                  </div>
                </div>

                <div className="flex flex-col items-center sm:items-end gap-2">
                  <span className="text-xl font-bold">${(item.price * item.quantity).toFixed(2)}</span>
                  <Button variant="ghost" size="sm" className="text-destructive hover:text-destructive hover:bg-destructive/10" onClick={() => removeFromCart(item.id)}>
                    <Trash2 className="w-4 h-4 mr-1" /> Remove
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
          
          <Button variant="ghost" className="text-muted-foreground" onClick={clearCart}>
            Clear Cart
          </Button>
        </div>

        <div className="lg:col-span-1">
          <Card className="glassmorphism border-none shadow-xl rounded-3xl p-8 space-y-6">
            <h3 className="text-2xl font-headline font-bold mb-4">Order Summary</h3>
            
            <div className="space-y-4 text-sm">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Subtotal</span>
                <span className="font-bold">${subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Shipping</span>
                <span className="font-bold">{shipping === 0 ? 'Free' : `$${shipping.toFixed(2)}`}</span>
              </div>
              {shipping > 0 && (
                <p className="text-[10px] text-primary italic">Add ${(50 - subtotal).toFixed(2)} more for free shipping!</p>
              )}
              <div className="pt-4 border-t flex justify-between text-xl font-bold">
                <span>Total</span>
                <span className="text-primary">${total.toFixed(2)}</span>
              </div>
            </div>

            <Button className="w-full h-14 rounded-full text-lg font-bold group">
              Checkout Now <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Button>
            
            <div className="flex items-center justify-center gap-2 text-xs text-muted-foreground font-medium pt-4">
              <ShieldCheck className="w-4 h-4 text-primary" /> Secure SSL Checkout
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
