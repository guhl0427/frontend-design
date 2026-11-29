import type { CSSProperties } from 'react';
import type { StyleLayout, StylePalette, StyleSpacing, StyleSpec, StyleTokens } from '@/types';

/** 渲染尺度：page = 详情页整页样张；thumb = 画廊卡片首屏缩略 */
export type RenderMode = 'page' | 'thumb';

/**
 * 渲染上下文：把 tokens 预计算成组件要用的 CSS 片段。
 * 每种原型只读它，不自己算圆角/描边/按钮样式，避免各原型各写一套。
 */
export interface RenderContext {
  tokens: StyleTokens;
  layout: StyleLayout;
  palette: StylePalette;
  space: StyleSpacing;
  mode: RenderMode;
  /** 原始圆角（可多值） */
  radius: string;
  /** 0px 统一按 1px 渲染（保留边框可见性，与 1.0 一致） */
  borderWidth: string;
  headingStyle: CSSProperties;
  primary: CSSProperties;
  secondary: CSSProperties;
  panel: (opts?: { padding?: string }) => CSSProperties;
}

/** 所有版式原型的统一 props */
export interface ArchetypeProps {
  spec: StyleSpec;
  ctx: RenderContext;
  mode: RenderMode;
}
