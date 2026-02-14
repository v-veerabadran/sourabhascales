import { notFound } from 'next/navigation';
import Image from 'next/image';
import { products } from '@/lib/data';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Check, Star } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import type { Metadata } from 'next';

type Props = {
  params: { slug: string };
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const product = products.find((p) => p.slug === params.slug);

  if (!product) {
    return {
      title: 'Product Not Found',
    };
  }

  return {
    title: `${product.name} | Sourabha Scales`,
    description: product.description,
  };
}

export async function generateStaticParams() {
  return products.map((product) => ({
    slug: product.slug,
  }));
}

export default function ProductDetailPage({ params }: { params: { slug: string } }) {
  const product = products.find((p) => p.slug === params.slug);

  if (!product) {
    notFound();
  }

  const productImage = PlaceHolderImages.find((img) => img.id === product.imageId);

  return (
    <div className="container py-16 md:py-24">
      <div className="grid grid-cols-1 gap-8 md:grid-cols-2 md:gap-16">
        <div>
          {productImage && (
            <div className="aspect-square relative rounded-lg border bg-card shadow-sm overflow-hidden">
              <Image
                src={productImage.imageUrl}
                alt={product.name}
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 50vw"
                data-ai-hint={productImage.imageHint}
              />
            </div>
          )}
        </div>
        <div>
          <Badge variant="secondary">{product.category}</Badge>
          <h1 className="mt-2 font-headline text-3xl font-bold md:text-4xl">
            {product.name}
          </h1>
          <p className="mt-4 text-lg text-muted-foreground">{product.longDescription}</p>
          <p className="mt-6 text-3xl font-bold">
            ${product.price}
          </p>
          <div className="mt-6">
            <Button size="lg">Add to Cart</Button>
          </div>

          <div className="mt-12">
            <h3 className="text-xl font-bold font-headline">Specifications</h3>
            <ul className="mt-4 space-y-2">
              {product.specifications.map((spec, index) => (
                <li key={index} className="flex items-start">
                  <Check className="h-5 w-5 text-green-500 mr-2 mt-1 flex-shrink-0" />
                  <span className="text-muted-foreground">{spec}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
      
      <div className="mt-16">
        <h2 className="text-2xl font-bold font-headline text-center">Customer Reviews</h2>
        <div className="mt-8 grid grid-cols-1 gap-8 md:grid-cols-2">
          {product.reviews.map((review, index) => (
            <div key={index} className="rounded-lg border bg-card p-6">
              <div className="flex items-center">
                {[...Array(review.rating)].map((_, i) => (
                  <Star key={i} className="h-5 w-5 fill-yellow-400 text-yellow-400" />
                ))}
                {[...Array(5 - review.rating)].map((_, i) => (
                  <Star key={i} className="h-5 w-5 text-gray-300" />
                ))}
              </div>
              <p className="mt-4 text-muted-foreground">"{review.text}"</p>
            </div>
          ))}
          {product.reviews.length === 0 && (
            <p className="text-center text-muted-foreground col-span-full">No reviews yet for this product.</p>
          )}
        </div>
      </div>
    </div>
  );
}
