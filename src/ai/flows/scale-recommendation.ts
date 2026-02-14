'use server';
/**
 * @fileOverview A Genkit flow that recommends weight scales based on customer needs by analyzing an existing product list.
 *
 * - recommendScales - A function that handles the scale recommendation process.
 * - ScaleRecommendationInput - The input type for the recommendScales function.
 * - ScaleRecommendationOutput - The return type for the recommendScales function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';
import { products } from '@/lib/data';

const ScaleRecommendationInputSchema = z.object({
  usageScenario: z.string().describe('A detailed description of how the customer intends to use the scale, e.g., "weighing people for fitness tracking", "weighing small packages for shipping", "industrial use for large items in a warehouse".'),
  weightRangeDescription: z.string().optional().describe('A description of the typical weight range to be measured, e.g., "from 10g to 5kg", "up to 200kg", "very small items below 1 gram".'),
  accuracyRequirement: z.string().optional().describe('A description of the required accuracy, e.g., "very precise, to the milligram", "accurate within 50g", "approximate measurement is fine".'),
  environmentalFactors: z.string().optional().describe('Any environmental considerations for the scale, e.g., "needs to be waterproof for outdoor use", "used in a dusty industrial environment", "portable for field use".'),
  additionalFeatures: z.string().optional().describe('Any other desired features, e.g., "bluetooth connectivity for app integration", "large, easy-to-read display", "battery operated for convenience".'),
});
export type ScaleRecommendationInput = z.infer<typeof ScaleRecommendationInputSchema>;

const ScaleRecommendationOutputSchema = z.object({
  recommendations: z.array(z.object({
    slug: z.string().describe("The unique slug of the recommended product from the provided list."),
    reason: z.string().describe("A brief explanation of why this specific product is a good fit for the user's needs."),
  })).describe("An array of recommended products, selected from the provided list."),
});
export type ScaleRecommendationOutput = z.infer<typeof ScaleRecommendationOutputSchema>;


export async function recommendScales(input: ScaleRecommendationInput): Promise<ScaleRecommendationOutput> {
  return scaleRecommendationFlow(input);
}

const promptInputSchema = ScaleRecommendationInputSchema.extend({
  productsJson: z.string().describe('A JSON string representing the list of available products.'),
});

const prompt = ai.definePrompt({
  name: 'scaleRecommendationPrompt',
  input: {schema: promptInputSchema},
  output: {schema: ScaleRecommendationOutputSchema},
  prompt: `You are an expert weight scale consultant for "Sourabha Scales Online". Your task is to recommend the most suitable weight scales from a provided list of products based on a customer's specific needs.

Here is the list of available products:
{{{productsJson}}}

Analyze the customer's requirements below and select up to 3 of the most relevant products from the list above. For each recommendation, you must provide the product's 'slug' and a concise 'reason' explaining why it matches the user's request.

Customer Requirements:
- Usage Scenario: {{{usageScenario}}}
{{#if weightRangeDescription}}- Weight Range: {{{weightRangeDescription}}}
{{/if}}
{{#if accuracyRequirement}}- Accuracy Requirement: {{{accuracyRequirement}}}
{{/if}}
{{#if environmentalFactors}}- Environmental Factors: {{{environmentalFactors}}}
{{/if}}
{{#if additionalFeatures}}- Additional Features: {{{additionalFeatures}}}
{{/if}}

Return your recommendations in the specified JSON format. Only include products from the provided list.
`,
});

const scaleRecommendationFlow = ai.defineFlow(
  {
    name: 'scaleRecommendationFlow',
    inputSchema: ScaleRecommendationInputSchema,
    outputSchema: ScaleRecommendationOutputSchema,
  },
  async (input) => {
    const {output} = await prompt({
      ...input,
      productsJson: JSON.stringify(products, null, 2),
    });
    if (!output) {
      throw new Error('Failed to generate scale recommendation.');
    }
    return output;
  }
);
