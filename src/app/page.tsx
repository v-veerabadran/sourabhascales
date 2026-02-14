import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Star } from 'lucide-react';

import { products, testimonials } from '@/lib/data';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Button } from '@/components/ui/button';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel';
import { Card, CardContent } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import ProductCard from '@/components/product-card';

export default function Home() {
  const heroImage = PlaceHolderImages.find((img) => img.id === 'hero-image');
  const aboutImage = PlaceHolderImages.find((img) => img.id === 'about-us-image');

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative h-[60vh] w-full">
        {heroImage && (
          <Image
            src={heroImage.imageUrl}
            alt={heroImage.description}
            fill
            className="object-cover"
            data-ai-hint={heroImage.imageHint}
            priority
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent" />
        <div className="relative z-10 flex h-full flex-col items-center justify-center text-center text-primary-foreground p-4">
          <div className="bg-black/20 backdrop-blur-sm p-8 rounded-lg">
            <h1 className="text-4xl font-headline font-bold md:text-6xl text-white">
              Precision in Every Measure
            </h1>
            <p className="mt-4 max-w-2xl text-lg md:text-xl text-slate-200">
              Discover the perfect scale for your needs, from personal health to industrial precision.
            </p>
            <Button asChild className="mt-8" size="lg">
              <Link href="/recommendation">
                Find Your Perfect Scale <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section id="products" className="py-16 md:py-24">
        <div className="container">
          <h2 className="text-center font-headline text-3xl font-bold md:text-4xl">
            Featured Scales
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-center text-lg text-muted-foreground">
            A selection of our most popular and trusted scales for every task.
          </p>
          <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            {products.slice(0, 3).map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
          <div className="mt-12 text-center">
            <Button asChild variant="outline">
              <Link href="/products">View All Products</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section id="testimonials" className="bg-secondary py-16 md:py-24">
        <div className="container">
          <h2 className="text-center font-headline text-3xl font-bold md:text-4xl">
            Trusted by Professionals
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-center text-lg text-muted-foreground">
            Hear what our satisfied customers have to say about Sourabha Scales.
          </p>
          <Carousel
            opts={{
              align: 'start',
            }}
            className="mx-auto mt-12 w-full max-w-xs sm:max-w-xl lg:max-w-4xl"
          >
            <CarouselContent>
              {testimonials.map((testimonial) => {
                const avatar = PlaceHolderImages.find(
                  (img) => img.id === testimonial.avatarId
                );
                return (
                  <CarouselItem
                    key={testimonial.id}
                    className="md:basis-1/2 lg:basis-1/3"
                  >
                    <div className="p-1">
                      <Card className="h-full">
                        <CardContent className="flex h-full flex-col justify-between p-6">
                          <div>
                            <div className="flex items-center space-x-1">
                              {[...Array(5)].map((_, i) => (
                                <Star key={i} className="h-5 w-5 fill-yellow-400 text-yellow-400" />
                              ))}
                            </div>
                            <p className="mt-4 text-muted-foreground">
                              "{testimonial.comment}"
                            </p>
                          </div>
                          <div className="mt-6 flex items-center">
                            {avatar && (
                              <Avatar className="h-12 w-12">
                                <AvatarImage
                                  src={avatar.imageUrl}
                                  alt={testimonial.name}
                                  data-ai-hint={avatar.imageHint}
                                />
                                <AvatarFallback>
                                  {testimonial.name.charAt(0)}
                                </AvatarFallback>
                              </Avatar>
                            )}
                            <div className="ml-4">
                              <p className="font-semibold">{testimonial.name}</p>
                              <p className="text-sm text-muted-foreground">
                                {testimonial.location}
                              </p>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    </div>
                  </CarouselItem>
                );
              })}
            </CarouselContent>
            <CarouselPrevious />
            <CarouselNext />
          </Carousel>
        </div>
      </section>

      {/* About Us Summary */}
      <section id="about" className="py-16 md:py-24">
        <div className="container grid items-center gap-8 md:grid-cols-2 lg:gap-16">
          <div className="order-2 md:order-1">
            <h2 className="font-headline text-3xl font-bold md:text-4xl">About Sourabha Scales</h2>
            <p className="mt-4 text-lg text-muted-foreground">
              For over 20 years, Sourabha Scales has been a leader in precision measurement technology. Our mission is to provide durable, accurate, and reliable scales for every application, backed by unparalleled customer service.
            </p>
            <p className="mt-4 text-lg text-muted-foreground">
              We blend traditional craftsmanship with modern innovation to create scales you can trust, day in and day out.
            </p>
            <Button asChild className="mt-8" variant="outline">
              <Link href="/about">Learn More About Us</Link>
            </Button>
          </div>
          <div className="order-1 md:order-2">
            {aboutImage && (
              <Image
                src={aboutImage.imageUrl}
                alt={aboutImage.description}
                width={600}
                height={400}
                className="rounded-lg shadow-lg"
                data-ai-hint={aboutImage.imageHint}
              />
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
