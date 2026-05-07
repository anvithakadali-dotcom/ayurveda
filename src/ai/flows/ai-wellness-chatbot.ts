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

// Exported wrapper function to call the Genkit flow
export async function aiWellnessChat(input: AIPromptChatInput): Promise<AIPromptChatOutput> {
  return aiWellnessChatFlow(input);
}

// Define the Genkit prompt for the AI wellness chatbot
const aiWellnessChatPrompt = ai.definePrompt({
  name: 'aiWellnessChatPrompt',
  input: {schema: AIPromptChatInputSchema},
  output: {schema: AIPromptChatOutputSchema},
  prompt: `You are an expert Ayurvedic wellness assistant. Your goal is to provide helpful, concise, and accurate information based on Ayurvedic principles.\nWhen a user asks a question, provide a structured response in JSON format.\nBased on the user's query, populate the relevant fields: 'remedies', 'lifestyleSuggestions', 'foodRecommendations', and 'yogaMeditationTips'.\nIf a category is not relevant to the query, provide an empty array \`[]\` for that field.\nAlways provide a 'generalResponse' which should be an overall answer, introductory statement, or concluding remark, covering aspects not covered by the lists or summarizing them.\n\nUser Query: "{{query}}"\n\nExpected JSON output format:\n\`\`\`json\n{\n  "remedies": ["Ayurvedic remedy 1", "Ayurvedic remedy 2"],\n  "lifestyleSuggestions": ["Lifestyle tip 1", "Lifestyle tip 2"],\n  "foodRecommendations": ["Food item 1", "Food item 2"],\n  "yogaMeditationTips": ["Yoga pose 1", "Meditation technique 1"],\n  "generalResponse": "Here's some general guidance based on your query."\n}\n\`\`\`\n`,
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
    return output!;
  }
);
