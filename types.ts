import { LucideIcon } from 'lucide-react';

export interface Project {
  id: string;
  title: string;
  category: string;
  // stats removed, fetched automatically
  orientation?: 'horizontal' | 'vertical';
  videoUrl: string;
}

export interface Service {
  id: string;
  title: string;
  description: string;
  icon: LucideIcon;
  features: string[];
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  content: string;
  avatarUrl: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface GrowthFactor {
  id: string;
  title: string;
  description: string;
  icon: LucideIcon;
}

export interface Creator {
  id: string;
  name: string;
  followers: string;
  imageUrl: string;
  url: string; 
}

export interface LegalSection {
  title: string;
  content: string;
}

export interface LegalPolicy {
  lastUpdated: string;
  intro: string;
  sections: LegalSection[];
}