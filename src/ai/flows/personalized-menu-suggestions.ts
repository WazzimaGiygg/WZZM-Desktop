'use server';

/**
 * @fileOverview This file implements the personalized menu suggestions flow.
 *
 * It suggests relevant menu items and tools based on the user's location,
 * browsing history, and Firebase data.
 *
 * @exports {
 *   getPersonalizedMenuSuggestions,
 *   PersonalizedMenuSuggestionsInput,
 *   PersonalizedMenuSuggestionsOutput
 * }
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const PersonalizedMenuSuggestionsInputSchema = z.object({
  location: z.string().describe('The user\'s current location (city, country).'),
  browsingHistory: z.string().describe('A summary of the user\'s recent browsing history.'),
  firebaseData: z.string().describe('Relevant user data from Firebase (e.g., user roles, preferences).'),
});
export type PersonalizedMenuSuggestionsInput = z.infer<typeof PersonalizedMenuSuggestionsInputSchema>;

const PersonalizedMenuSuggestionsOutputSchema = z.object({
  suggestions: z.array(
    z.object({
      name: z.string().describe('The name of the suggested menu item or tool.'),
      description: z.string().describe('A brief description of the suggestion.'),
      url: z.string().url().optional().describe('The URL associated with the suggestion (if applicable).'),
    })
  ).describe('A list of personalized menu suggestions.')
});
export type PersonalizedMenuSuggestionsOutput = z.infer<typeof PersonalizedMenuSuggestionsOutputSchema>;

export async function getPersonalizedMenuSuggestions(input: PersonalizedMenuSuggestionsInput): Promise<PersonalizedMenuSuggestionsOutput> {
  return personalizedMenuSuggestionsFlow(input);
}

const personalizedMenuSuggestionsPrompt = ai.definePrompt({
  name: 'personalizedMenuSuggestionsPrompt',
  input: {schema: PersonalizedMenuSuggestionsInputSchema},
  output: {schema: PersonalizedMenuSuggestionsOutputSchema},
  prompt: `Based on the user's location ({{{location}}}), browsing history ({{{browsingHistory}}}), and Firebase data ({{{firebaseData}}}), suggest relevant menu items and tools for the WZZM Desktop.\n\nSuggestions should be tailored to the user's specific needs and preferences.  Include a brief description of why each item is suggested, and, if applicable, a URL for the menu item.\n\nFormat your response as a JSON array of suggestion objects. Do not include any other prose. The JSON must adhere to the PersonalizedMenuSuggestionsOutputSchema Zod schema description. Here is the schema description:\n\n{ \"suggestions\":[{\"name\": \"string\", \"description\": \"string\", \"url\": \"string\"}]}`,
});

const personalizedMenuSuggestionsFlow = ai.defineFlow(
  {
    name: 'personalizedMenuSuggestionsFlow',
    inputSchema: PersonalizedMenuSuggestionsInputSchema,
    outputSchema: PersonalizedMenuSuggestionsOutputSchema,
  },
  async input => {
    const {output} = await personalizedMenuSuggestionsPrompt(input);
    return output!;
  }
);
