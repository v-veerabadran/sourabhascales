import RecommendationForm from '@/components/recommendation-form';

export const metadata = {
  title: 'Scale Recommender | Sourabha Scales',
  description: 'Use our AI-powered tool to get a personalized weight scale recommendation based on your needs.',
};

export default function RecommendationPage() {
  return (
    <div className="container py-16 md:py-24">
      <div className="text-center">
        <h1 className="text-4xl font-headline font-bold tracking-tight sm:text-6xl">
          Find Your Perfect Scale
        </h1>
        <p className="mt-6 mx-auto max-w-2xl text-lg leading-8 text-muted-foreground">
          Not sure which scale is right for you? Answer a few questions, and our AI-powered recommender will suggest the best options from our catalog.
        </p>
      </div>
      <div className="mt-12 mx-auto max-w-2xl">
        <RecommendationForm />
      </div>
    </div>
  );
}
