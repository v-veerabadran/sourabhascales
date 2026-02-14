"use client";

import { useFormStatus } from 'react-dom';
import { useActionState } from 'react';
import { Scale, BrainCircuit, Check } from 'lucide-react';
import { getScaleRecommendations, FormState } from '@/app/recommendation/actions';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Skeleton } from './ui/skeleton';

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
        <Card>
          <CardHeader>
            <Skeleton className="h-6 w-1/2" />
            <Skeleton className="h-4 w-3/4" />
          </CardHeader>
          <CardContent className="space-y-4">
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-5/6" />
          </CardContent>
        </Card>
      )}

      {state.recommendations && (
        <div>
          <h3 className="text-2xl font-headline font-bold text-center mb-4">{state.message}</h3>
          <div className="space-y-6">
            {state.recommendations.map((rec, index) => (
              <Card key={index} className="bg-secondary/50">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Scale className="text-primary"/>
                    {rec.modelSuggestion || rec.name}
                  </CardTitle>
                  <CardDescription>{rec.category}</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <h4 className="font-semibold">Why it's a good fit:</h4>
                    <p className="text-muted-foreground">{rec.suitabilityReason}</p>
                  </div>
                  <div>
                    <h4 className="font-semibold">Key Specifications:</h4>
                    <p className="text-muted-foreground">{rec.keySpecifications}</p>
                  </div>
                </CardContent>
                <CardFooter>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Check className="w-4 h-4 text-green-500" />
                    Ideal for: {rec.idealCustomerProfile}
                  </div>
                </CardFooter>
              </Card>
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
