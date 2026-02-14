"use client";

import Image from 'next/image';
import Link from 'next/link';
import { useFormStatus } from 'react-dom';
import { useActionState } from 'react';
import { BrainCircuit } from 'lucide-react';

import { getScaleRecommendations, FormState, Recommendation } from '@/app/recommendation/actions';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Skeleton } from './ui/skeleton';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Badge } from './ui/badge';
import { Product } from '@/lib/data';

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" className="w-full" disabled={pending}>
      {pending ? (
        <>
          <BrainCircuit className="mr-2 h-4 w-4 animate-spin" />
          Thinking...
        </>
      ) : (
        'Get Recommendation'
      )}
    </Button>
  );
}

function RecommendationCard({ recommendation }: { recommendation: Recommendation }) {
  const { product, reason } = recommendation;
  const productImage = PlaceHolderImages.find((img) => img.id === product.imageId);

  return (
    <Card className="overflow-hidden transition-all duration-300 hover:shadow-lg">
      {productImage && (
        <div className="relative aspect-video w-full">
          <Image
            src={productImage.imageUrl}
            alt={product.name}
            fill
            className="object-cover"
            sizes="(max-width: 640px) 100vw, 640px"
            data-ai-hint={productImage.imageHint}
          />
        </div>
      )}
      <CardContent className="p-6">
        <Badge variant="secondary">{product.category}</Badge>
        <h4 className="mt-2 text-xl font-headline font-bold">{product.name}</h4>
        <div className="mt-4">
          <h5 className="font-semibold">Why it's recommended for you:</h5>
          <p className="text-muted-foreground text-sm">"{reason}"</p>
        </div>
        <p className="mt-2 text-sm text-muted-foreground line-clamp-2">{product.description}</p>
      </CardContent>
      <CardFooter className="flex items-center justify-between bg-secondary/30 p-6">
        <p className="text-xl font-bold">${product.price}</p>
        <Button asChild>
          <Link href={`/products/${product.slug}`}>View Product</Link>
        </Button>
      </CardFooter>
    </Card>
  );
}

export default function RecommendationForm() {
  const initialState: FormState = { message: '', errors: {} };
  const [state, dispatch] = useActionState(getScaleRecommendations, initialState);
  const { pending } = useFormStatus();

  return (
    <div className="space-y-8">
      <Card>
        <CardHeader>
          <CardTitle>Tell us what you need</CardTitle>
          <CardDescription>The more details you provide, the better the recommendation.</CardDescription>
        </CardHeader>
        <CardContent>
          <form action={dispatch} className="space-y-4">
            <div>
              <Label htmlFor="usageScenario">Primary Use Case*</Label>
              <Textarea
                id="usageScenario"
                name="usageScenario"
                placeholder="e.g., Weighing myself for fitness, measuring coffee beans, shipping packages from my small business..."
                required
              />
              {state.errors?.usageScenario && (
                <p className="text-sm text-destructive mt-1">{state.errors.usageScenario[0]}</p>
              )}
            </div>
            <div>
              <Label htmlFor="weightRangeDescription">Typical Weight Range</Label>
              <Input
                id="weightRangeDescription"
                name="weightRangeDescription"
                placeholder="e.g., Up to 180kg, 1g to 2kg, less than 100g"
              />
            </div>
            <div>
              <Label htmlFor="accuracyRequirement">Required Accuracy</Label>
              <Input
                id="accuracyRequirement"
                name="accuracyRequirement"
                placeholder="e.g., To the milligram, within 50g, rough estimate is fine"
              />
            </div>
             <div>
              <Label htmlFor="additionalFeatures">Any Other Features?</Label>
              <Input
                id="additionalFeatures"
                name="additionalFeatures"
                placeholder="e.g., Waterproof, Bluetooth, large display, portable"
              />
            </div>
            <SubmitButton />
          </form>
        </CardContent>
      </Card>
      
      {pending && (
        <div className="space-y-6">
          <Card>
            <CardContent className="p-6">
              <Skeleton className="h-40 w-full" />
              <div className="mt-4 space-y-2">
                <Skeleton className="h-6 w-1/2" />
                <Skeleton className="h-4 w-3/4" />
                <Skeleton className="h-4 w-full" />
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      {state.recommendations && (
        <div>
          <h3 className="text-2xl font-headline font-bold text-center mb-6">{state.message}</h3>
          <div className="space-y-6">
            {state.recommendations.map((rec, index) => (
              <RecommendationCard key={index} recommendation={rec} />
            ))}
          </div>
        </div>
      )}

      {!pending && !state.recommendations && state.message && (
         <Card className="text-center p-8">
            <p className="text-muted-foreground">{state.message}</p>
         </Card>
      )}
    </div>
  );
}
