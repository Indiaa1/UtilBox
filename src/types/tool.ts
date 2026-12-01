import React from 'react';

export type CategorySlug = 'text-tools' | 'creator-tools' | 'calculators';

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
  shortTitle: string;
  category: CategorySlug;
  description: string;
  keywords: string[];
  popular?: boolean;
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
