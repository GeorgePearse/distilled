import { useState } from 'react';
import { scaleLinear } from 'd3-scale';
import { line } from 'd3-shape';
import { axisBottom, axisLeft } from 'd3-axis';
import { select } from 'd3-selection';
import { range } from 'd3-array';
import { useD3 } from '@/hooks/useD3';
import styles from './SineWaveViz.module.css';

const WIDTH = 700;
const HEIGHT = 300;
const MARGIN = { top: 20, right: 20, bottom: 40, left: 50 };

export function SineWaveViz() {
  const [frequency, setFrequency] = useState(1);
  const [amplitude, setAmplitude] = useState(1);

  const ref = useD3<SVGSVGElement>(
    (svg) => {
      const innerW = WIDTH - MARGIN.left - MARGIN.right;
      const innerH = HEIGHT - MARGIN.top - MARGIN.bottom;

      const x = scaleLinear().domain([0, 2 * Math.PI]).range([0, innerW]);
      const y = scaleLinear().domain([-2, 2]).range([innerH, 0]);

      const g = svg
        .attr('viewBox', `0 0 ${WIDTH} ${HEIGHT}`)
        .append('g')
        .attr('transform', `translate(${MARGIN.left},${MARGIN.top})`);

      g.append('g')
        .attr('transform', `translate(0,${innerH})`)
        .call(axisBottom(x).ticks(6));

      g.append('g').call(axisLeft(y).ticks(5));

      const data = range(0, 2 * Math.PI, 0.01).map((t) => ({
        x: t,
        y: amplitude * Math.sin(frequency * t),
      }));

      const lineFn = line<{ x: number; y: number }>()
        .x((d) => x(d.x))
        .y((d) => y(d.y));

      g.append('path')
        .datum(data)
        .attr('fill', 'none')
        .attr('stroke', '#d35400')
        .attr('stroke-width', 2.5)
        .attr('d', lineFn);
    },
    [frequency, amplitude],
  );

  return (
    <div className={styles.container}>
      <div className={styles.controls}>
        <label className={styles.control}>
          Frequency: {frequency.toFixed(1)}
          <input
            type="range"
            min={0.5}
            max={5}
            step={0.1}
            value={frequency}
            onChange={(e) => setFrequency(Number(e.target.value))}
          />
        </label>
        <label className={styles.control}>
          Amplitude: {amplitude.toFixed(1)}
          <input
            type="range"
            min={0.1}
            max={2}
            step={0.1}
            value={amplitude}
            onChange={(e) => setAmplitude(Number(e.target.value))}
          />
        </label>
      </div>
      <svg ref={ref} className={styles.svg} />
    </div>
  );
}
