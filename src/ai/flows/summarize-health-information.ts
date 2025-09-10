// SummarizeHealthInformation.ts
'use server';

/**
 * @fileOverview Summarizes complex health information into easy-to-understand language.
 *
 * - summarizeHealthInformation - A function that summarizes health information.
 * - SummarizeHealthInformationInput - The input type for the summarizeHealthInformation function.
 * - SummarizeHealthInformationOutput - The return type for the summarizeHealthInformation function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SummarizeHealthInformationInputSchema = z.object({
  medicalText: z
    .string()
    .describe('Complex medical text to be summarized into easy-to-understand language.'),
});
export type SummarizeHealthInformationInput = z.infer<
  typeof SummarizeHealthInformationInputSchema
>;

const SummarizeHealthInformationOutputSchema = z.object({
  summary: z
    .string()
    .describe(
      'A simplified summary of the provided medical text, suitable for a general audience.'
    ),
});
export type SummarizeHealthInformationOutput = z.infer<
  typeof SummarizeHealthInformationOutputSchema
>;

export async function summarizeHealthInformation(
  input: SummarizeHealthInformationInput
): Promise<SummarizeHealthInformationOutput> {
  return summarizeHealthInformationFlow(input);
}

const prompt = ai.definePrompt({
  name: 'summarizeHealthInformationPrompt',
  input: {schema: SummarizeHealthInformationInputSchema},
  output: {schema: SummarizeHealthInformationOutputSchema},
  prompt: `You are a medical expert skilled at explaining complex medical topics to a general audience.
  Please summarize the following medical text in a way that is easy to understand for someone without medical training.
  Medical Text: {{{medicalText}}}`,
});

const summarizeHealthInformationFlow = ai.defineFlow(
  {
    name: 'summarizeHealthInformationFlow',
    inputSchema: SummarizeHealthInformationInputSchema,
    outputSchema: SummarizeHealthInformationOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
