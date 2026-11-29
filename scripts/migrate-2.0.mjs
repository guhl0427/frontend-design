/**
 * 2.0 数据迁移：把 1.x 的 styles.ts 拆成 tokens + layout + prose，
 * 并生成新的 src/data/styles.ts（提示词在运行时由 tokens + prose 生成）。
 *
 * 运行：node scripts/migrate-2.0.mjs
 * 幂等保护：检测到首条已有 prompt 字段即终止（说明已迁移过）。
 */
import { build } from 'esbuild';
import { pathToFileURL } from 'node:url';
import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const tmpDir = path.join(root, '.tmp-migrate');
const migrationDir = path.join(root, 'scripts/migration');
fs.mkdirSync(tmpDir, { recursive: true });
fs.mkdirSync(migrationDir, { recursive: true });

await build({
  entryPoints: [path.join(root, 'src/data/styles.ts'), path.join(root, 'src/data/archetypes.ts')],
  outdir: tmpDir,
  bundle: true,
  format: 'esm',
  logLevel: 'silent',
});

const { STYLES, CATEGORIES } = await import(pathToFileURL(path.join(tmpDir, 'styles.js')).href);
const { ARCHETYPES, resolveLayout } = await import(pathToFileURL(path.join(tmpDir, 'archetypes.js')).href);

if (!STYLES[0] || STYLES[0].prompt === undefined) {
  console.error('数据看起来已经迁移过（首条没有 prompt 字段），终止。');
  process.exit(1);
}

/* ------------------------------ 版式映射 ------------------------------ */
/** 参数顺序：density / alignment / columns / heroScale / ornament / asymmetry / media */
const LAYOUT_MAP = {
  'corporate-professional': ['classic'],
  'corporate-memphis': ['classic', { ornament: 1, asymmetry: 4 }],

  'swiss-international': ['editorial', { density: 'airy', columns: 12, heroScale: 'tall', ornament: 0, asymmetry: 2, media: 'none' }],
  'editorial-minimal': ['editorial', { density: 'airy', columns: 2, ornament: 0, asymmetry: 3, media: 'none' }],
  'japanese-zen': ['editorial', { density: 'airy', alignment: 'center', columns: 2, heroScale: 'compact', ornament: 1, asymmetry: 2, media: 'none' }],
  newsprint: ['editorial', { density: 'compact', columns: 3, ornament: 1, asymmetry: 4, media: 'none' }],
  guochao: ['editorial', { density: 'airy', alignment: 'center', columns: 2, heroScale: 'compact', ornament: 2, asymmetry: 3, media: 'none' }],
  'dark-luxury': ['editorial', { density: 'airy', alignment: 'center', columns: 2, heroScale: 'tall', ornament: 1, asymmetry: 2, media: 'none' }],
  'dark-academia': ['editorial', { density: 'regular', columns: 2, ornament: 1, asymmetry: 3, media: 'none' }],

  artdeco: ['poster', { density: 'airy', alignment: 'center', columns: 1, heroScale: 'full', ornament: 3, asymmetry: 2, media: 'poster' }],
  bauhaus: ['poster', { density: 'airy', alignment: 'left', columns: 1, heroScale: 'full', ornament: 3, asymmetry: 6, media: 'poster' }],
  'pixel-art': ['poster', { density: 'compact', alignment: 'center', columns: 1, heroScale: 'full', ornament: 1, asymmetry: 2, media: 'poster' }],
  risograph: ['poster', { density: 'regular', alignment: 'left', columns: 1, heroScale: 'tall', ornament: 3, asymmetry: 7, media: 'poster' }],

  'data-dashboard': ['dashboard', { density: 'compact', columns: 12, heroScale: 'compact', ornament: 0, asymmetry: 2, media: 'chart' }],
  'fluent-2': ['dashboard', { density: 'regular', columns: 12, heroScale: 'compact', ornament: 0, asymmetry: 2, media: 'chart' }],

  'terminal-cli': ['terminal', { density: 'compact', columns: 1, heroScale: 'compact', ornament: 1, asymmetry: 1, media: 'terminal' }],

  'bento-grid': ['bento', { density: 'regular', columns: 6, heroScale: 'tall', ornament: 1, asymmetry: 5, media: 'panel' }],
  glassmorphism: ['stage', { density: 'airy', alignment: 'center', columns: 3, heroScale: 'tall', ornament: 1, asymmetry: 3, media: 'panel' }],
  'm3-expressive': ['bento', { density: 'regular', columns: 6, heroScale: 'tall', ornament: 1, asymmetry: 4, media: 'panel' }],
  claymorphism: ['bento', { density: 'airy', columns: 6, heroScale: 'standard', ornament: 1, asymmetry: 4, media: 'panel' }],
  neumorphism: ['bento', { density: 'compact', columns: 6, heroScale: 'standard', ornament: 0, asymmetry: 2, media: 'panel' }],

  vaporwave: ['stage', { density: 'airy', alignment: 'center', columns: 3, heroScale: 'full', ornament: 2, asymmetry: 4, media: 'poster' }],
  cyberpunk: ['stage', { density: 'compact', alignment: 'left', columns: 3, heroScale: 'full', ornament: 2, asymmetry: 6, media: 'poster' }],
  'aurora-mesh': ['stage', { density: 'airy', alignment: 'center', columns: 3, heroScale: 'tall', ornament: 1, asymmetry: 3, media: 'panel' }],
  'liquid-glass': ['stage', { density: 'airy', alignment: 'center', columns: 3, heroScale: 'full', ornament: 1, asymmetry: 3, media: 'panel' }],
  'frutiger-aero': ['stage', { density: 'regular', alignment: 'center', columns: 3, heroScale: 'tall', ornament: 2, asymmetry: 5, media: 'panel' }],
  solarpunk: ['stage', { density: 'regular', alignment: 'left', columns: 3, heroScale: 'tall', ornament: 1, asymmetry: 5, media: 'panel' }],

  blueprint: ['spec', { density: 'compact', columns: 12, heroScale: 'compact', ornament: 2, asymmetry: 2, media: 'blueprint' }],
  'cassette-futurism': ['spec', { density: 'compact', columns: 12, heroScale: 'compact', ornament: 2, asymmetry: 3, media: 'blueprint' }],

  'neo-brutalism': ['playground', { density: 'compact', heroScale: 'standard', ornament: 2, asymmetry: 8, media: 'poster' }],
  'playful-geometric': ['playground', { density: 'regular', alignment: 'center', heroScale: 'standard', ornament: 3, asymmetry: 6, media: 'panel' }],
  maximalism: ['playground', { density: 'compact', heroScale: 'tall', ornament: 3, asymmetry: 10, media: 'poster' }],
  memphis: ['playground', { density: 'regular', alignment: 'center', heroScale: 'standard', ornament: 3, asymmetry: 9, media: 'poster' }],
  'hand-drawn': ['playground', { density: 'airy', heroScale: 'standard', ornament: 3, asymmetry: 7, media: 'poster' }],
  y2k: ['playground', { density: 'regular', alignment: 'center', heroScale: 'tall', ornament: 2, asymmetry: 9, media: 'panel' }],
};

