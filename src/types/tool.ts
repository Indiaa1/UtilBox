import React from 'react';
import { LucideProps } from 'lucide-react';

export type CategorySlug =
  | 'text-tools'
  | 'creator-tools'
  | 'calculators'
  | 'pdf-image-tools'
  | 'developer-tools';

export interface ToolExample {
  title: string;
  input: string;
  output: string;
  note?: string;
}

export interface ToolFAQ {
  question: string;
  answer: string;
}

export interface ToolDefinition {
  slug: string;
  name: string;
  h1: string;
  shortTitle: string;
  targetKeyword: string;
  seoTitle: string;
  metaTitle?: string;
  metaDescription?: string;
  category: CategorySlug;
  description: string;
  keywords: string[];
  popular?: boolean;
  featuredOnHome?: boolean;
  icon: React.ComponentType<LucideProps>;
  relatedSlugs: string[];
  howToUse: string[];
  examples: ToolExample[];
  faqs: ToolFAQ[];
  component: React.ComponentType;
}

export interface CategoryDefinition {
  slug: CategorySlug;
  name: string;
  shortName: string;
  headline: string;
  description: string;
  seoGuidanceTitle: string;
  seoGuidanceParagraphs: string[];
}
