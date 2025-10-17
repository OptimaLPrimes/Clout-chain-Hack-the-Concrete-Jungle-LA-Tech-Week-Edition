'use server';

/**
 * @fileOverview Summarizes YouTube channel engagement data using AI.
 *
 * - summarizeEngagementData - A function that summarizes engagement data for a given YouTube channel.
 * - SummarizeEngagementDataInput - The input type for the summarizeEngagementData function.
 * - SummarizeEngagementDataOutput - The return type for the summarizeEngagementData function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SummarizeEngagementDataInputSchema = z.object({
  channelName: z.string().describe('The name of the YouTube channel.'),
  engagementScore: z.number().describe('The aggregate engagement score of the channel.'),
  views: z.number().describe('The number of views for the channel.'),
  likes: z.number().describe('The number of likes for the channel.'),
  comments: z.number().describe('The number of comments for the channel.'),
});
export type SummarizeEngagementDataInput = z.infer<typeof SummarizeEngagementDataInputSchema>;

const SummarizeEngagementDataOutputSchema = z.object({
  summary: z.string().describe('A summary of the engagement data for the YouTube channel.'),
});
export type SummarizeEngagementDataOutput = z.infer<typeof SummarizeEngagementDataOutputSchema>;

export async function summarizeEngagementData(input: SummarizeEngagementDataInput): Promise<SummarizeEngagementDataOutput> {
  return summarizeEngagementDataFlow(input);
}

const prompt = ai.definePrompt({
  name: 'summarizeEngagementDataPrompt',
  input: {schema: SummarizeEngagementDataInputSchema},
  output: {schema: SummarizeEngagementDataOutputSchema},
  prompt: `You are an AI that summarizes YouTube channel engagement data for investors.

  Channel Name: {{{channelName}}}
  Engagement Score: {{{engagementScore}}}
  Views: {{{views}}}
  Likes: {{{likes}}}
  Comments: {{{comments}}}

  Based on the data above, provide a concise summary of the channel's recent engagement activity, highlighting key trends and insights for potential investors.`,
});

const summarizeEngagementDataFlow = ai.defineFlow(
  {
    name: 'summarizeEngagementDataFlow',
    inputSchema: SummarizeEngagementDataInputSchema,
    outputSchema: SummarizeEngagementDataOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
