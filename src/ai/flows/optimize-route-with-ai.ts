'use server';

/**
 * @fileOverview This file defines a Genkit flow for optimizing routes using AI, considering real-time traffic and choke points.
 *
 * - optimizeRouteWithAi - A function that takes a start and end location and returns an optimized route.
 * - OptimizeRouteWithAiInput - The input type for the optimizeRouteWithAi function.
 * - OptimizeRouteWithAiOutput - The return type for the optimizeRouteWithAi function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const OptimizeRouteWithAiInputSchema = z.object({
  start: z.string().describe('The starting location for the route.'),
  end: z.string().describe('The destination location for the route.'),
});
export type OptimizeRouteWithAiInput = z.infer<typeof OptimizeRouteWithAiInputSchema>;

const OptimizeRouteWithAiOutputSchema = z.object({
  optimizedRoute: z
    .string()
    .describe('The optimized route, considering real-time traffic and known choke points.'),
  estimatedTimeOfArrival: z
    .string()
    .describe('The estimated time of arrival based on the optimized route.'),
});
export type OptimizeRouteWithAiOutput = z.infer<typeof OptimizeRouteWithAiOutputSchema>;

export async function optimizeRouteWithAi(
  input: OptimizeRouteWithAiInput
): Promise<OptimizeRouteWithAiOutput> {
  return optimizeRouteWithAiFlow(input);
}

const prompt = ai.definePrompt({
  name: 'optimizeRouteWithAiPrompt',
  input: {schema: OptimizeRouteWithAiInputSchema},
  output: {schema: OptimizeRouteWithAiOutputSchema},
  prompt: `You are an AI route optimization expert. Given a start and end location,
you will provide the fastest route, considering real-time traffic and known choke points.

Start Location: {{{start}}}
End Location: {{{end}}}

Provide the optimized route and the estimated time of arrival.
`,
});

const optimizeRouteWithAiFlow = ai.defineFlow(
  {
    name: 'optimizeRouteWithAiFlow',
    inputSchema: OptimizeRouteWithAiInputSchema,
    outputSchema: OptimizeRouteWithAiOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
