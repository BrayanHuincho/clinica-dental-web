import type { ImageMetadata } from "astro";

export interface NavChild { label: string; href: string; text?: string }
export interface NavLink { label: string; href: string; children?: NavChild[] }

export interface Stat { value: number; suffix?: string; label: string }

export interface Treatment {
  slug: string;
  title: string;
  description: string;
  price: string;
  image: ImageMetadata;
  alt: string;
  /** Texto largo para la página de detalle */
  long: string;
  duration: string;
  sessions: string;
  includes: string[];
  faqs: Faq[];
}

export interface ProcessStep { title: string; text: string; image: ImageMetadata; alt: string }

export interface Doctor { name: string; role: string; license: string; photo: ImageMetadata }

export type GalleryCategory = "clinica" | "tecnologia" | "pacientes";
export interface GalleryItem {
  category: GalleryCategory;
  caption: string;
  image: ImageMetadata;
  size?: "big" | "tall";
}

export interface Review {
  quote: string;
  author: string;
  treatment: string;
  photo: ImageMetadata;
  variant?: "accent" | "dark";
}

export interface Plan {
  name: string;
  price: string;
  period?: string;
  features: string[];
  featured?: boolean;
  cta: string;
}

export interface Faq { question: string; answer: string }

export interface Shade { code: string; color: string }
