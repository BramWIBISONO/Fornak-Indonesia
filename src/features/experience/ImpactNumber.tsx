import { useEffect, useRef, useState } from 'react';
import { useLocale } from '../language';

export function ImpactNumber({ value }: { value: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const locale = useLocale();
  const format = (n: number) => n.toLocaleString(locale === 'id' ? 'id-ID' : 'en-US') + (value.endsWith('+') ? '+' : '');
  const total = Number(value.replace(/\D/g, ''));
  const [count, setCount] = useState(total);
  useEffect(() => {
    if (!ref.current || matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) return;
    let frame = 0;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      const start = performance.now();
      function update(now: number) {
        const t = Math.min(1, (now - start) / 750);
        setCount(Math.round(total * (1 - (1-t)**3)));
        if (t < 1) frame = requestAnimationFrame(update);
      }
      frame = requestAnimationFrame(update);
    });
    observer.observe(ref.current);
    return () => { observer.disconnect(); cancelAnimationFrame(frame); };
  }, [total]);
  return <span ref={ref}><span aria-hidden="true">{format(count)}</span><span className="sr-only">{format(total)}</span></span>;
}
