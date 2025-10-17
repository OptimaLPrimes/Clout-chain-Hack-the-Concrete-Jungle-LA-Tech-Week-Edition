'use server';

/**
 * @fileOverview This file defines a Genkit flow for generating a compelling description for a YouTube channel.
 *
 * It includes:
 * - `generateChannelDescription`: An asynchronous function that takes a channel name and keywords as input and returns a generated channel description.
 * - `GenerateChannelDescriptionInput`: The input type for the `generateChannelDescription` function, including the channel name and relevant keywords.
 * - `GenerateChannelDescriptionOutput`: The output type for the `generateChannelDescription` function, which contains the generated channel description.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateChannelDescriptionInputSchema = z.object({
  channelName: z.string().describe('The name of the YouTube channel.'),
  keywords: z.string().describe('Keywords related to the channel content, separated by commas.'),
});

export type GenerateChannelDescriptionInput = z.infer<
  typeof GenerateChannelDescriptionInputSchema
>;

const GenerateChannelDescriptionOutputSchema = z.object({
  description: z.string().describe('A compelling description for the YouTube channel.'),
});

export type GenerateChannelDescriptionOutput = z.infer<
  typeof GenerateChannelDescriptionOutputSchema
>;

export async function generateChannelDescription(
  input: GenerateChannelDescriptionInput
): Promise<GenerateChannelDescriptionOutput> {
  return generateChannelDescriptionFlow(input);
}

const generateChannelDescriptionPrompt = ai.definePrompt({
  name: 'generateChannelDescriptionPrompt',
  input: {schema: GenerateChannelDescriptionInputSchema},
  output: {schema: GenerateChannelDescriptionOutputSchema},
  prompt: `You are an expert in creating engaging YouTube channel descriptions. Create a compelling and concise description for the YouTube channel "{{channelName}}". The channel focuses on the following keywords: {{keywords}}. The description should be designed to attract more viewers and increase engagement.
`,
});

const generateChannelDescriptionFlow = ai.defineFlow(
  {
    name: 'generateChannelDescriptionFlow',
    inputSchema: GenerateChannelDescriptionInputSchema,
    outputSchema: GenerateChannelDescriptionOutputSchema,
  },
  async input => {
    const {output} = await generateChannelDescriptionPrompt(input);
    return output!;
  }
);