const missing = STYLES.map((s) => s.id).filter((id) => !LAYOUT_MAP[id]);
const extra = Object.keys(LAYOUT_MAP).filter((id) => !STYLES.some((s) => s.id === id));
if (missing.length || extra.length) {
  console.error('版式映射与数据不一致：', { missing, extra });
  process.exit(1);
}

/* ------------------------------ 工具 ------------------------------ */
const SECTIONS = ['角色定位', '设计理念', '字体方案', 'HSL 色板', '间距与圆角', '组件规则', '反模式禁令'];

function splitSections(prompt) {
  const out = {};
  let current = null;
  for (const line of prompt.replace(/\r\n/g, '\n').split('\n')) {
    const m = line.match(/^#{1,2}\s+(.+)$/);
    if (m) {
      current = m[1].trim();
      out[current] = [];
      continue;
    }
    if (current) out[current].push(line);
  }
  return out;
}

function bodyLines(lines) {
  if (!lines) return [];
  const trimmed = [...lines];
  while (trimmed.length && trimmed[0].trim() === '') trimmed.shift();
  while (trimmed.length && trimmed[trimmed.length - 1].trim() === '') trimmed.pop();
  return trimmed.filter((line) => line.trim() !== '');
}

const COLOR_RE = /hsla?\([^)]*\)|rgba?\([^)]*\)|#[0-9a-fA-F]{3,8}/g;
const norm = (s) => s.replace(/[\s,]+/g, '').toLowerCase();

function extraColorsOf(colorNotes, palette) {
  const known = new Set(Object.values(palette).map(norm));
  const extras = [];
  for (const line of colorNotes) {
    for (const raw of line.match(COLOR_RE) ?? []) {
      if (!known.has(norm(raw)) && !extras.some((x) => norm(x) === norm(raw))) extras.push(raw);
    }
  }
  return extras;
}

