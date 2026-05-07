'use server';
/**
 * @fileOverview This file implements an AI-powered Dosha Detection Quiz.
 *
 * - detectDosha: An asynchronous function that takes user input about their lifestyle and body type
 *   and returns a prediction of their dominant Ayurvedic Dosha(s) along with a detailed explanation.
 * - DoshaQuizInput: The input type for the detectDosha function.
 * - DoshaQuizOutput: The return type for the detectDosha function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

/**
 * Schema for the input of the Dosha Detection Quiz.
 * Describes various aspects of a user's lifestyle and physical attributes.
 */
const DoshaQuizInputSchema = z.object({
  sleepHabits: z
    .string()
    .describe(
      'Describe your typical sleep patterns, how easily you fall asleep, wake up, and feel rested.'
    ),
  digestion: z
    .string()
    .describe(
      'Describe your digestion. Is it regular? Do you experience gas, bloating, constipation, or loose stools?'
    ),
  bodyType: z
    .string()
    .describe(
      'Describe your body frame (e.g., thin, medium, large), weight (e.g., struggles to gain/lose), and physical strength.'
    ),
  stressLevel: z
    .string()
    .describe('How do you typically react to stress? Are you easily anxious, irritable, or lethargic?')
    .default(''),
  energyLevel: z
    .string()
    .describe(
      'Describe your energy levels throughout the day. Are they consistent, fluctuating, or generally low?'
    ),
  foodPreference: z
    .string()
    .describe(
      'What kind of tastes and temperatures of food do you prefer? What kind of foods make you feel best/worst?'
    ),
  skinHairType: z
    .string()
    .describe('Describe your skin (e.g., dry, oily, sensitive) and hair (e.g., thin, thick, oily, dry) type.')
    .default(''),
});

export type DoshaQuizInput = z.infer<typeof DoshaQuizInputSchema>;

/**
 * Schema for the output of the Dosha Detection Quiz.
 * Contains the predicted Dosha(s) and a detailed explanation for each.
 */
const DoshaQuizOutputSchema = z.object({
  predictedDoshas: z
    .array(z.enum(['Vata', 'Pitta', 'Kapha']))
    .describe(
      'An array of predicted dominant Ayurvedic Doshas for the user. Can be one or multiple for mixed Doshas.'
    ),
  dominantDosha: z
    .enum(['Vata', 'Pitta', 'Kapha', 'Mixed'])
    .describe(
      'The single most dominant Dosha or "Mixed" if multiple are equally dominant or significant.'
    ),
  explanation: z.object({
    vata: z.object({
      characteristics: z
        .string()
        .describe('Detailed characteristics of the Vata Dosha as it relates to the user.'),
      wellnessImplications: z
        .string()
        .describe('Wellness advice and implications specifically for balancing Vata.'),
    }),
    pitta: z.object({
      characteristics: z
        .string()
        .describe('Detailed characteristics of the Pitta Dosha as it relates to the user.'),
      wellnessImplications: z
        .string()
        .describe('Wellness advice and implications specifically for balancing Pitta.'),
    }),
    kapha: z.object({
      characteristics: z
        .string()
        .describe('Detailed characteristics of the Kapha Dosha as it relates to the user.'),
      wellnessImplications: z
        .string()
        .describe('Wellness advice and implications specifically for balancing Kapha.'),
    }),
    generalAdvice: z
      .string()
      .describe(
        'Overall wellness recommendations based on the detected Dosha(s), covering diet, lifestyle, and remedies.'
      ),
  }),
});

export type DoshaQuizOutput = z.infer<typeof DoshaQuizOutputSchema>;

/**
 * Defines the Genkit prompt for the Dosha detection quiz.
 * This prompt instructs the AI to act as an Ayurvedic expert and analyze user input.
 */
const doshaDetectionPrompt = ai.definePrompt({
  name: 'doshaDetectionPrompt',
  input: {schema: DoshaQuizInputSchema},
  output: {schema: DoshaQuizOutputSchema},
  prompt: `You are an expert Ayurvedic practitioner specialized in identifying an individual's dominant Dosha(s) (Vata, Pitta, Kapha) and providing personalized wellness guidance.

Analyze the user's responses to the following questions about their lifestyle and physical attributes. Based on your expert knowledge of Ayurveda, determine their primary Dosha(s) and provide a comprehensive explanation in the specified JSON format.

User Responses:
- Sleep Habits: {{{sleepHabits}}}
- Digestion: {{{digestion}}}
- Body Type: {{{bodyType}}}
- Stress Level: {{{stressLevel}}}
- Energy Level: {{{energyLevel}}}
- Food Preference: {{{foodPreference}}}
- Skin/Hair Type: {{{skinHairType}}}

Consider if the user exhibits traits of a single Dosha or a combination (Mixed Dosha). For each predicted Dosha, describe its characteristics relevant to the user's answers and provide specific wellness implications and balancing advice. Conclude with general advice for their overall well-being based on the identified Dosha(s).`,
});

/**
 * Defines the Genkit flow for the Dosha detection quiz.
 * This flow orchestrates the AI's analysis of user input to predict Doshas.
 */
const doshaDetectionFlow = ai.defineFlow(
  {
    name: 'doshaDetectionFlow',
    inputSchema: DoshaQuizInputSchema,
    outputSchema: DoshaQuizOutputSchema,
  },
  async input => {
    const {output} = await doshaDetectionPrompt(input);
    if (!output) {
      throw new Error('AI failed to produce a Dosha detection output.');
    }
    return output;
  }
);

/**
 * Initiates the AI Dosha Detection Quiz.
 * Takes a user's quiz answers and returns their predicted Dosha(s) and detailed explanations.
 *
 * @param input - An object containing the user's answers to the Dosha quiz questions.
 * @returns A promise that resolves to an object containing the predicted Dosha(s) and their explanations.
 */
export async function detectDosha(input: DoshaQuizInput): Promise<DoshaQuizOutput> {
  return doshaDetectionFlow(input);
}
