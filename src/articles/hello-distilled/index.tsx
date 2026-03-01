import { ArticleHeader } from '@/components/ArticleHeader';
import { metadata } from './metadata';
import { SineWaveViz } from './components/SineWaveViz';
import styles from './hello-distilled.module.css';

export default function HelloDistilled() {
  return (
    <article className={styles.article}>
      <ArticleHeader metadata={metadata} />

      <p>
        Welcome to <strong>Distilled</strong> — a collection of interactive
        visual explanations. This first article demonstrates how D3.js and React
        can work together to create explorable visualizations.
      </p>

      <h2>Interactive Sine Wave</h2>

      <p>
        Use the sliders below to adjust the frequency and amplitude of the sine
        wave. The visualization re-renders in real time as you change the
        parameters.
      </p>

      <SineWaveViz />

      <p>
        The wave is described by the function{' '}
        <code>y = A &middot; sin(&omega; &middot; x)</code>, where{' '}
        <strong>A</strong> is the amplitude and <strong>&omega;</strong> is the
        angular frequency.
      </p>
    </article>
  );
}