const SPACING_BY_DENSITY = {
  airy: { section: '80px', card: '28px', gap: '20px', unit: 4 },
  regular: { section: '64px', card: '24px', gap: '16px', unit: 4 },
  compact: { section: '48px', card: '16px', gap: '12px', unit: 4 },
};

const HEADING_RATIO = {
  classic: '1.6',
  editorial: '1.7',
  poster: '1.8',
  dashboard: '1.4',
  terminal: '1.3',
  bento: '1.5',
  stage: '1.6',
  spec: '1.4',
  playground: '1.7',
};

function bodyLineHeightOf(prompt) {
  const m = prompt.match(/行高\s*([\d.]+)/);
  return m ? m[1] : '1.6';
}

/* ------------------------------ 迁移 ------------------------------ */
fs.writeFileSync(
  path.join(migrationDir, 'legacy-prompts.v1.json'),
  JSON.stringify(Object.fromEntries(STYLES.map((s) => [s.id, s.prompt])), null, 2) + '\n',
);

const specs = [];
const report = [];
const droppedAll = {};

for (const s of STYLES) {
  const sections = splitSections(s.prompt);
  for (const name of SECTIONS) {
    if (!sections[name]) {
      console.error(`${s.id}: 缺少章节「${name}」，终止`);
      process.exit(1);
    }
  }

  const [archetype, overrides] = LAYOUT_MAP[s.id];
  const layout = resolveLayout(archetype, overrides);

  const typeBody = bodyLines(sections['字体方案']);
  const dropped = typeBody.filter((line) => /^[-*]\s*(标题|正文)\s*[：:]/.test(line.trim()));
  const typeNotes = typeBody.filter((line) => !dropped.includes(line));

  const colorNotes = bodyLines(sections['HSL 色板']);
  const spacingNotes = bodyLines(sections['间距与圆角']);

  const palette = s.preview.palette;
  const tokens = {
    ...s.preview,
    backgroundImage: s.preview.backgroundImage,
    spacing: SPACING_BY_DENSITY[layout.density],
    type: {
      bodyLineHeight: bodyLineHeightOf(s.prompt),
      headingRatio: HEADING_RATIO[archetype],
    },
  };

  specs.push({
    id: s.id,
    nameZh: s.nameZh,
    nameEn: s.nameEn,
    category: s.category,
    tags: s.tags,
    summary: s.summary,
    tokens,
    layout,
    prose: {
      role: bodyLines(sections['角色定位']).join('\n'),
      concept: bodyLines(sections['设计理念']).join('\n'),
      components: bodyLines(sections['组件规则']).join('\n'),
      bans: bodyLines(sections['反模式禁令']).join('\n'),
      typeNotes,
      colorNotes,
      spacingNotes,
      extraColors: extraColorsOf(colorNotes, palette),
    },
  });

  droppedAll[s.id] = dropped.map((line) => ({
    line,
    reason: '结构化「标题 / 正文」行，由 tokens 生成器重写',
  }));

  report.push({ id: s.id, archetype, before: s.prompt.replace(/\s/g, '').length, dropped: dropped.length });
}

