import data from './placeholder-images.json';

export type ImagePlaceholder = {
  id: string;
  description: string;
  imageUrl: string;
  imageHint: string;
};

const allImages: ImagePlaceholder[] = [
  data.home.hero,
  ...data.products,
  data.about.main,
  ...data.testimonials.avatars,
  data.contact.header
];

export const PlaceHolderImages: ImagePlaceholder[] = allImages;

export const placeholderImageSections: typeof data = data;
