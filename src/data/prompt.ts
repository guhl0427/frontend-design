import type { StylePalette, StyleProse, StyleSpec, StyleTokens } from '@/types';

/** 提示词里使用的字体名：取字体栈的第一个族，去掉引号 */
export function primaryFamily(stack: string): string {
  return stack.split(',')[0].trim().replace(/^["']|["']$/g, '');
}

const PALETTE_LABELS: Array<{ key: keyof StylePalette; label: string }> = [
  { key: 'bg', label: '背景' },
  { key: 'surface', label: '表面' },
  { key: 'text', label: '正文' },
  { key: 'textMuted', label: '次级文字' },
  { key: 'accent', label: '强调' },
  { key: 'accentText', label: '强调前景' },
  { key: 'border', label: '边框' },
  { key: 'shadowColor', label: '阴影' },
];

const ALIGNMENT_LABEL: Record<StyleSpec['layout']['alignment'], string> = {
  left: '左对齐',
  center: '居中',
  split: '左右分栏',
};

const DENSITY_LABEL: Record<StyleSpec['layout']['density'], string> = {
  airy: '留白优先',
  regular: '常规密度',
  compact: '高密度',
};

/** 把 backgroundImage 归纳成一句人话，不把整段 CSS 塞进提示词 */
function describeBackground(image: string | undefined): string | null {
  if (!image) return null;
  const parts: string[] = [];
  if (image.includes('repeating-linear-gradient')) parts.push('重复条纹 / 网格纹理');
  if (image.includes('radial-gradient')) parts.push('径向光晕');
  if (image.includes('linear-gradient') && !image.includes('repeating-linear-gradient')) {
    parts.push('线性渐变');
  }
  const desc = parts.length > 0 ? parts.join(' + ') : '装饰图层';
  return `- 背景图层：${desc}，叠在页面背景色之上，不额外引入位图`;
}

function bullets(lines: string[]): string {
  return lines
    .map((line) => line.trim())
    .filter((line) => line.length > 0)
    .join('\n');
}

function trimBody(text: string): string {
  return text.replace(/^\n+/, '').replace(/\s+$/, '');
}

/** 只在手写段落没有覆盖该数值时补一行，避免同一句话出现两次 */
function supplementMissing(tokens: StyleTokens, prose: StyleProse): string {
  const notes = prose.spacingNotes.join('\n');
  const missing: string[] = [];
  if (!notes.includes(tokens.radius)) missing.push(`圆角 ${tokens.radius}`);
  if (!notes.includes(tokens.borderWidth)) missing.push(`描边 ${tokens.borderWidth}`);
  if (tokens.shadow !== 'none' && !notes.includes(tokens.shadow)) {
    missing.push(`阴影 ${tokens.shadow}`);
  }
  return missing.length > 0 ? `- ${missing.join('；')}` : '';
}

/**
 * 半生成提示词：数值段由 tokens 派生，理念 / 组件 / 禁令保留手写原文。
 * 输出恒为 1 个一级标题 + 6 个二级标题，顺序固定（对比视图与导出依赖这一点）。
 */
export function composeStylePrompt(spec: StyleSpec): string {
  const { tokens, prose, layout } = spec;
  const p = tokens.palette;
  const heading = primaryFamily(tokens.headingFont);
  const body = primaryFamily(tokens.bodyFont);

  const role =
    trimBody(prose.role) ||
    `你是精通 ${spec.nameEn}（${spec.nameZh}）的前端设计工程师，输出可直接落地的样式规范。`;

  const typeLines = [
    `- 标题：${heading}，字重 ${tokens.titleWeight}，字距 ${tokens.titleLetterSpacing}${
      tokens.uppercaseTitle ? '，全大写' : ''
    }，字号不小于正文的 ${tokens.type.headingRatio} 倍`,
    `- 正文：${body} 400 / 600，行高 ${tokens.type.bodyLineHeight}`,
    bullets(prose.typeNotes),
  ]
    .filter(Boolean)
    .join('\n');

  const missingColors = PALETTE_LABELS.filter(({ key }) => !prose.colorNotes.join('\n').includes(p[key])).map(
    ({ key, label }) => `${label} ${p[key]}`,
  );
  const colorLines = [
    missingColors.length > 0 ? `- 补充色值：${missingColors.join('；')}` : '',
    describeBackground(tokens.backgroundImage) ?? '',
    bullets(prose.colorNotes),
  ]
    .filter(Boolean)
    .join('\n');

  const spacingLines = [
    `- 间距刻度：区块 ${tokens.spacing.section} / 卡片内边距 ${tokens.spacing.card} / 网格 ${tokens.spacing.gap}，以 ${tokens.spacing.unit}px 为基准`,
    `- 版面：${layout.columns} 列网格，主视觉 ${layout.heroScale}，${ALIGNMENT_LABEL[layout.alignment]}，${DENSITY_LABEL[layout.density]}`,
    supplementMissing(tokens, prose),
    bullets(prose.spacingNotes),
  ]
    .filter(Boolean)
    .join('\n');

  return [
    '# 角色定位',
    role,
    '',
    '## 设计理念',
    trimBody(prose.concept),
    '',
    '## 字体方案',
    typeLines,
    '',
    '## HSL 色板',
    colorLines,
    '',
    '## 间距与圆角',
    spacingLines,
    '',
    '## 组件规则',
    trimBody(prose.components),
    '',
    '## 反模式禁令',
    trimBody(prose.bans),
    '',
  ].join('\n');
}