/* ------------------------------ 输出 TS ------------------------------ */
function lit(value) {
  if (value === undefined) return 'undefined';
  if (!value.includes('\n') && !value.includes('`')) return JSON.stringify(value);
  return '`' + value.replace(/\\/g, '\\\\').replace(/`/g, '\\`').replace(/\$\{/g, '\\${') + '`';
}

function arr(values) {
  if (!values || values.length === 0) return '[]';
  return '[\n' + values.map((v) => `        ${lit(v)},`).join('\n') + '\n      ]';
}

const entries = specs.map((s) => {
  const t = s.tokens;
  const pal = t.palette;
  return `  {
    id: ${lit(s.id)},
    nameZh: ${lit(s.nameZh)},
    nameEn: ${lit(s.nameEn)},
    category: ${lit(s.category)},
    tags: [${s.tags.map(lit).join(', ')}],
    summary: ${lit(s.summary)},
    tokens: {
      palette: {
        bg: ${lit(pal.bg)},
        surface: ${lit(pal.surface)},
        text: ${lit(pal.text)},
        textMuted: ${lit(pal.textMuted)},
        accent: ${lit(pal.accent)},
        accentText: ${lit(pal.accentText)},
        border: ${lit(pal.border)},
        shadowColor: ${lit(pal.shadowColor)},
      },
      headingFont: ${lit(t.headingFont)},
      bodyFont: ${lit(t.bodyFont)},
      radius: ${lit(t.radius)},
      borderWidth: ${lit(t.borderWidth)},
      shadow: ${lit(t.shadow)},
      titleWeight: ${t.titleWeight},
      titleLetterSpacing: ${lit(t.titleLetterSpacing)},
      uppercaseTitle: ${t.uppercaseTitle},
      buttonVariant: ${lit(t.buttonVariant)},
      cardVariant: ${lit(t.cardVariant)},${t.backgroundImage ? `\n      backgroundImage: ${lit(t.backgroundImage)},` : ''}
      spacing: { section: ${lit(t.spacing.section)}, card: ${lit(t.spacing.card)}, gap: ${lit(t.spacing.gap)}, unit: ${t.spacing.unit} },
      type: { bodyLineHeight: ${lit(t.type.bodyLineHeight)}, headingRatio: ${lit(t.type.headingRatio)} },
    },
    layout: {
      archetype: ${lit(s.layout.archetype)},
      density: ${lit(s.layout.density)},
      alignment: ${lit(s.layout.alignment)},
      columns: ${s.layout.columns},
      heroScale: ${lit(s.layout.heroScale)},
      ornament: ${s.layout.ornament},
      asymmetry: ${s.layout.asymmetry},
      media: ${lit(s.layout.media)},
    },
    prose: {
      role: ${lit(s.prose.role)},
      concept: ${lit(s.prose.concept)},
      components: ${lit(s.prose.components)},
      bans: ${lit(s.prose.bans)},
      typeNotes: ${arr(s.prose.typeNotes)},
      colorNotes: ${arr(s.prose.colorNotes)},
      spacingNotes: ${arr(s.prose.spacingNotes)},
      extraColors: ${arr(s.prose.extraColors)},
    },
  },`;
});

const outFile = `import type { StyleCategory, StyleSpec } from '@/types';
import { finalizeSpec } from './finalize';

/** 全部分类（固定顺序，供筛选 chip 使用） */
export const CATEGORIES: StyleCategory[] = [${CATEGORIES.map(lit).join(', ')}];

/**
 * 35 条风格的规格数据。
 * tokens 是视觉唯一真相，layout 决定版式原型，prose 是手写语义；
 * prompt 由 finalizeSpec 在模块初始化时生成，不再手写。
 * 本文件由 scripts/migrate-2.0.mjs 从 1.x 数据机械迁移而成，改动请直接编辑条目。
 */
export const SPECS: StyleSpec[] = [
${entries.join('\n')}
];

export const STYLES = SPECS.map(finalizeSpec);
`;

fs.writeFileSync(path.join(root, 'src/data/styles.ts'), outFile);

/* ------------------------------ 报告 ------------------------------ */
fs.writeFileSync(path.join(migrationDir, 'dropped-lines.json'), JSON.stringify(droppedAll, null, 2) + '\n');

const lines = [
  '# 2.0 数据迁移报告',
  '',
  `- 条目数：${specs.length}`,
  `- 生成文件：\`src/data/styles.ts\`（勿手改结构，改条目内容可以）`,
  `- 原文快照：\`scripts/migration/legacy-prompts.v1.json\``,
  `- 被丢弃的行：\`scripts/migration/dropped-lines.json\`（应只包含结构化的「标题 / 正文」行）`,
  '',
  '| id | archetype | 原文去空白 | 丢弃行 |',
  '|---|---|---:|---:|',
  ...report.map((r) => `| \`${r.id}\` | ${r.archetype} | ${r.before} | ${r.dropped} |`),
  '',
  '## 版式分布',
  '',
  ...Object.entries(
    report.reduce((acc, r) => {
      acc[r.archetype] = (acc[r.archetype] ?? 0) + 1;
      return acc;
    }, {}),
  ).map(([k, v]) => `- ${k}: ${v}`),
  '',
];

fs.writeFileSync(path.join(migrationDir, 'report.md'), lines.join('\n'));
fs.rmSync(tmpDir, { recursive: true, force: true });

console.log(`迁移完成：${specs.length} 条`);
console.log(`版式分布：${JSON.stringify(report.reduce((a, r) => ((a[r.archetype] = (a[r.archetype] ?? 0) + 1), a), {}))}`);
console.log(`报告：scripts/migration/report.md`);
