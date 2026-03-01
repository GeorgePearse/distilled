import { lazy } from 'react';
import type { ArticleEntry } from '@/types';
import { metadata as helloDistilled } from './hello-distilled/metadata';

export const articles: ArticleEntry[] = [
  {
    metadata: helloDistilled,
    component: lazy(() => import('./hello-distilled/index')),
  },
];
