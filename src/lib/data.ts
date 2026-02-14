import productsData from './data/products.json';
import testimonialsData from './data/testimonials.json';

export const navLinks = [
  { href: '/', label: 'Home' },
  { href: '/products', label: 'Products' },
  { href: '/recommendation', label: 'Scale Recommender' },
  { href: '/about', label: 'About Us' },
  { href: '/contact', label: 'Contact' },
];

export const products = productsData;
export const testimonials = testimonialsData;

export type Product = (typeof products)[0];
export type Testimonial = (typeof testimonials)[0];
