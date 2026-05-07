"use client";

import { useState, useRef, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { ScrollArea } from '@/components/ui/scroll-area';
import { BrainCircuit, Send, User, Sparkles, PlusCircle, Leaf, Apple, Utensils, Move, Info } from 'lucide-react';
import { aiWellnessChat, AIPromptChatOutput } from '@/ai/flows/ai-wellness-chatbot';

interface Message {
  role: 'user' | 'assistant';
  content: string;
  data?: AIPromptChatOutput;
}

const SUGGESTED_PROMPTS = [
  "How can I improve my digestion?",
  "Ayurvedic tips for better sleep?",
  "What foods are good for Vata dosha?",
  "Simple yoga for stress relief",
];

export default function ChatPage() {
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<Message[]>([
    { role: 'assistant', content: 'Namaste! I am your AI Ayurvedic Wellness Assistant. How can I help you achieve balance today?' }
  ]);
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages]);

  const handleSend = async (text: string = input) => {
    const query = text.trim();
    if (!query || isLoading) return;

    const userMsg: Message = { role: 'user', content: query };
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsLoading(true);

    try {
      const response = await aiWellnessChat({ query });
      setMessages(prev => [...prev, { 
        role: 'assistant', 
        content: response.generalResponse,
        data: response
      }]);
    } catch (error) {
      setMessages(prev => [...prev, { role: 'assistant', content: "I'm sorry, I'm having trouble processing your wellness query right now. Please try again in a moment." }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="container mx-auto px-4 py-8 max-w-5xl h-[calc(100vh-10rem)] flex flex-col">
      <div className="mb-6 flex items-center justify-between shrink-0">
        <div className="flex items-center gap-3">
          <div className="bg-primary p-2.5 rounded-2xl shadow-sm">
            <BrainCircuit className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="text-2xl font-headline font-bold leading-none mb-1">Wellness AI Assistant</h1>
            <p className="text-[10px] text-muted-foreground flex items-center gap-1.5 uppercase tracking-widest font-bold">
              <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" /> AI Practitioner Online
            </p>
          </div>
        </div>
        <Button variant="outline" size="sm" className="rounded-full h-9 border-primary/20 hover:bg-primary/5" onClick={() => setMessages([{ role: 'assistant', content: 'Namaste! How can I help you achieve balance today?' }])}>
          <PlusCircle className="w-4 h-4 mr-2" /> New Session
        </Button>
      </div>

      <Card className="flex-grow glassmorphism border-none shadow-2xl flex flex-col overflow-hidden rounded-[2rem]">
        <ScrollArea className="flex-grow">
          <div className="p-6 space-y-8">
            {messages.length === 1 && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-4">
                {SUGGESTED_PROMPTS.map((prompt, idx) => (
                  <Button 
                    key={idx} 
                    variant="ghost" 
                    className="justify-start text-left h-auto p-4 rounded-2xl border border-primary/10 hover:border-primary/30 bg-white/50 text-xs font-medium"
                    onClick={() => handleSend(prompt)}
                  >
                    <Sparkles className="w-3 h-3 mr-2 text-secondary shrink-0" />
                    {prompt}
                  </Button>
                ))}
              </div>
            )}

            {messages.map((m, i) => (
              <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`flex gap-4 max-w-[90%] md:max-w-[80%] ${m.role === 'user' ? 'flex-row-reverse' : ''}`}>
                  <div className={`w-10 h-10 rounded-2xl flex-shrink-0 flex items-center justify-center shadow-sm ${m.role === 'user' ? 'bg-primary text-white' : 'bg-white border text-primary'}`}>
                    {m.role === 'user' ? <User className="w-5 h-5" /> : <BrainCircuit className="w-5 h-5" />}
                  </div>
                  
                  <div className="space-y-4">
                    <div className={`p-5 rounded-3xl text-sm leading-relaxed shadow-sm ${m.role === 'user' ? 'bg-primary text-primary-foreground rounded-tr-none' : 'bg-white border rounded-tl-none'}`}>
                      {m.content}
                    </div>

                    {m.data && (
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 animate-in fade-in slide-in-from-bottom-2 duration-500">
                        {m.data.remedies.length > 0 && (
                          <div className="bg-white/80 p-4 rounded-2xl border border-primary/20 flex gap-3 shadow-sm">
                            <Leaf className="w-5 h-5 text-primary shrink-0" />
                            <div>
                              <p className="text-[10px] font-black uppercase text-primary mb-1 tracking-tighter">Remedies</p>
                              <div className="flex flex-wrap gap-1.5">
                                {m.data.remedies.map((r, ri) => <span key={ri} className="text-xs text-foreground bg-primary/5 px-2 py-0.5 rounded-full">{r}</span>)}
                              </div>
                            </div>
                          </div>
                        )}
                        {m.data.foodRecommendations.length > 0 && (
                          <div className="bg-white/80 p-4 rounded-2xl border border-secondary/20 flex gap-3 shadow-sm">
                            <Utensils className="w-5 h-5 text-secondary shrink-0" />
                            <div>
                              <p className="text-[10px] font-black uppercase text-secondary mb-1 tracking-tighter">Dietary</p>
                              <div className="flex flex-wrap gap-1.5">
                                {m.data.foodRecommendations.map((f, fi) => <span key={fi} className="text-xs text-foreground bg-secondary/5 px-2 py-0.5 rounded-full">{f}</span>)}
                              </div>
                            </div>
                          </div>
                        )}
                        {m.data.lifestyleSuggestions.length > 0 && (
                          <div className="bg-white/80 p-4 rounded-2xl border border-blue-200 flex gap-3 shadow-sm">
                            <Move className="w-5 h-5 text-blue-500 shrink-0" />
                            <div>
                              <p className="text-[10px] font-black uppercase text-blue-500 mb-1 tracking-tighter">Lifestyle</p>
                              <div className="flex flex-wrap gap-1.5">
                                {m.data.lifestyleSuggestions.map((l, li) => <span key={li} className="text-xs text-foreground bg-blue-50 px-2 py-0.5 rounded-full">{l}</span>)}
                              </div>
                            </div>
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))}
            
            {isLoading && (
              <div className="flex justify-start">
                <div className="flex gap-4 items-center">
                  <div className="w-10 h-10 rounded-2xl bg-white border shadow-sm flex items-center justify-center text-primary">
                    <BrainCircuit className="w-5 h-5 animate-pulse" />
                  </div>
                  <div className="flex gap-1.5 px-2">
                    <div className="w-2 h-2 rounded-full bg-primary/40 animate-bounce" />
                    <div className="w-2 h-2 rounded-full bg-primary/40 animate-bounce delay-150" />
                    <div className="w-2 h-2 rounded-full bg-primary/40 animate-bounce delay-300" />
                  </div>
                </div>
              </div>
            )}
            <div ref={scrollRef} className="h-4" />
          </div>
        </ScrollArea>

        <div className="p-6 bg-white/60 border-t shrink-0 backdrop-blur-sm">
          <div className="flex gap-3 max-w-4xl mx-auto">
            <Input 
              placeholder="Ask about stress, digestion, sleep..." 
              className="rounded-2xl h-14 bg-white border-primary/20 focus-visible:ring-primary shadow-inner text-base"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSend()}
            />
            <Button size="icon" className="h-14 w-14 rounded-2xl shrink-0 shadow-lg group" onClick={() => handleSend()} disabled={isLoading}>
              <Send className="w-6 h-6 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </Button>
          </div>
          <div className="flex items-center justify-center gap-2 mt-4 text-[10px] text-muted-foreground font-medium uppercase tracking-widest">
            <Info className="w-3 h-3" /> Information for wellness purposes only • Consult a professional
          </div>
        </div>
      </Card>
    </div>
  );
}
