'use server';

/**
 * @fileOverview A dynamic pricing AI agent.
 *
 * - implementDynamicPricing - A function that handles the dynamic pricing process.
 * - ImplementDynamicPricingInput - The input type for the implementDynamicPricing function.
 * - ImplementDynamicPricingOutput - The return type for the implementDynamicPricing function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ImplementDynamicPricingInputSchema = z.object({
  liveDemand: z.number().describe('The current live demand for rides.'),
  supply: z.number().describe('The current supply of available drivers.'),
  weather: z.string().describe('The current weather conditions.'),
  events: z.string().describe('Any special events happening in the area.'),
  baseFare: z.number().describe('The base fare for the ride.'),
});
export type ImplementDynamicPricingInput = z.infer<typeof ImplementDynamicPricingInputSchema>;

const ImplementDynamicPricingOutputSchema = z.object({
  surgeMultiplier: z.number().describe('The surge multiplier to apply to the base fare.'),
  adjustedFare: z.number().describe('The adjusted fare after applying the surge multiplier.'),
  reason: z.string().describe('The reason for the surge pricing.'),
});
export type ImplementDynamicPricingOutput = z.infer<typeof ImplementDynamicPricingOutputSchema>;

export async function implementDynamicPricing(input: ImplementDynamicPricingInput): Promise<ImplementDynamicPricingOutput> {
  return implementDynamicPricingFlow(input);
}

const prompt = ai.definePrompt({
  name: 'implementDynamicPricingPrompt',
  input: {schema: ImplementDynamicPricingInputSchema},
  output: {schema: ImplementDynamicPricingOutputSchema},
  prompt: `You are an expert in dynamic pricing for ride-sharing applications.

You will be provided with real-time data about live demand, supply, weather conditions, and special events.

Your task is to calculate a surge multiplier to apply to the base fare to maximize revenue during peak hours.

Consider the following factors:

- High demand and low supply should result in a higher surge multiplier.
- Inclement weather or special events may also increase demand and justify a higher surge multiplier.
- The surge multiplier should be a number greater than or equal to 1.0.

Based on the input data, determine the appropriate surge multiplier and calculate the adjusted fare.

Live Demand: {{{liveDemand}}}
Supply: {{{supply}}}
Weather: {{{weather}}}
Events: {{{events}}}
Base Fare: {{{baseFare}}}

{
  "surgeMultiplier": "the surge multiplier to apply to the base fare",
    "adjustedFare": "the adjusted fare after applying the surge multiplier",
    "reason": "the reason for the surge pricing"
}
`,
});

const implementDynamicPricingFlow = ai.defineFlow(
  {
    name: 'implementDynamicPricingFlow',
    inputSchema: ImplementDynamicPricingInputSchema,
    outputSchema: ImplementDynamicPricingOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
