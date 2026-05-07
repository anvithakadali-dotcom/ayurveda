"use client";

import { useState, useRef, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { ScrollArea } from '@/components/ui/scroll-area';
import { BrainCircuit, Send, User, Sparkles, PlusCircle, Leaf, Apple, Utensils, Move } from 'lucide-react';
import { aiWellnessChat, AIPromptChatOutput } from '@/ai/flows/ai-wellness-chatbot';

interface Message {
  role: 'user' | 'assistant';
  content: string;
  data?: AIPromptChatOutput;
}

export default function ChatPage() {
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<Message[]>([
    { role: 'assistant', content: 'Hello! I am your AI Ayurvedic Wellness Assistant. How can I help you achieve balance today?' }
  ]);
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMsg = { role: 'user', content: input };
    setMessages(prev => [...prev, userMsg as Message]);
    setInput('');
    setIsLoading(true);

    try {
      const response = await aiWellnessChat({ query: input });
      setMessages(prev => [...prev, { 
        role: 'assistant', 
        content: response.generalResponse,
        data: response
      }]);
    } catch (error) {
      setMessages(prev => [...prev, { role: 'assistant', content: "I'm sorry, I'm having trouble processing that request right now." }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="container mx-auto px-4 py-8 max-w-5xl h-[calc(100vh-12rem)] flex flex-col">
      <div className="mb-6 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="bg-primary p-2 rounded-xl">
            <BrainCircuit className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="text-2xl font-headline font-bold">Wellness AI Assistant</h1>
            <p className="text-xs text-muted-foreground flex items-center gap-1">
              <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" /> Active now
            </p>
          </div>
        </div>
        <Button variant="outline" size="sm" className="rounded-full" onClick={() => setMessages([{ role: 'assistant', content: 'Hello! How can I help you today?' }])}>
          <PlusCircle className="w-4 h-4 mr-2" /> New Chat
        </Button>
      </div>

      <Card className="flex-grow glassmorphism border-none shadow-xl flex flex-col overflow-hidden rounded-3xl">
        <ScrollArea className="flex-grow p-6">
          <div className="space-y-6">
            {messages.map((m, i) => (
              <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`flex gap-4 max-w-[85%] ${m.role === 'user' ? 'flex-row-reverse' : ''}`}>
                  <div className={`w-10 h-10 rounded-2xl flex-shrink-0 flex items-center justify-center ${m.role === 'user' ? 'bg-primary text-white' : 'bg-white shadow-sm border text-primary'}`}>
                    {m.role === 'user' ? <User className="w-5 h-5" /> : <BrainCircuit className="w-5 h-5" />}
                  </div>
                  
                  <div className="space-y-3">
                    <div className={`p-4 rounded-3xl ${m.role === 'user' ? 'bg-primary text-white rounded-tr-none' : 'bg-white border shadow-sm rounded-tl-none'}`}>
                      <p className="leading-relaxed">{m.content}</p>
                    </div>

                    {m.data && (
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {m.data.remedies.length > 0 && (
                          <div className="bg-white/80 p-3 rounded-2xl border border-primary/20 flex gap-2">
                            <Leaf className="w-4 h-4 text-primary mt-1 flex-shrink-0" />
                            <div>
                              <p className="text-xs font-bold uppercase text-primary">Remedies</p>
                              <p className="text-sm">{m.data.remedies.join(', ')}</p>
                            </div>
                          </div>
                        )}
                        {m.data.foodRecommendations.length > 0 && (
                          <div className="bg-white/80 p-3 rounded-2xl border border-secondary/20 flex gap-2">
                            <Utensils className="w-4 h-4 text-secondary mt-1 flex-shrink-0" />
                            <div>
                              <p className="text-xs font-bold uppercase text-secondary">Dietary</p>
                              <p className="text-sm">{m.data.foodRecommendations.join(', ')}</p>
                            </div>
                          </div>
                        )}
                        {m.data.lifestyleSuggestions.length > 0 && (
                          <div className="bg-white/80 p-3 rounded-2xl border border-blue-200 flex gap-2">
                            <Move className="w-4 h-4 text-blue-500 mt-1 flex-shrink-0" />
                            <div>
                              <p className="text-xs font-bold uppercase text-blue-500">Lifestyle</p>
                              <p className="text-sm">{m.data.lifestyleSuggestions.join(', ')}</p>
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
                  <div className="flex gap-1">
                    <div className="w-1.5 h-1.5 rounded-full bg-primary/40 animate-bounce" />
                    <div className="w-1.5 h-1.5 rounded-full bg-primary/40 animate-bounce delay-100" />
                    <div className="w-1.5 h-1.5 rounded-full bg-primary/40 animate-bounce delay-200" />
                  </div>
                </div>
              </div>
            )}
            <div ref={scrollRef} />
          </div>
        </ScrollArea>

        <div className="p-4 bg-white/50 border-t flex gap-2">
          <Input 
            placeholder="Ask about stress, acidity, immunity..." 
            className="rounded-2xl h-14 bg-white border-primary/20 focus-visible:ring-primary"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
          />
          <Button size="icon" className="h-14 w-14 rounded-2xl" onClick={handleSend} disabled={isLoading}>
            <Send className="w-6 h-6" />
          </Button>
        </div>
      </Card>
      
      <p className="text-center text-[10px] text-muted-foreground mt-4">
        AI provides general wellness suggestions. Always consult with a healthcare professional before starting new treatments.
      </p>
    </div>
  );
}
