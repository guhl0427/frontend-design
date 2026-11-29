import type { StyleItem, StyleSpec } from '@/types';
import { composeStylePrompt } from './prompt';

/**
 * 把 StyleSpec 定型为可消费的 StyleItem：注入由 tokens + prose 生成的提示词。
 * 提示词是产物，不是数据源 —— 改 tokens 或 prose，提示词自动跟着变。
 */
export function finalizeSpec(spec: StyleSpec): StyleItem {
  return {
    ...spec,
    prompt: composeStylePrompt(spec),
  };
}
