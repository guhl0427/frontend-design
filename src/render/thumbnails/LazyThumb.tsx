import { useEffect, useRef, useState, type JSX } from 'react';
import type { StyleSpec } from '@/types';
import ThumbFrame from './ThumbFrame';

interface LazyThumbProps {
  spec: StyleSpec;
}

/**
 * 懒挂载的缩略图：进入视口前只渲染一块同色占位，
 * 避免 35 个整页 DOM 在首屏同时构建。
 */
export default function LazyThumb({ spec }: LazyThumbProps): JSX.Element {
  const ref = useRef<HTMLDivElement>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || ready) return;
    if (typeof IntersectionObserver === 'undefined') {
      setReady(true);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setReady(true);
          observer.disconnect();
        }
      },
      { rootMargin: '400px' },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [ready]);

  if (ready) return <ThumbFrame spec={spec} />;

  return (
    <div
      ref={ref}
      aria-hidden="true"
      data-thumb
      data-thumb-archetype={spec.layout.archetype}
      data-thumb-state="placeholder"
      style={{
        aspectRatio: '1200 / 560',
        overflow: 'hidden',
        backgroundColor: spec.tokens.palette.bg,
        backgroundImage: spec.tokens.backgroundImage,
        color: spec.tokens.palette.text,
        fontFamily: spec.tokens.bodyFont,
      }}
    />
  );
}
