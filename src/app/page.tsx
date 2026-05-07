"use client";

import Link from 'next/link';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { BrainCircuit, Heart, Sparkles, ShieldCheck, ArrowRight, Star } from 'lucide-react';
import { PRODUCTS } from './lib/products';

export default function Home() {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative h-[90vh] flex items-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image 
            src="https://picsum.photos/seed/wellness1/1200/800" 
            alt="Wellness Background" 
            fill 
            className="object-cover opacity-20"
            priority
            data-ai-hint="meditation nature"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-background via-background/80 to-transparent" />
        </div>

        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-2xl">
            <Badge className="mb-4 bg-primary/10 text-primary border-primary/20 hover:bg-primary/20 px-4 py-1">
              Ancient Wisdom Meets Future Tech
            </Badge>
            <h1 className="text-6xl md:text-7xl font-headline font-bold leading-tight mb-6">
              Personalized Ayurveda <br/>
              <span className="text-primary">Powered by AI</span>
            </h1>
            <p className="text-xl text-muted-foreground mb-10 leading-relaxed max-w-lg">
              Discover your unique Dosha and get scientific, personalized Ayurvedic product recommendations tailored for your body and mind.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link href="/quiz">
                <Button size="lg" className="h-14 px-8 text-lg rounded-full">
                  Take Dosha Test <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
              </Link>
              <Link href="/marketplace">
                <Button variant="outline" size="lg" className="h-14 px-8 text-lg rounded-full">
                  Explore Products
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* How it Works */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-headline font-bold mb-4">How it Works</h2>
            <p className="text-muted-foreground max-w-xl mx-auto">Three simple steps to unlock your personalized path to wellness.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {[
              {
                icon: <BrainCircuit className="w-10 h-10 text-primary" />,
                title: "AI Analysis",
                description: "Our advanced AI analyzes your lifestyle, digestion, and body type through our interactive quiz."
              },
              {
                icon: <Sparkles className="w-10 h-10 text-secondary" />,
                title: "Dosha Detection",
                description: "Discover your dominant Dosha (Vata, Pitta, or Kapha) and understand your unique constitution."
              },
              {
                icon: <Heart className="w-10 h-10 text-primary" />,
                title: "Personalized Wellness",
                description: "Receive tailored product and lifestyle recommendations designed specifically for your profile."
              }
            ].map((step, idx) => (
              <div key={idx} className="flex flex-col items-center text-center p-8 rounded-3xl bg-background border hover:shadow-lg transition-all hover:-translate-y-1">
                <div className="mb-6 bg-white p-4 rounded-2xl shadow-sm">{step.icon}</div>
                <h3 className="text-xl font-headline font-bold mb-4">{step.title}</h3>
                <p className="text-muted-foreground">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-6">
          <div className="flex justify-between items-end mb-12">
            <div>
              <h2 className="text-4xl font-headline font-bold mb-4">Featured Products</h2>
              <p className="text-muted-foreground">The most trusted Ayurvedic remedies for our community.</p>
            </div>
            <Link href="/marketplace">
              <Button variant="link" className="text-primary font-bold">View Marketplace <ArrowRight className="ml-2 w-4 h-4" /></Button>
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {PRODUCTS.slice(0, 4).map((product) => (
              <Card key={product.id} className="group overflow-hidden glassmorphism hover:border-primary/40 transition-all">
                <div className="relative h-64 w-full">
                  <Image 
                    src={product.image} 
                    alt={product.name} 
                    fill 
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  {product.isVerified && (
                    <Badge className="absolute top-4 right-4 bg-white/90 text-primary hover:bg-white border-none shadow-sm flex items-center gap-1">
                      <ShieldCheck className="w-3 h-3" /> Verified
                    </Badge>
                  )}
                </div>
                <CardContent className="p-6">
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="font-headline font-bold text-lg group-hover:text-primary transition-colors">{product.name}</h3>
                    <div className="flex items-center text-secondary">
                      <Star className="w-4 h-4 fill-current" />
                      <span className="text-xs font-bold ml-1 text-foreground">{product.rating}</span>
                    </div>
                  </div>
                  <p className="text-sm text-muted-foreground line-clamp-2 mb-4">{product.description}</p>
                  <div className="flex justify-between items-center">
                    <span className="text-xl font-bold">₹{product.price.toLocaleString('en-IN')}</span>
                    <Link href={`/marketplace`}>
                      <Button size="sm" className="rounded-full">Details</Button>
                    </Link>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 bg-white overflow-hidden">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 items-center gap-16">
            <div>
              <h2 className="text-5xl font-headline font-bold mb-8">What our community says</h2>
              <div className="space-y-8">
                {[
                  {
                    quote: "AyurVedaAI helped me find the right supplements for my constant bloating. The Dosha quiz was surprisingly accurate!",
                    author: "Sarah J.",
                    role: "Yoga Instructor"
                  },
                  {
                    quote: "The personalized dashboard makes it so easy to track my wellness goals. I've never felt more balanced.",
                    author: "David M.",
                    role: "Software Engineer"
                  }
                ].map((t, idx) => (
                  <div key={idx} className="p-8 bg-background rounded-3xl border-l-4 border-primary shadow-sm">
                    <p className="text-lg italic mb-6 leading-relaxed">"{t.quote}"</p>
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center font-bold text-primary">
                        {t.author[0]}
                      </div>
                      <div>
                        <p className="font-bold">{t.author}</p>
                        <p className="text-sm text-muted-foreground">{t.role}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative h-[600px] w-full hidden lg:block">
              <Image 
                src="https://picsum.photos/seed/wellness2/800/1000" 
                alt="Happy Customer" 
                fill 
                className="object-cover rounded-3xl"
              />
              <div className="absolute -bottom-8 -left-8 bg-secondary p-12 rounded-3xl shadow-2xl max-w-xs">
                <h4 className="text-3xl font-headline font-bold text-secondary-foreground mb-2">98%</h4>
                <p className="text-secondary-foreground/80 font-medium">Customer satisfaction and improved wellness reported.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* AI Preview Section */}
      <section className="py-24 bg-primary text-white">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-4xl md:text-5xl font-headline font-bold mb-8">Ready to find your balance?</h2>
          <p className="text-xl opacity-90 mb-12 max-w-2xl mx-auto">Join thousands of others who are transforming their lives through personalized Ayurvedic wisdom.</p>
          <div className="flex flex-col sm:flex-row justify-center gap-6">
             <Link href="/quiz">
                <Button size="lg" variant="secondary" className="h-16 px-10 text-xl font-bold rounded-full">
                  Start Your Quiz
                </Button>
              </Link>
              <Link href="/chat">
                <Button size="lg" className="h-16 px-10 text-xl font-bold rounded-full bg-white text-primary hover:bg-white/90">
                  Chat with AI Assistant
                </Button>
              </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
