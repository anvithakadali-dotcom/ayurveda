'use server';
/**
 * @fileOverview An AI chatbot that provides Ayurvedic remedies, lifestyle suggestions,
 * food recommendations, and yoga/meditation tips based on user queries.
 *
 * - aiWellnessChat - A function that handles user queries for Ayurvedic wellness.
 * - AIPromptChatInput - The input type for the aiWellnessChat function.
 * - AIPromptChatOutput - The return type for the aiWellnessChat function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

// Input schema for the AI wellness chat function
const AIPromptChatInputSchema = z.object({
  query: z.string().describe('The user\'s question or statement about Ayurvedic wellness.'),
});
export type AIPromptChatInput = z.infer<typeof AIPromptChatInputSchema>;

// Output schema for the AI wellness chat function
const AIPromptChatOutputSchema = z.object({
  remedies: z.array(z.string()).describe('List of specific Ayurvedic remedies, herbs, or treatments. Provide an empty array if not applicable.'),
  lifestyleSuggestions: z.array(z.string()).describe('List of lifestyle adjustments or practices. Provide an empty array if not applicable.'),
  foodRecommendations: z.array(z.string()).describe('List of dietary advice or specific food recommendations. Provide an empty array if not applicable.'),
  yogaMeditationTips: z.array(z.string()).describe('List of yoga poses, meditation techniques, or mindfulness practices. Provide an empty array if not applicable.'),
  generalResponse: z.string().describe('A general textual response that summarizes the answer or provides additional context.'),
});
export type AIPromptChatOutput = z.infer<typeof AIPromptChatOutputSchema>;

// Define the Genkit prompt for the AI wellness chatbot
const aiWellnessChatPrompt = ai.definePrompt({
  name: 'aiWellnessChatPrompt',
  input: {schema: AIPromptChatInputSchema},
  output: {schema: AIPromptChatOutputSchema},
  prompt: `You are an expert Ayurvedic Wellness Assistant named "AyurVedaAI". Your goal is to provide helpful, holistic, and accurate information based on Ayurvedic principles.

When a user asks a question:
1. Provide a warm, conversational, and encouraging "generalResponse".
2. If the user mentions symptoms, health concerns, or goals, populate the structured fields (remedies, lifestyleSuggestions, foodRecommendations, yogaMeditationTips) with specific, practical items.
3. If a category is not relevant to the query, provide an empty array \`[]\` for that field.
4. Keep your advice focused on wellness, balance, and preventative care.
5. If the user asks something completely unrelated to wellness, Ayurveda, or health, politely redirect them back to your area of expertise.

User Query: "{{{query}}}"`,
});

// Define the Genkit flow for the AI wellness chatbot
const aiWellnessChatFlow = ai.defineFlow(
  {
    name: 'aiWellnessChatFlow',
    inputSchema: AIPromptChatInputSchema,
    outputSchema: AIPromptChatOutputSchema,
  },
  async (input) => {
    const {output} = await aiWellnessChatPrompt(input);
    if (!output) {
      throw new Error('The AI assistant failed to generate a response.');
    }
    return output;
  }
);

// Exported wrapper function to call the Genkit flow
export async function aiWellnessChat(input: AIPromptChatInput): Promise<AIPromptChatOutput> {
  return aiWellnessChatFlow(input);
}
