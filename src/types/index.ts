export type ImageKey = string;

export type ServiceSlug =
  | 'kitchen-solutions' | 'bespoke-wardrobes' | 'interior-design' | 'glazing-solutions'
  | 'modern-shutters' | 'garage-roofing' | 'construction' | 'storage-solutions';

export type ProjectCategory = 'Kitchens' | 'Wardrobes' | 'Interiors' | 'Glazing' | 'Construction' | 'Other Projects';

export interface Faq { question: string; answer: string }

export interface Service {
  slug: ServiceSlug;
  title: string;
  short: string;
  intro: string;
  description: string[];
  benefits: { title: string; text: string }[];
  image: ImageKey;
  gallery: ImageKey[];
  category: ProjectCategory;
  faqs: Faq[];
}

export interface Project {
  slug: string;
  title: string;
  category: ProjectCategory;
  service: ServiceSlug;
  summary: string;
  brief: string;
  approach: string;
  features: string[];
  image: ImageKey;
  gallery: ImageKey[];
  video?: { src: string; poster: string };
  /** true = demonstration content using stock imagery. Set to false only for real, completed work. */
  isSample: boolean;
}

export type GalleryItem =
  | { type: 'image'; image: ImageKey; caption: string }
  | { type: 'video'; src: string; poster: string; caption: string };

export interface ProcessStep { title: string; short: string; detail: string; youGet: string; image: ImageKey }
export interface Testimonial { quote: string; name: string; context: string; isPlaceholder: boolean }
