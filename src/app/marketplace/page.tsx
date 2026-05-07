"use client";

import { useState } from 'react';
import { PRODUCTS, Product } from '@/app/lib/products';
import { Card, CardContent, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Search, Filter, ShoppingCart, Star, ShieldCheck } from 'lucide-react';
import Image from 'next/image';
import { useAppContext } from '@/app/lib/store';
import { useToast } from '@/hooks/use-toast';

export default function MarketplacePage() {
  const { addToCart } = useAppContext();
  const { toast } = useToast();
  const [search, setSearch] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');
  const [activeDosha, setActiveDosha] = useState('All');

  const categories = ['All', ...Array.from(new Set(PRODUCTS.map(p => p.category)))];
  const doshas = ['All', 'Vata', 'Pitta', 'Kapha'];

  const filteredProducts = PRODUCTS.filter(p => {
    const matchesSearch = p.name.toLowerCase().includes(search.toLowerCase());
    const matchesCategory = activeCategory === 'All' || p.category === activeCategory;
    const matchesDosha = activeDosha === 'All' || p.doshaSuitability.includes(activeDosha);
    return matchesSearch && matchesCategory && matchesDosha;
  });

  const handleAddToCart = (product: Product) => {
    addToCart(product);
    toast({
      title: "Added to Cart",
      description: `${product.name} has been added to your shopping cart.`,
    });
  };

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-12 gap-6">
        <div>
          <h1 className="text-4xl font-headline font-bold mb-2">Ayurvedic Marketplace</h1>
          <p className="text-muted-foreground">Premium, authentic products curated for your wellness.</p>
        </div>
        
        <div className="relative w-full md:w-96">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground w-4 h-4" />
          <Input 
            placeholder="Search products..." 
            className="pl-10 rounded-full bg-white shadow-sm"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Sidebar Filters */}
        <aside className="space-y-8">
          <div className="bg-white p-6 rounded-3xl border shadow-sm">
            <h3 className="font-headline font-bold mb-6 flex items-center gap-2">
              <Filter className="w-4 h-4 text-primary" /> Filters
            </h3>
            
            <div className="space-y-6">
              <div>
                <Label className="text-xs font-bold uppercase tracking-wider text-muted-foreground mb-3 block">Category</Label>
                <div className="flex flex-wrap gap-2">
                  {categories.map(cat => (
                    <Badge 
                      key={cat} 
                      variant={activeCategory === cat ? 'default' : 'outline'}
                      className="cursor-pointer px-3 py-1 rounded-full text-xs"
                      onClick={() => setActiveCategory(cat)}
                    >
                      {cat}
                    </Badge>
                  ))}
                </div>
              </div>

              <div>
                <Label className="text-xs font-bold uppercase tracking-wider text-muted-foreground mb-3 block">Dosha Suitability</Label>
                <div className="flex flex-wrap gap-2">
                  {doshas.map(d => (
                    <Badge 
                      key={d} 
                      variant={activeDosha === d ? 'secondary' : 'outline'}
                      className="cursor-pointer px-3 py-1 rounded-full text-xs"
                      onClick={() => setActiveDosha(d)}
                    >
                      {d}
                    </Badge>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </aside>

        {/* Product Grid */}
        <div className="lg:col-span-3">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProducts.map((product) => (
              <Card key={product.id} className="flex flex-col h-full group overflow-hidden border-none shadow-sm hover:shadow-xl transition-all duration-300">
                <div className="relative h-64 overflow-hidden">
                  <Image 
                    src={product.image} 
                    alt={product.name} 
                    fill 
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  {product.isVerified && (
                    <Badge className="absolute top-4 right-4 bg-white/90 text-primary hover:bg-white border-none shadow-sm flex items-center gap-1">
                      <ShieldCheck className="w-3 h-3" /> Verified Seller
                    </Badge>
                  )}
                  <div className="absolute bottom-4 left-4 flex gap-1">
                    {product.doshaSuitability.map(dosha => (
                      <Badge key={dosha} variant="secondary" className="text-[10px] opacity-90">{dosha}</Badge>
                    ))}
                  </div>
                </div>
                
                <CardContent className="p-6 flex-grow">
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="font-headline font-bold text-lg leading-tight group-hover:text-primary transition-colors">{product.name}</h3>
                    <div className="flex items-center text-secondary">
                      <Star className="w-3 h-3 fill-current" />
                      <span className="text-xs font-bold ml-1 text-foreground">{product.rating}</span>
                    </div>
                  </div>
                  <p className="text-sm text-muted-foreground line-clamp-3 mb-4">{product.description}</p>
                </CardContent>

                <CardFooter className="p-6 pt-0 flex justify-between items-center bg-background/30">
                  <span className="text-xl font-bold">₹{product.price.toLocaleString('en-IN')}</span>
                  <Button size="sm" className="rounded-full gap-2" onClick={() => handleAddToCart(product)}>
                    <ShoppingCart className="w-4 h-4" /> Add to Cart
                  </Button>
                </CardFooter>
              </Card>
            ))}
          </div>

          {filteredProducts.length === 0 && (
            <div className="text-center py-20 bg-white rounded-3xl border border-dashed border-primary/20">
              <Search className="w-12 h-12 text-muted-foreground mx-auto mb-4 opacity-20" />
              <p className="text-xl font-medium text-muted-foreground">No products found matching your criteria.</p>
              <Button variant="link" onClick={() => { setSearch(''); setActiveCategory('All'); setActiveDosha('All'); }}>Clear all filters</Button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function Label({ children, className }: { children: React.ReactNode, className?: string }) {
  return <label className={className}>{children}</label>;
}
