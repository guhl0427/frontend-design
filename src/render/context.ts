import type { CSSProperties } from 'react';
import type { StyleLayout, StyleTokens } from '@/types';
import { stylePanel, stylePrimaryButton, styleSecondaryButton } from '@/components/stylePrimitives';
import type { RenderContext, RenderMode } from './types';

/** 把 tokens 预计算成渲染上下文；undefined 的 backgroundImage 不参与样式 */
export function createRenderContext(
  tokens: StyleTokens,
  layout: StyleLayout,
  mode: RenderMode,
): RenderContext {
  const palette = tokens.palette;
  const radius = tokens.radius;
  const borderWidth = tokens.borderWidth === '0px' ? '1px' : tokens.borderWidth;

  return {
    tokens,
    layout,
    palette,
    space: tokens.spacing,
    mode,
    radius,
    borderWidth,
    headingStyle: {
      fontFamily: tokens.headingFont,
      fontWeight: tokens.titleWeight,
      letterSpacing: tokens.titleLetterSpacing,
      color: palette.text,
    },
    primary: {
      ...stylePrimaryButton(tokens.buttonVariant, palette, radius, borderWidth),
      display: 'inline-block',
    },
    secondary: {
      ...styleSecondaryButton(tokens.buttonVariant, palette, radius, borderWidth),
      display: 'inline-block',
    },
    panel: (opts) => {
      const base: CSSProperties = { ...stylePanel(tokens.cardVariant, tokens) };
      /* 缩略图会同时存在几十个：去掉 backdrop-filter，避免滚动掉帧 */
      if (mode === 'thumb') {
        delete base.backdropFilter;
        delete base.WebkitBackdropFilter;
      }
      if (opts?.padding) base.padding = opts.padding;
      return base;
    },
  };
}
