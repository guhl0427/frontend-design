import type { JSX } from 'react';
import type { StyleSpec } from '@/types';
import ClassicPage from './archetypes/classic/ClassicPage';
import { createRenderContext } from './context';
import { FALLBACK_ARCHETYPE, REGISTRY } from './registry';
import type { RenderMode } from './types';

interface StylePageProps {
  spec: StyleSpec;
  /** page = 详情页整页样张；thumb = 卡片首屏缩略 */
  mode?: RenderMode;
}

/**
 * 样张分派器：按 `spec.layout.archetype` 选版式原型。
 *
 * 两条不可破坏的约定：
 * 1. 只有 page 模式才挂 `role="img"` 与 `data-showcase*` —— 缩略图挂在画廊卡片里，
 *    不能让 `document.querySelector('[data-showcase]')` 抓到卡片。
 * 2. 根节点负责底色 / 背景图层 / 正文字体 / 裁切，各原型只管段落内容。
 */
export default function StylePage({ spec, mode = 'page' }: StylePageProps): JSX.Element {
  const ctx = createRenderContext(spec.tokens, spec.layout, mode);
  const Archetype = REGISTRY[spec.layout.archetype] ?? REGISTRY[FALLBACK_ARCHETYPE] ?? ClassicPage;
  const isPage = mode === 'page';

  return (
    <div
      {...(isPage
        ? {
            role: 'img',
            'aria-label': `「${spec.nameZh}」完整页面风格展示：${spec.layout.archetype} 版式，由该风格的色板、字体与组件规则纯 CSS 渲染。`,
            'data-showcase': '',
            'data-showcase-style': spec.id,
            'data-showcase-layout': spec.layout.archetype,
            'data-showcase-mode': 'page',
          }
        : {
            'data-showcase-mode': 'thumb',
            'data-thumb-page': '',
          })}
      style={{
        backgroundColor: spec.tokens.palette.bg,
        backgroundImage: spec.tokens.backgroundImage,
        color: spec.tokens.palette.text,
        fontFamily: spec.tokens.bodyFont,
        overflow: 'hidden',
        /* 样张内部一律用容器查询排版：卡片缩略图（1200 画布）与详情框共用同一套断点 */
        containerType: 'inline-size',
      }}
    >
      <Archetype spec={spec} ctx={ctx} mode={mode} />
    </div>
  );
}
