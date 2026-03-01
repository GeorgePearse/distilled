import { useRef, useEffect } from 'react';
import { select, type Selection } from 'd3-selection';

export function useD3<E extends SVGSVGElement | HTMLDivElement>(
  renderFn: (selection: Selection<E, unknown, null, undefined>) => void,
  deps: React.DependencyList,
) {
  const ref = useRef<E>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const selection = select<E, unknown>(el);
    selection.selectAll('*').remove();
    renderFn(selection);
  }, deps); // eslint-disable-line react-hooks/exhaustive-deps

  return ref;
}
