import Image from 'next/image';
import { CheckCircle } from 'lucide-react';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export const metadata = {
  title: 'About Us | Sourabha Scales',
  description: 'Learn about the history, mission, and values of Sourabha Scales.',
};

export default function AboutPage() {
  const aboutImage = PlaceHolderImages.find((img) => img.id === 'about-us-image');
  
  const values = [
    { name: 'Precision', description: 'Every product we create is engineered to provide the most accurate measurements, because we know that details matter.' },
    { name: 'Durability', description: 'We use high-quality materials and rigorous testing to build scales that withstand the test of time and demanding environments.' },
    { name: 'Innovation', description: 'By embracing new technologies, we continuously improve our products to meet the evolving needs of our customers.' },
    { name: 'Customer Trust', description: 'Our commitment to quality and service is the foundation of the trust we build with every customer.' },
  ];

  return (
    <div className="bg-background">
      <div className="container py-16 md:py-24">
        {/* Header Section */}
        <div className="text-center">
          <h1 className="text-4xl font-headline font-bold tracking-tight sm:text-6xl">
            Two Decades of Precision
          </h1>
          <p className="mt-6 text-lg leading-8 text-muted-foreground">
            Sourabha Scales was founded on a simple principle: to create measurement tools so reliable, you never have to think twice.
          </p>
        </div>

        {/* Our Story Section */}
        <div className="mx-auto mt-16 grid max-w-2xl grid-cols-1 items-start gap-x-8 gap-y-16 sm:mt-20 lg:mx-0 lg:max-w-none lg:grid-cols-2">
          <div className="lg:pr-4">
            <div className="text-base leading-7 text-muted-foreground lg:max-w-lg">
              <h2 className="text-2xl font-bold font-headline text-foreground">Our Story</h2>
              <p className="mt-6">
                From our humble beginnings in a small workshop, Sourabha Scales has grown into a trusted name in the world of precision measurement. Our journey started over 20 years ago with a single-minded focus on quality. We saw a need for scales that were not only accurate but also built to last, whether in a busy kitchen, a demanding industrial setting, or for personal health monitoring.
              </p>
              <p className="mt-8">
                We blend traditional craftsmanship with modern innovation to create scales you can trust, day in and day out. Each design is thoughtfully engineered, and every unit is tested to meet our exacting standards. This dedication has earned us a reputation for reliability that we are proud to uphold.
              </p>
            </div>
          </div>
          <div className="flex justify-center items-center">
            {aboutImage && (
              <Image
                src={aboutImage.imageUrl}
                alt={aboutImage.description}
                className="rounded-xl shadow-xl ring-1 ring-border"
                width={600}
                height={450}
                data-ai-hint={aboutImage.imageHint}
              />
            )}
          </div>
        </div>

        {/* Our Values Section */}
        <div className="mx-auto mt-16 max-w-2xl sm:mt-20 lg:mt-24 lg:max-w-none">
          <h2 className="text-center text-3xl font-bold font-headline text-foreground">Our Core Values</h2>
          <dl className="mt-12 grid grid-cols-1 gap-x-8 gap-y-10 text-base leading-7 text-muted-foreground sm:grid-cols-2 lg:grid-cols-4">
            {values.map((value) => (
              <div key={value.name} className="flex flex-col items-center text-center">
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                  <CheckCircle className="h-6 w-6" />
                </div>
                <dt className="font-semibold text-foreground">{value.name}</dt>
                <dd className="mt-1">{value.description}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </div>
  );
}
