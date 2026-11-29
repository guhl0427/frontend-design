import { useLayoutEffect, useRef, useState, type JSX } from 'react';
import type { StyleSpec } from '@/types';
import StylePage from '@/render/StylePage';

/** 缩略画布的固定设计宽度，与详情页的 1200px 内容宽度一致 */
const CANVAS_WIDTH = 1200;
/** 首屏裁切高度：1200 × 750 = 16:10，能容下导航 + 主视觉 */
const CANVAS_HEIGHT = 560;

interface ThumbFrameProps {
  spec: StyleSpec;
}

/**
 * 卡片缩略图：把 1200×750 的页面首屏做几何缩放塞进卡片。
 * 只缩放、不重排版 —— 缩略图与详情页样张是同一个组件、同一份 tokens。
 */
export default function ThumbFrame({ spec }: ThumbFrameProps): JSX.Element {
  const ref = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(0.35);

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    const update = () => {
      const width = el.clientWidth;
      if (width > 0) setScale(width / CANVAS_WIDTH);
    };
    update();
    const observer = new ResizeObserver(update);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      aria-hidden="true"
      data-thumb
      data-thumb-archetype={spec.layout.archetype}
      data-thumb-state="ready"
      style={{
        aspectRatio: `${CANVAS_WIDTH} / ${CANVAS_HEIGHT}`,
        overflow: 'hidden',
        backgroundColor: spec.tokens.palette.bg,
        backgroundImage: spec.tokens.backgroundImage,
        color: spec.tokens.palette.text,
        fontFamily: spec.tokens.bodyFont,
      }}
    >
      <div
        style={{
          width: `${CANVAS_WIDTH}px`,
          height: `${CANVAS_HEIGHT}px`,
          transform: `scale(${scale})`,
          transformOrigin: 'top left',
        }}
      >
        <StylePage spec={spec} mode="thumb" />
      </div>
    </div>
  );
}
