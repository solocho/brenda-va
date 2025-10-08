// FIX: Import `ReactNode` to resolve the "Cannot find namespace 'JSX'" error.
import type { ReactNode } from 'react';

export interface Service {
  icon: ReactNode;
  title: string;
  description: string;
}

export interface Testimonial {
  quote: string;
  name: string;
  title: string;
  avatar: string;
}

export interface TimelineEvent {
    year: string;
    title: string;
    description: string;
}

export interface Message {
  sender: 'user' | 'ai';
  text: string;
}

// FIX: Add BlogPost interface for use in BlogPage and BlogPostPage.
export interface BlogPost {
  slug: string;
  title: string;
  category: string;
  image: string;
  excerpt: string;
  content: string;
}