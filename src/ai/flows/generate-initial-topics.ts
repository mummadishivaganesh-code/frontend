'use server';

/**
 * @fileOverview This file defines a Genkit flow to generate initial health topics for new users.
 *
 * The flow uses a prompt to suggest common health topics to help users quickly get started with the chatbot.
 * It exports:
 *   - generateInitialTopics: The function to trigger the flow.
 *   - GenerateInitialTopicsOutput: The output type of the flow.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateInitialTopicsOutputSchema = z.object({
  topics: z
    .array(z.string())
    .describe('An array of suggested health topics for new users.'),
});
export type GenerateInitialTopicsOutput = z.infer<
  typeof GenerateInitialTopicsOutputSchema
>;

export async function generateInitialTopics(): Promise<
  GenerateInitialTopicsOutput
> {
  return generateInitialTopicsFlow();
}

const initialTopicsPrompt = ai.definePrompt({
  name: 'initialTopicsPrompt',
  output: {schema: GenerateInitialTopicsOutputSchema},
  prompt: `Suggest a few common health topics that a new user might be interested in when first visiting a health chatbot.

Return the topics as a JSON array.`,
});

const generateInitialTopicsFlow = ai.defineFlow({
  name: 'generateInitialTopicsFlow',
  outputSchema: GenerateInitialTopicsOutputSchema,
},
async () => {
  const {output} = await initialTopicsPrompt({});
  return output!;
});
