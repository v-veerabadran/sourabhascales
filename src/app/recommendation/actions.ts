"use server";

import { recommendScales } from '@/ai/flows/scale-recommendation';
import { z } from 'zod';
import { products, Product } from '@/lib/data';

const ScaleRecommendationInputSchema = z.object({
  usageScenario: z.string().min(10, "Please describe your usage scenario in more detail."),
  weightRangeDescription: z.string().optional(),
  accuracyRequirement: z.string().optional(),
  environmentalFactors: z.string().optional(),
  additionalFeatures: z.string().optional(),
});

type ScaleRecommendationInput = z.infer<typeof ScaleRecommendationInputSchema>;

export type Recommendation = {
  product: Product;
  reason: string;
};

export type FormState = {
  message: string;
  recommendations?: Recommendation[];
  errors?: {
    [key in keyof ScaleRecommendationInput]?: string[];
  };
};

export async function getScaleRecommendations(prevState: FormState, formData: FormData): Promise<FormState> {
  const rawFormData = {
    usageScenario: formData.get('usageScenario'),
    weightRangeDescription: formData.get('weightRangeDescription'),
    accuracyRequirement: formData.get('accuracyRequirement'),
    environmentalFactors: formData.get('environmentalFactors'),
    additionalFeatures: formData.get('additionalFeatures'),
  };

  // Only include optional fields if they are not empty strings
  const cleanedFormData: { [key: string]: any } = { usageScenario: rawFormData.usageScenario };
  for (const key in rawFormData) {
    if (key !== 'usageScenario' && rawFormData[key as keyof typeof rawFormData]) {
      cleanedFormData[key] = rawFormData[key as keyof typeof rawFormData];
    }
  }

  const validatedFields = ScaleRecommendationInputSchema.safeParse(cleanedFormData);

  if (!validatedFields.success) {
    return {
      message: 'There was an error with your submission.',
      errors: validatedFields.error.flatten().fieldErrors,
    };
  }

  try {
    const result = await recommendScales(validatedFields.data);
    if (result && result.recommendations.length > 0) {
      const recommendedProducts = result.recommendations.map(rec => {
        const product = products.find(p => p.slug === rec.slug);
        return { product, reason: rec.reason };
      }).filter(item => item.product); // Filter out any not found products

      if (recommendedProducts.length > 0) {
          return { message: 'Here are your recommendations!', recommendations: recommendedProducts as Recommendation[] };
      }
    }
    return { message: "We couldn't find a suitable scale. Please try refining your criteria." };

  } catch (error) {
    console.error('Scale Recommendation Error:', error);
    return { message: 'An unexpected error occurred while generating recommendations. Please try again later.' };
  }
}
