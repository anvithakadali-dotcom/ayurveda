'use server';
/**
 * @fileOverview An AI agent that provides personalized Ayurvedic product recommendations.
 *
 * - aiProductRecommendation - A function that handles the product recommendation process.
 * - AiProductRecommendationInput - The input type for the aiProductRecommendation function.
 * - AiProductRecommendationOutput - The return type for the aiProductRecommendation function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

// Input Schema
const AiProductRecommendationInputSchema = z.object({
  doshaType: z.string().describe('The user\'s primary Ayurvedic body type (Dosha), e.g., "Vata", "Pitta", "Kapha", or "Mixed Dosha."'),
  symptoms: z.array(z.string()).describe('A list of symptoms or health concerns the user is experiencing, e.g., "stress", "poor sleep", "acidity", "joint pain."'),
  wellnessGoals: z.array(z.string()).describe('A list of wellness goals the user aims to achieve, e.g., "improve immunity", "better digestion", "reduce stress."'),
  age: z.number().optional().describe('The user\'s age, if available, which can influence recommendations.'),
});
export type AiProductRecommendationInput = z.infer<typeof AiProductRecommendationInputSchema>;

// Output Schema
const RecommendedProductSchema = z.object({
  productName: z.string().describe('The name of the recommended Ayurvedic product.'),
  benefits: z.string().describe('A brief description of the product\'s main benefits.'),
  suitabilityExplanation: z.string().describe('An explanation of why this product is suitable for the user based on their Dosha, symptoms, and wellness goals.'),
  keyIngredients: z.array(z.string()).describe('A list of the main active ingredients in the product.'),
  suggestedUsage: z.string().describe('General guidance on how and when to use the product.'),
  doshaSuitability: z.array(z.string()).describe('A list of Dosha types for which this product is generally suitable (e.g., ["Vata", "Pitta"]).'),
});

const AiProductRecommendationOutputSchema = z.object({
  recommendations: z.array(RecommendedProductSchema).describe('A list of personalized Ayurvedic product recommendations.'),
});
export type AiProductRecommendationOutput = z.infer<typeof AiProductRecommendationOutputSchema>;

export async function aiProductRecommendation(input: AiProductRecommendationInput): Promise<AiProductRecommendationOutput> {
  return aiProductRecommendationFlow(input);
}

const prompt = ai.definePrompt({
  name: 'aiProductRecommendationPrompt',
  input: { schema: AiProductRecommendationInputSchema },
  output: { schema: AiProductRecommendationOutputSchema },
  prompt: `You are an expert Ayurvedic practitioner and product recommender. Your task is to provide personalized Ayurvedic product recommendations based on the user's profile.

Consider the user's Dosha type, current symptoms, and wellness goals to suggest suitable Ayurvedic products. For each recommendation, provide a detailed explanation of its suitability, list key ingredients, and suggest general usage.

The products should be commonly available Ayurvedic remedies. Focus on natural and traditional Ayurvedic solutions.

User Profile:
Dosha Type: {{{doshaType}}}
Symptoms: {{#each symptoms}}- {{{this}}}
{{/each}}
Wellness Goals: {{#each wellnessGoals}}- {{{this}}}
{{/each}}
{{#if age}}Age: {{{age}}}
{{/if}}

Please provide 3-5 product recommendations. Ensure the recommendations are distinct and address different aspects of the user's profile where appropriate.`,
});

const aiProductRecommendationFlow = ai.defineFlow(
  {
    name: 'aiProductRecommendationFlow',
    inputSchema: AiProductRecommendationInputSchema,
    outputSchema: AiProductRecommendationOutputSchema,
  },
  async (input) => {
    const { output } = await prompt(input);
    return output!;
  }
);
