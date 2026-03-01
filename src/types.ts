import type { ComponentType, LazyExoticComponent } from 'react';

export interface ArticleMetadata {
  slug: string;
  title: string;
  description: string;
  authors: string[];
  date: string;
}

export interface ArticleEntry {
  metadata: ArticleMetadata;
  component: LazyExoticComponent<ComponentType>;
}
