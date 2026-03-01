import { Link } from 'react-router-dom';
import { articles } from '@/articles/registry';
import styles from './ArticleList.module.css';

export function ArticleList() {
  return (
    <div className={styles.list}>
      <h1 className={styles.heading}>Articles</h1>
      {articles.map(({ metadata }) => (
        <Link
          key={metadata.slug}
          to={`/articles/${metadata.slug}`}
          className={styles.card}
        >
          <h2 className={styles.title}>{metadata.title}</h2>
          <p className={styles.description}>{metadata.description}</p>
          <span className={styles.meta}>
            {metadata.authors.join(', ')} &middot; {metadata.date}
          </span>
        </Link>
      ))}
    </div>
  );
}
