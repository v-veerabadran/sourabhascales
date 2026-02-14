'use server';
/**
 * @fileOverview A Genkit flow that recommends weight scales based on customer needs.
 *
 * - recommendScales - A function that handles the scale recommendation process.
 * - ScaleRecommendationInput - The input type for the recommendScales function.
 * - ScaleRecommendationOutput - The return type for the recommendScales function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ScaleRecommendationInputSchema = z.object({
  usageScenario: z.string().describe('A detailed description of how the customer intends to use the scale, e.g., "weighing people for fitness tracking", "weighing small packages for shipping", "industrial use for large items in a warehouse".'),
  weightRangeDescription: z.string().optional().describe('A description of the typical weight range to be measured, e.g., "from 10g to 5kg", "up to 200kg", "very small items below 1 gram".'),
  accuracyRequirement: z.string().optional().describe('A description of the required accuracy, e.g., "very precise, to the milligram", "accurate within 50g", "approximate measurement is fine".'),
  environmentalFactors: z.string().optional().describe('Any environmental considerations for the scale, e.g., "needs to be waterproof for outdoor use", "used in a dusty industrial environment", "portable for field use".'),
  additionalFeatures: z.string().optional().describe('Any other desired features, e.g., "bluetooth connectivity for app integration", "large, easy-to-read display", "battery operated for convenience".'),
});
export type ScaleRecommendationInput = z.infer<typeof ScaleRecommendationInputSchema>;

const ScaleRecommendationOutputSchema = z.object({
  recommendedScales: z.array(z.object({
    name: z.string().describe('A suggested name or type of scale, e.g., "Digital Personal Scale", "Heavy-Duty Platform Scale".'),
    category: z.string().describe('The general category of the recommended scale, e.g., "Personal", "Kitchen", "Industrial", "Precision", "Postal".'),
    suitabilityReason: z.string().describe('A brief explanation of why this scale is suitable for the customer\'s needs.'),
    keySpecifications: z.string().describe('Key specifications of the recommended scale, presented as a short paragraph or bullet points, e.g., "Capacity: 200kg, Accuracy: 50g, Features: Large LCD display, Tare function."'),
    modelSuggestion: z.string().optional().describe('A hypothetical model name from "Sourabha Scales" that fits the recommendation, e.g., "Sourabha Precision 100", "Sourabha Industrial Heavy Duty". If you cannot come up with one, leave it blank.'),
    idealCustomerProfile: z.string().describe('A brief description of the ideal customer or scenario for this type of scale.'),
  })),
});
export type ScaleRecommendationOutput = z.infer<typeof ScaleRecommendationOutputSchema>;

export async function recommendScales(input: ScaleRecommendationInput): Promise<ScaleRecommendationOutput> {
  return scaleRecommendationFlow(input);
}

const prompt = ai.definePrompt({
  name: 'scaleRecommendationPrompt',
  input: {schema: ScaleRecommendationInputSchema},
  output: {schema: ScaleRecommendationOutputSchema},
  prompt: `You are an expert weight scale consultant for "Sourabha Scales Online". Your task is to provide one or more highly suitable weight scale recommendations to customers based on their specific needs. Focus on recommending types of scales or hypothetical "Sourabha Scales" models that align well with the customer's input.

Based on the following customer requirements, recommend one or more suitable weight scales. For each recommendation, provide:
- A suggested name or type of scale.
- The general category (e.g., Personal, Kitchen, Industrial, Precision, Postal).
- A brief explanation of why this scale is suitable for the customer's needs.
- Key specifications presented as a short paragraph or bullet points.
- A hypothetical model name from "Sourabha Scales".
- A brief description of the ideal customer or scenario for this type of scale.

Customer Requirements:
- Usage Scenario: {{{usageScenario}}}
{{#if weightRangeDescription}}- Weight Range: {{{weightRangeDescription}}}
{{/if}}
{{#if accuracyRequirement}}- Accuracy Requirement: {{{accuracyRequirement}}}
{{/if}}
{{#if environmentalFactors}}- Environmental Factors: {{{environmentalFactors}}}
{{/if}}}
{{#if additionalFeatures}}- Additional Features: {{{additionalFeatures}}}
{{/if}}

Consider the general types of scales that Sourabha Scales might offer: Personal Body Scales (for fitness), Kitchen Scales (for cooking), Jewelry/Precision Scales (for minute measurements), Postal/Shipping Scales (for packages), Industrial/Platform Scales (for heavy-duty warehouse use), Retail Scales (for commercial transactions).

Think step-by-step to identify the primary scale category and crucial features implied by the customer's input. Then, formulate the recommendation(s) in the specified JSON format. Ensure the recommendations are distinct and address different aspects if multiple are provided. If a specific "Sourabha Scales" model name isn't obvious, you can invent a plausible one or leave modelSuggestion blank.

Example of a good recommendation:
{
  "recommendedScales": [
    {
      "name": "Sourabha Smart Body Scale",
      "category": "Personal",
      "suitabilityReason": "This scale is ideal for individuals focused on fitness and health tracking, providing comprehensive body composition analysis.",
      "keySpecifications": "Capacity: 180kg, Accuracy: 100g, Features: Bluetooth connectivity, measures BMI, body fat, muscle mass; LED display, smartphone app integration.",
      "modelSuggestion": "Sourabha Fitness Pro X",
      "idealCustomerProfile": "Fitness enthusiasts, individuals monitoring weight and body composition, tech-savvy users."
    }
  ]
}
`
});

const scaleRecommendationFlow = ai.defineFlow(
  {
    name: 'scaleRecommendationFlow',
    inputSchema: ScaleRecommendationInputSchema,
    outputSchema: ScaleRecommendationOutputSchema,
  },
  async (input) => {
    const {output} = await prompt(input);
    if (!output) {
      throw new Error('Failed to generate scale recommendation.');
    }
    return output;
  }
);
