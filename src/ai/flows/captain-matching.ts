'use server';
/**
 * @fileOverview An AI-powered captain matching flow.
 *
 * - matchCaptain - A function that handles the captain matching process.
 * - MatchCaptainInput - The input type for the matchCaptain function.
 * - MatchCaptainOutput - The return type for the matchCaptain function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const MatchCaptainInputSchema = z.object({
  riderLocation: z
    .object({
      latitude: z.number().describe('The latitude of the rider.'),
      longitude: z.number().describe('The longitude of the rider.'),
    })
    .describe('The current location of the rider.'),
  serviceType: z
    .enum(['Bike', 'Auto', 'Cab'])
    .describe('The type of service requested by the rider.'),
});
export type MatchCaptainInput = z.infer<typeof MatchCaptainInputSchema>;

const MatchCaptainOutputSchema = z.object({
  captainName: z.string().describe('The name of the matched captain.'),
  captainPhotoUrl: z.string().describe('URL of the matched captain photo.'),
  vehicleNumber: z.string().describe('The vehicle number of the captain.'),
  captainRating: z.number().describe('The rating of the captain (0-5).'),
  estimatedArrivalTime: z
    .number()
    .describe('Estimated time in minutes for captain to arrive.'),
});
export type MatchCaptainOutput = z.infer<typeof MatchCaptainOutputSchema>;

export async function matchCaptain(input: MatchCaptainInput): Promise<MatchCaptainOutput> {
  return matchCaptainFlow(input);
}

const matchCaptainPrompt = ai.definePrompt({
  name: 'matchCaptainPrompt',
  input: {schema: MatchCaptainInputSchema},
  output: {schema: MatchCaptainOutputSchema},
  prompt: `You are a ride-hailing dispatch system that matches riders with captains.

Given the rider's location (latitude: {{{riderLocation.latitude}}}, longitude: {{{riderLocation.longitude}}}) and requested service type ({{{serviceType}}}), find the nearest and most suitable captain based on the following criteria:

1.  Proximity: Captains closest to the rider's location are preferred.
2.  Historical Route Data: Captains with a history of efficient routes are preferred.
3.  Reliability Score: Captains with high reliability scores are preferred.

Return the captain's name, a url of the captain's photo, vehicle number, rating, and estimated arrival time.

Output the information in JSON format.`,
});

const matchCaptainFlow = ai.defineFlow(
  {
    name: 'matchCaptainFlow',
    inputSchema: MatchCaptainInputSchema,
    outputSchema: MatchCaptainOutputSchema,
  },
  async input => {
    const {output} = await matchCaptainPrompt(input);
    return output!;
  }
);
