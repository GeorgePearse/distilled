import type { ArticleMetadata } from '@/types';
import styles from './ArticleHeader.module.css';

interface Props {
  metadata: ArticleMetadata;
}

export function ArticleHeader({ metadata }: Props) {
  return (
    <header className={styles.header}>
      <h1 className={styles.title}>{metadata.title}</h1>
      <p className={styles.description}>{metadata.description}</p>
      <div className={styles.meta}>
        <span>{metadata.authors.join(', ')}</span>
        <span>&middot;</span>
        <span>{metadata.date}</span>
      </div>
    </header>
  );
}
