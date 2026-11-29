import type { CSSProperties, JSX, ReactNode } from 'react';
import type { SectionKind } from '@/types';

interface SectionProps {
  /** 段落类型，供结构签名断言使用 */
  kind: SectionKind;
  className?: string;
  style?: CSSProperties;
  children: ReactNode;
}

/** 样张的顶层段落：唯一的职责是给每个段落挂上稳定锚点 */
export default function Section({ kind, className, style, children }: SectionProps): JSX.Element {
  return (
    <div data-showcase-section={kind} className={className} style={style}>
      {children}
    </div>
  );
}
