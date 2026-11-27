export interface Milestone {
  id: string;
  month: number;
  monthLabel: string;
  title: string;
  date: string;
  highlight: string;
  caption: string;
  image: string;
  aspectRatio?: 'square' | 'portrait' | 'landscape';
}

export interface GalleryPhoto {
  id: string;
  title: string;
  caption: string;
  date: string;
  category: 'Cute Smiles' | 'Family Moments' | 'Little Adventures' | 'Special Days';
  image: string;
  favorite?: boolean;
}

export interface VideoMemory {
  id: string;
  title: string;
  subtitle: string;
  date: string;
  videoSrc: string; // URL or local path
  posterSrc: string;
  duration?: string;
  description: string;
}

export interface FamilyMemberMemory {
  id: string;
  name: string;
  relation: string;
  quote: string;
  image: string;
}

export interface SiteConfig {
  babyName: string;
  title: string;
  subtitle: string;
  birthDate: string;
  birthdayDate: string;
  heroImage: string;
  heroNote: string;
}
