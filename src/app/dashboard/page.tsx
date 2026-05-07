"use client";

import { useAppContext } from '@/app/lib/store';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  Leaf, 
  Flame, 
  Wind, 
  Droplets, 
  Sparkles, 
  Heart, 
  ShoppingCart, 
  ArrowRight,
  TrendingUp,
  Activity
} from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

export default function DashboardPage() {
  const { quizResult, user } = useAppContext();

  if (!quizResult) {
    return (
      <div className="container mx-auto px-4 py-24 text-center">
        <Sparkles className="w-16 h-16 text-primary mx-auto mb-6 opacity-20" />
        <h1 className="text-4xl font-headline font-bold mb-4">No Profile Found</h1>
        <p className="text-muted-foreground mb-8">Take our Dosha quiz to unlock your personalized dashboard.</p>
        <Link href="/quiz">
          <Button size="lg" className="rounded-full">Take Quiz Now</Button>
        </Link>
      </div>
    );
  }

  const { dominantDosha, explanation } = quizResult;

  const doshaIcon = (type: string) => {
    switch (type) {
      case 'Vata': return <Wind className="w-8 h-8 text-blue-400" />;
      case 'Pitta': return <Flame className="w-8 h-8 text-orange-500" />;
      case 'Kapha': return <Droplets className="w-8 h-8 text-green-500" />;
      default: return <Wind className="w-8 h-8 text-primary" />;
    }
  };

  return (
    <div className="container mx-auto px-4 py-12 space-y-12">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <div>
          <h1 className="text-4xl font-headline font-bold mb-2">Welcome back, {user?.name || 'Wellness Seeker'}</h1>
          <p className="text-muted-foreground flex items-center gap-2">
            Your dominant constitution: <Badge variant="secondary" className="px-3 py-1 text-sm">{dominantDosha}</Badge>
          </p>
        </div>
        <div className="bg-white p-4 rounded-3xl border shadow-sm flex items-center gap-4">
          <div className="text-right">
            <p className="text-xs font-bold text-muted-foreground uppercase tracking-widest">Wellness Score</p>
            <p className="text-2xl font-bold text-primary">84/100</p>
          </div>
          <TrendingUp className="w-8 h-8 text-primary" />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Profile Card */}
        <Card className="lg:col-span-1 border-none shadow-xl glassmorphism overflow-hidden rounded-3xl">
          <CardHeader className="bg-primary text-white p-8">
            <div className="flex justify-between items-start">
              <div>
                <CardTitle className="text-3xl font-headline mb-1">Your Dosha</CardTitle>
                <CardDescription className="text-white/80">Personalized Insights</CardDescription>
              </div>
              <div className="bg-white/20 p-4 rounded-2xl">
                {doshaIcon(dominantDosha === 'Mixed' ? 'Vata' : dominantDosha)}
              </div>
            </div>
          </CardHeader>
          <CardContent className="p-8 space-y-6">
            <div className="space-y-4">
              <h4 className="font-bold text-sm uppercase tracking-widest text-primary flex items-center gap-2">
                <Activity className="w-4 h-4" /> Characteristics
              </h4>
              <p className="text-sm leading-relaxed text-muted-foreground italic">
                {dominantDosha === 'Vata' ? explanation.vata.characteristics :
                 dominantDosha === 'Pitta' ? explanation.pitta.characteristics :
                 explanation.kapha.characteristics}
              </p>
            </div>
            
            <div className="space-y-4 pt-4 border-t">
              <h4 className="font-bold text-sm uppercase tracking-widest text-secondary flex items-center gap-2">
                <Heart className="w-4 h-4" /> Wellness Focus
              </h4>
              <p className="text-sm leading-relaxed text-muted-foreground">
                {dominantDosha === 'Vata' ? explanation.vata.wellnessImplications :
                 dominantDosha === 'Pitta' ? explanation.pitta.wellnessImplications :
                 explanation.kapha.wellnessImplications}
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Action Center */}
        <div className="lg:col-span-2 space-y-8">
          <Tabs defaultValue="diet" className="w-full">
            <TabsList className="w-full justify-start h-14 bg-white/50 p-1 rounded-2xl mb-6">
              <TabsTrigger value="diet" className="flex-1 rounded-xl h-full">Diet Plan</TabsTrigger>
              <TabsTrigger value="lifestyle" className="flex-1 rounded-xl h-full">Lifestyle Tips</TabsTrigger>
              <TabsTrigger value="progress" className="flex-1 rounded-xl h-full">Progress</TabsTrigger>
            </TabsList>
            
            <TabsContent value="diet" className="space-y-6">
              <Card className="rounded-3xl border-none shadow-sm">
                <CardContent className="p-8">
                  <h3 className="text-2xl font-headline font-bold mb-4">Ayurvedic Diet Guide</h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div className="p-6 rounded-2xl bg-primary/5 border border-primary/10">
                      <p className="font-bold text-primary mb-2">Foods to Favor</p>
                      <ul className="text-sm space-y-2 text-muted-foreground">
                        <li>• Warm, cooked meals</li>
                        <li>• Ghee and healthy oils</li>
                        <li>• Sweet, juicy fruits</li>
                        <li>• Mild spices (Ginger, Cardamom)</li>
                      </ul>
                    </div>
                    <div className="p-6 rounded-2xl bg-secondary/5 border border-secondary/10">
                      <p className="font-bold text-secondary mb-2">Foods to Limit</p>
                      <ul className="text-sm space-y-2 text-muted-foreground">
                        <li>• Cold salads and raw drinks</li>
                        <li>• Heavily processed sugars</li>
                        <li>• Excessive caffeine</li>
                        <li>• Extreme bitter/astringent tastes</li>
                      </ul>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="lifestyle">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Card className="rounded-3xl border-none shadow-sm">
                  <CardContent className="p-6">
                    <h4 className="font-bold mb-2">Daily Routine</h4>
                    <p className="text-sm text-muted-foreground mb-4">Try waking up before sunrise (Brahma Muhurta) to align with natural rhythms.</p>
                    <Badge variant="outline">Health</Badge>
                  </CardContent>
                </Card>
                <Card className="rounded-3xl border-none shadow-sm">
                  <CardContent className="p-6">
                    <h4 className="font-bold mb-2">Mindfulness</h4>
                    <p className="text-sm text-muted-foreground mb-4">Practice Nadi Shodhana (Alternate Nostril Breathing) for 5-10 minutes today.</p>
                    <Badge variant="outline">Mental Balance</Badge>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            <TabsContent value="progress">
              <Card className="rounded-3xl border-none shadow-sm p-8 text-center">
                 <div className="max-w-xs mx-auto space-y-6">
                   <div className="flex justify-between text-sm">
                     <span>Hydration Goal</span>
                     <span className="font-bold">75%</span>
                   </div>
                   <Progress value={75} className="h-3" />
                   
                   <div className="flex justify-between text-sm">
                     <span>Sleep Quality</span>
                     <span className="font-bold">60%</span>
                   </div>
                   <Progress value={60} className="h-3 bg-secondary/20 fill-secondary" />
                 </div>
              </Card>
            </TabsContent>
          </Tabs>

          <section>
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-2xl font-headline font-bold">Recommended for You</h3>
              <Link href="/marketplace" className="text-primary text-sm font-bold flex items-center gap-1">
                View all <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {[1, 2].map((i) => (
                <div key={i} className="flex gap-4 bg-white p-4 rounded-3xl border shadow-sm group hover:border-primary transition-all">
                  <div className="relative w-24 h-24 rounded-2xl overflow-hidden flex-shrink-0">
                    <Image src={`https://picsum.photos/seed/prod${i}/200/200`} alt="Product" fill className="object-cover" />
                  </div>
                  <div className="flex flex-col justify-between">
                    <div>
                      <h4 className="font-bold leading-tight group-hover:text-primary transition-colors">Daily Supplement {i}</h4>
                      <p className="text-xs text-muted-foreground line-clamp-2 mt-1">Perfectly balanced for your dominant {dominantDosha} nature.</p>
                    </div>
                    <Button variant="link" className="p-0 h-auto text-xs font-bold text-primary flex items-center gap-1">
                      Add to Plan <ShoppingCart className="w-3 h-3" />
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
