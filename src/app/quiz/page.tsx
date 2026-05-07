"use client";

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Progress } from '@/components/ui/progress';
import { BrainCircuit, Loader2, Sparkles, CheckCircle } from 'lucide-react';
import { detectDosha, DoshaQuizInput } from '@/ai/flows/ai-dosha-detection-quiz-flow';
import { useAppContext } from '@/app/lib/store';
import { useToast } from '@/hooks/use-toast';

const QUESTIONS = [
  { id: 'sleepHabits', label: 'Sleep Habits', placeholder: 'Describe your typical sleep patterns... (e.g., deep sleeper, light sleeper, struggle to wake up)', hint: 'Vata often has light/interrupted sleep; Pitta sleeps well but short; Kapha sleeps heavy and long.' },
  { id: 'digestion', label: 'Digestion', placeholder: 'How is your digestion? Any frequent gas or acidity?', hint: 'Vata is irregular; Pitta is strong/fiery; Kapha is slow but steady.' },
  { id: 'bodyType', label: 'Body Type', placeholder: 'Describe your physical frame and weight stability...', hint: 'Vata is thin/bony; Pitta is medium/athletic; Kapha is broad/strong.' },
  { id: 'energyLevel', label: 'Energy Level', placeholder: 'How are your energy levels throughout the day?', hint: 'Vata fluctuates; Pitta is intense; Kapha is low-start but high stamina.' },
  { id: 'foodPreference', label: 'Food Preference', placeholder: 'What tastes do you crave? Sweet, spicy, cold, warm?', hint: 'Vata likes warm/sweet; Pitta likes cold/bitter; Kapha likes warm/spicy.' },
  { id: 'skinHairType', label: 'Skin & Hair', placeholder: 'Dry, oily, sensitive?', hint: 'Vata is dry; Pitta is sensitive/oily; Kapha is thick/moist.' },
  { id: 'stressLevel', label: 'Stress Reaction', placeholder: 'How do you react to high stress?', hint: 'Vata feels anxious; Pitta gets irritable; Kapha becomes withdrawn.' },
];

export default function QuizPage() {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Partial<DoshaQuizInput>>({});
  const [isLoading, setIsLoading] = useState(false);
  const { setQuizResult, setUser } = useAppContext();
  const { toast } = useToast();
  const router = useRouter();

  const handleNext = () => {
    if (step < QUESTIONS.length - 1) {
      setStep(step + 1);
    } else {
      handleSubmit();
    }
  };

  const handleSubmit = async () => {
    setIsLoading(true);
    try {
      const result = await detectDosha(answers as DoshaQuizInput);
      setQuizResult(result);
      // Simulate user login/save
      setUser({ name: "Wellness Explorer", email: "explorer@example.com", dosha: result });
      router.push('/dashboard');
    } catch (error) {
      toast({
        title: "Error",
        description: "Something went wrong while analyzing your results. Please try again.",
        variant: "destructive"
      });
    } finally {
      setIsLoading(false);
    }
  };

  const currentQuestion = QUESTIONS[step];
  const progress = ((step + 1) / QUESTIONS.length) * 100;

  if (isLoading) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center p-6 text-center">
        <div className="relative mb-8">
          <Loader2 className="w-16 h-16 text-primary animate-spin" />
          <BrainCircuit className="w-8 h-8 text-secondary absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />
        </div>
        <h2 className="text-3xl font-headline font-bold mb-4">AI Analyzing Your Profile...</h2>
        <p className="text-muted-foreground max-w-md">Our Ayurvedic AI is processing your lifestyle factors to determine your unique constitutional balance.</p>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-12 max-w-3xl">
      <div className="mb-12 text-center">
        <h1 className="text-4xl font-headline font-bold mb-4">Dosha Detection Quiz</h1>
        <p className="text-muted-foreground">Unlock personalized Ayurvedic insights by answering a few questions about your lifestyle.</p>
      </div>

      <Card className="glassmorphism border-none shadow-2xl overflow-hidden">
        <div className="bg-primary/5 p-1">
          <Progress value={progress} className="h-2 rounded-none" />
        </div>
        
        <CardHeader className="pt-10 pb-6">
          <div className="flex justify-between items-center mb-4">
            <span className="text-sm font-bold text-primary uppercase tracking-wider">Question {step + 1} of {QUESTIONS.length}</span>
            <Sparkles className="text-secondary w-5 h-5" />
          </div>
          <CardTitle className="text-2xl font-headline">{currentQuestion.label}</CardTitle>
          <CardDescription className="text-base mt-2">{currentQuestion.hint}</CardDescription>
        </CardHeader>
        
        <CardContent className="space-y-6 pb-10">
          <div className="space-y-2">
            <Label htmlFor={currentQuestion.id} className="sr-only">{currentQuestion.label}</Label>
            <Textarea
              id={currentQuestion.id}
              placeholder={currentQuestion.placeholder}
              className="min-h-[150px] text-lg p-4 bg-white/50 border-primary/20 focus:border-primary"
              value={(answers as any)[currentQuestion.id] || ''}
              onChange={(e) => setAnswers({ ...answers, [currentQuestion.id]: e.target.value })}
            />
          </div>

          <div className="flex justify-between gap-4 pt-6">
            <Button 
              variant="outline" 
              onClick={() => setStep(Math.max(0, step - 1))}
              disabled={step === 0}
              className="px-8 rounded-full"
            >
              Back
            </Button>
            <Button 
              onClick={handleNext}
              className="px-8 rounded-full flex-grow sm:flex-grow-0"
              disabled={!(answers as any)[currentQuestion.id]}
            >
              {step === QUESTIONS.length - 1 ? 'Analyze My Profile' : 'Next Question'}
            </Button>
          </div>
        </CardContent>
      </Card>

      <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6 opacity-60">
        {[
          { icon: <CheckCircle className="w-5 h-5" />, text: "100% Privacy Focused" },
          { icon: <CheckCircle className="w-5 h-5" />, text: "AI Expert-System" },
          { icon: <CheckCircle className="w-5 h-5" />, text: "Instant Results" }
        ].map((item, idx) => (
          <div key={idx} className="flex items-center justify-center gap-2 text-sm font-medium">
            {item.icon} {item.text}
          </div>
        ))}
      </div>
    </div>
  );
}
