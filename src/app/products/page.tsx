import { products } from '@/lib/data';
import ProductCard from '@/components/product-card';

export const metadata = {
  title: 'Our Products | Sourabha Scales',
  description: 'Browse our full catalog of high-quality personal, kitchen, industrial, and precision scales.',
};

export default function ProductsPage() {
  return (
    <div className="container py-16 md:py-24">
      <div className="text-center">
        <h1 className="text-4xl font-headline font-bold tracking-tight sm:text-6xl">
          Our Product Catalog
        </h1>
        <p className="mt-6 mx-auto max-w-2xl text-lg leading-8 text-muted-foreground">
          Find the perfect scale for any task. We offer a wide range of products engineered for accuracy and durability.
        </p>
      </div>

      <div className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}
