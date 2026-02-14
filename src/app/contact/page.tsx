import Image from 'next/image';
import { Mail, Phone, MapPin } from 'lucide-react';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import ContactForm from '@/components/contact-form';

export const metadata = {
  title: 'Contact Us | Sourabha Scales',
  description: 'Get in touch with Sourabha Scales for sales, support, or any inquiries.',
};

export default function ContactPage() {
  const contactImage = PlaceHolderImages.find((img) => img.id === 'contact-us-image');
  
  return (
    <div>
      <section className="relative h-64 w-full">
        {contactImage && (
          <Image
            src={contactImage.imageUrl}
            alt={contactImage.description}
            fill
            className="object-cover"
            data-ai-hint={contactImage.imageHint}
          />
        )}
        <div className="absolute inset-0 bg-black/50" />
        <div className="relative z-10 flex h-full flex-col items-center justify-center text-center text-white p-4">
          <h1 className="text-4xl font-headline font-bold md:text-6xl">
            Contact Us
          </h1>
          <p className="mt-4 max-w-2xl text-lg md:text-xl">
            We're here to help. Reach out with any questions or inquiries.
          </p>
        </div>
      </section>

      <section className="container py-16 md:py-24">
        <div className="grid grid-cols-1 gap-16 md:grid-cols-2">
          <div>
            <h2 className="text-3xl font-headline font-bold">Get in Touch</h2>
            <p className="mt-4 text-lg text-muted-foreground">
              Have a question about our products, need support, or want to discuss a bulk order? Fill out the form, and a member of our team will get back to you shortly.
            </p>
            <div className="mt-8 space-y-4">
              <div className="flex items-center gap-4">
                <Mail className="h-6 w-6 text-primary" />
                <span className="text-muted-foreground">support@sourabhascales.com</span>
              </div>
              <div className="flex items-center gap-4">
                <Phone className="h-6 w-6 text-primary" />
                <span className="text-muted-foreground">+1 (555) 123-4567</span>
              </div>
              <div className="flex items-center gap-4">
                <MapPin className="h-6 w-6 text-primary" />
                <span className="text-muted-foreground">123 Precision Way, Measureville, 98765</span>
              </div>
            </div>
          </div>
          <div>
            <ContactForm />
          </div>
        </div>
      </section>
    </div>
  );
}
