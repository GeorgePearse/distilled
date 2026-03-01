import { Suspense } from 'react';
import { useParams, Navigate } from 'react-router-dom';
import { articles } from '@/articles/registry';

export function ArticlePage() {
  const { slug } = useParams<{ slug: string }>();
  const entry = articles.find((a) => a.metadata.slug === slug);

  if (!entry) {
    return <Navigate to="/" replace />;
  }

  const Article = entry.component;

  return (
    <Suspense fallback={<p>Loading...</p>}>
      <Article />
    </Suspense>
  );
}
