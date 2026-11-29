/**
 * 数据校验：tokens 完整性 + layout 合法性 + prose 完整性 + 提示词结构 + 对比度 + 字体引用
 * 运行：node scripts/verify-styles.mjs
 */
import { build } from 'esbuild';
import { pathToFileURL } from 'node:url';
import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const tmpDir = path.join(root, '.tmp-styles');
fs.mkdirSync(tmpDir, { recursive: true });

await build({
  entryPoints: [path.join(root, 'src/data/styles.ts'), path.join(root, 'src/data/archetypes.ts')],
  outdir: tmpDir,
  bundle: true,
  format: 'esm',
  logLevel: 'silent',
});

const { STYLES, CATEGORIES } = await import(pathToFileURL(path.join(tmpDir, 'styles.js')).href);
const { ARCHETYPES } = await import(pathToFileURL(path.join(tmpDir, 'archetypes.js')).href);

const errors = [];
const warns = [];
const PALETTE_KEYS = [
  'bg', 'surface', 'text', 'textMuted', 'accent', 'accentText', 'border', 'shadowColor',
];
const TOKENS_KEYS = [
  'palette', 'headingFont', 'bodyFont', 'radius', 'borderWidth', 'shadow',
  'titleWeight', 'titleLetterSpacing', 'uppercaseTitle', 'buttonVariant', 'cardVariant',
  'spacing', 'type',
];
const BUTTON_VARIANTS = ['solid', 'outline', 'hard', 'glass', 'gradient', 'terminal', 'pixel', 'clay', 'liquid', 'riso'];
const CARD_VARIANTS = ['flat', 'hard', 'glass', 'inset', 'outline', 'pixel', 'sketch', 'acrylic', 'clay', 'liquid', 'riso'];
const SECTIONS = ['# 角色定位', '## 设计理念', '## 字体方案', '## HSL 色板', '## 间距与圆角', '## 组件规则', '## 反模式禁令'];
const DENSITIES = ['airy', 'regular', 'compact'];
const ALIGNMENTS = ['left', 'center', 'split'];
const COLUMNS = [1, 2, 3, 4, 6, 12];
const HERO_SCALES = ['compact', 'standard', 'tall', 'full'];
const ORNAMENTS = [0, 1, 2, 3];
const MEDIA = ['none', 'panel', 'chart', 'terminal', 'poster', 'blueprint'];
const BG_FUNCTIONS = ['linear-gradient(', 'radial-gradient(', 'repeating-linear-gradient('];

// ---------- 1. 数据完整性 ----------
const ids = new Set();
for (const s of STYLES) {
  const tag = `${s.id || '?'}`;
  if (!s.id) errors.push(`${tag}: 缺 id`);
  if (ids.has(s.id)) errors.push(`${tag}: id 重复`);
  ids.add(s.id);
  for (const key of ['nameZh', 'nameEn', 'category', 'summary', 'prompt']) {
    if (!s[key] || String(s[key]).trim() === '') errors.push(`${tag}: ${key} 为空`);
  }
  if (!CATEGORIES.includes(s.category)) errors.push(`${tag}: category「${s.category}」不在 CATEGORIES 中`);
  if (!Array.isArray(s.tags) || s.tags.length === 0) errors.push(`${tag}: tags 为空`);

  // tokens
  for (const key of TOKENS_KEYS) {
    if (s.tokens[key] === undefined || s.tokens[key] === '') errors.push(`${tag}: tokens.${key} 缺失`);
  }
  for (const key of PALETTE_KEYS) {
    if (!s.tokens.palette[key]) errors.push(`${tag}: palette.${key} 缺失`);
  }
  if (!BUTTON_VARIANTS.includes(s.tokens.buttonVariant)) errors.push(`${tag}: 未知 buttonVariant ${s.tokens.buttonVariant}`);
  if (!CARD_VARIANTS.includes(s.tokens.cardVariant)) errors.push(`${tag}: 未知 cardVariant ${s.tokens.cardVariant}`);

  // spacing / type
  const sp = s.tokens.spacing ?? {};
  for (const key of ['section', 'card', 'gap']) {
    if (!/^\d+px$/.test(sp[key] ?? '')) errors.push(`${tag}: spacing.${key} 不是 px 值（${sp[key]}）`);
  }
  if (![4, 6, 8].includes(sp.unit)) errors.push(`${tag}: spacing.unit 只能是 4 / 6 / 8`);
  const ty = s.tokens.type ?? {};
  for (const key of ['bodyLineHeight', 'headingRatio']) {
    if (!/^\d(\.\d+)?$/.test(ty[key] ?? '')) errors.push(`${tag}: type.${key} 不是数值（${ty[key]}）`);
  }

  // backgroundImage（1.0 从未校验过）
  if (s.tokens.backgroundImage !== undefined) {
    const bg = s.tokens.backgroundImage;
    if (!BG_FUNCTIONS.some((fn) => bg.startsWith(fn))) {
      errors.push(`${tag}: backgroundImage 只允许 gradient（${bg.slice(0, 30)}…）`);
    }
    if (bg.includes('url(') || bg.includes('javascript:')) errors.push(`${tag}: backgroundImage 含禁用内容`);
    if (bg.length > 800) errors.push(`${tag}: backgroundImage 过长（${bg.length}）`);
    if ((bg.match(/\(/g) ?? []).length !== (bg.match(/\)/g) ?? []).length) {
      errors.push(`${tag}: backgroundImage 括号不配平`);
    }
  }

  // layout
  const l = s.layout ?? {};
  const def = ARCHETYPES[l.archetype];
  if (!def) errors.push(`${tag}: 未知原型 ${l.archetype}`);
  if (!DENSITIES.includes(l.density)) errors.push(`${tag}: density 非法（${l.density}）`);
  if (!ALIGNMENTS.includes(l.alignment)) errors.push(`${tag}: alignment 非法（${l.alignment}）`);
  if (!COLUMNS.includes(l.columns)) errors.push(`${tag}: columns 非法（${l.columns}）`);
  if (!HERO_SCALES.includes(l.heroScale)) errors.push(`${tag}: heroScale 非法（${l.heroScale}）`);
  if (!ORNAMENTS.includes(l.ornament)) errors.push(`${tag}: ornament 非法（${l.ornament}）`);
  if (!MEDIA.includes(l.media)) errors.push(`${tag}: media 非法（${l.media}）`);
  if (!Number.isInteger(l.asymmetry) || l.asymmetry < 0 || l.asymmetry > 10) {
    errors.push(`${tag}: asymmetry 必须是 0–10 整数（${l.asymmetry}）`);
  }

  // prose
  for (const key of ['role', 'concept', 'components', 'bans']) {
    if (!s.prose?.[key] || !String(s.prose[key]).trim()) errors.push(`${tag}: prose.${key} 为空`);
  }
  for (const key of ['typeNotes', 'colorNotes', 'spacingNotes', 'extraColors']) {
    if (!Array.isArray(s.prose?.[key])) errors.push(`${tag}: prose.${key} 必须是数组`);
  }
  for (const key of ['typeNotes', 'colorNotes', 'spacingNotes']) {
    for (const line of s.prose?.[key] ?? []) {
      if (/^#{1,2}\s/.test(line.trim())) errors.push(`${tag}: prose.${key} 含标题行`);
    }
  }
  if (/TODO|占位|待补充/.test(JSON.stringify(s.prose))) errors.push(`${tag}: prose 含占位符`);

  // 提示词结构与体量
  let lastAt = -1;
  for (const sec of SECTIONS) {
    const at = s.prompt.indexOf(sec);
    if (at < 0) errors.push(`${tag}: 提示词缺章节「${sec}」`);
    if (at >= 0 && at < lastAt) errors.push(`${tag}: 提示词章节顺序错乱「${sec}」`);
    lastAt = Math.max(lastAt, at);
  }
  const h1 = s.prompt.split('\n').filter((line) => /^#\s/.test(line)).length;
  const h2 = s.prompt.split('\n').filter((line) => /^##\s/.test(line)).length;
  if (h1 !== 1) errors.push(`${tag}: 一级标题 ${h1} 个（应为 1）`);
  if (h2 !== 6) errors.push(`${tag}: 二级标题 ${h2} 个（应为 6）`);
  const len = s.prompt.replace(/\s/g, '').length;
  if (len < 300) errors.push(`${tag}: 提示词过短（${len}）`);
  if (len > 1200) errors.push(`${tag}: 提示词过长（${len}）`);
  else if (len > 1000) warns.push(`${tag}: 提示词偏长（${len}）`);
  if (/TODO|占位|待补充/.test(s.prompt)) errors.push(`${tag}: 提示词含占位符`);
}

// ---------- 2. 字体真实性（必须出现在 index.html 的 Google Fonts 链接中）----------
const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
const fontFamilies = html
  .match(/family=[^&"]+/g)
  ?.map((f) => decodeURIComponent(f.replace('family=', '').split(':')[0]).replace(/\+/g, ' ')) ?? [];
const referenced = new Set();
for (const s of STYLES) {
  for (const f of [s.tokens.headingFont, s.tokens.bodyFont]) {
    for (const part of f.split(',')) {
      const name = part.trim().replace(/^["']|["']$/g, '');
      if (name === 'sans-serif' || name === 'serif' || name === 'monospace' || name === 'cursive') continue;
      referenced.add(name);
    }
  }
}
for (const name of referenced) {
  const ok = fontFamilies.some((f) => f.toLowerCase() === name.toLowerCase());
  if (!ok) errors.push(`字体「${name}」未在 index.html 的 Google Fonts 中引入`);
}

// ---------- 3. 可访问性对比度（text / textMuted 对 bg 与 surface；accentText 对 accent）----------
function parseColor(c) {
  let m = c.match(/^hsl\(\s*([\d.]+)\s+([\d.]+)%\s+([\d.]+)%\s*\)$/);
  if (m) return { h: +m[1], s: +m[2] / 100, l: +m[3] / 100, a: 1 };
  m = c.match(/^hsla\(\s*([\d.]+)\s+([\d.]+)%\s+([\d.]+)%\s*\/\s*([\d.]+)\s*\)$/);
  if (m) return { h: +m[1], s: +m[2] / 100, l: +m[3] / 100, a: +m[4] };
  m = c.match(/^rgba?\(\s*([\d.]+)[,\s]+([\d.]+)[,\s]+([\d.]+)(?:[,\s/]+([\d.]+))?\s*\)$/);
  if (m) return { r: +m[1], g: +m[2], b: +m[3], a: m[4] === undefined ? 1 : +m[4], direct: true };
  return null;
}
function hslToRgb({ h, s, l }) {
  const c = (1 - Math.abs(2 * l - 1)) * s;
  const hp = (((h % 360) + 360) % 360) / 60;
  const x = c * (1 - Math.abs((hp % 2) - 1));
  const t = hp < 1 ? [c, x, 0] : hp < 2 ? [x, c, 0] : hp < 3 ? [0, c, x]
    : hp < 4 ? [0, x, c] : hp < 5 ? [x, 0, c] : [c, 0, x];
  const m = l - c / 2;
  return t.map((v) => Math.round((v + m) * 255));
}
function toRgb(c) {
  const p = parseColor(c);
  if (!p) return null;
  if (p.direct) return [p.r, p.g, p.b];
  return hslToRgb(p);
}
/** 前景（可能半透明）叠加在背景上的实际颜色 */
function composite(fg, bg, alpha) {
  if (alpha >= 1) return fg;
  return fg.map((v, i) => Math.round(v * alpha + bg[i] * (1 - alpha)));
}
function alphaOf(c) {
  const p = parseColor(c);
  return p ? p.a : 1;
}
function luminance([r, g, b]) {
  const f = (v) => {
    const s = v / 255;
    return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
  };
  return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b);
}
function contrast(fgRgb, bgRgb) {
  const l1 = luminance(fgRgb);
  const l2 = luminance(bgRgb);
  const [hi, lo] = l1 > l2 ? [l1, l2] : [l2, l1];
  return (hi + 0.05) / (lo + 0.05);
}

const contrastRows = [];
for (const s of STYLES) {
  const p = s.tokens.palette;
  const bgRgb = toRgb(p.bg);
  const surfaceRgb = toRgb(p.surface) ? composite(toRgb(p.surface), bgRgb, alphaOf(p.surface)) : bgRgb;
  for (const [label, color, base] of [
    ['text', p.text, surfaceRgb],
    ['textMuted', p.textMuted, surfaceRgb],
  ]) {
    const rgb = toRgb(color);
    if (!rgb) { warns.push(`${s.id}: ${label} 颜色无法解析（${color}）`); continue; }
    const eff = composite(rgb, base, alphaOf(color));
    const c1 = contrast(eff, surfaceRgb);
    const c2 = contrast(eff, bgRgb);
    const worst = Math.min(c1, c2);
    contrastRows.push({ id: s.id, label, onSurface: +c1.toFixed(2), onBg: +c2.toFixed(2) });
    if (worst < 4.5) {
      warns.push(`${s.id}: ${label} 最低对比度 ${worst.toFixed(2)}:1 < 4.5:1（onSurface ${c1.toFixed(2)} / onBg ${c2.toFixed(2)}）`);
    }
  }
  // CTA 前景 / 强调色：只做警告，不混进正文对比度表
  const accentRgb = toRgb(p.accent);
  const accentTextRgb = toRgb(p.accentText);
  if (accentRgb && accentTextRgb) {
    const ratio = contrast(composite(accentTextRgb, accentRgb, alphaOf(p.accentText)), accentRgb);
    if (ratio < 4.5) warns.push(`${s.id}: accentText 对 accent 的对比度 ${ratio.toFixed(2)}:1 < 4.5:1`);
  }
}

// ---------- 4. 分类与原型分布 ----------
const dist = {};
for (const s of STYLES) dist[s.category] = (dist[s.category] || 0) + 1;
const archetypes = {};
for (const s of STYLES) archetypes[s.layout.archetype] = (archetypes[s.layout.archetype] || 0) + 1;

fs.rmSync(tmpDir, { recursive: true, force: true });

console.log('=== 校验结果 ===');
console.log(`风格总数: ${STYLES.length}`);
console.log(`分类: ${CATEGORIES.join(' / ')}`);
console.log('分类分布:', JSON.stringify(dist, null, 0));
console.log('原型分布:', JSON.stringify(archetypes, null, 0));
console.log(`引用字体族: ${[...referenced].length} 个，全部已在 index.html 引入: ${!errors.some((e) => e.includes('未在 index.html'))}`);
console.log('\n--- 对比度明细（onSurface / onBg）---');
for (const r of contrastRows) {
  const flag = Math.min(r.onSurface, r.onBg) >= 4.5 ? 'OK  ' : 'WARN';
  console.log(`${flag} ${r.id.padEnd(20)} ${r.label.padEnd(10)} ${String(r.onSurface).padStart(6)} / ${String(r.onBg).padStart(6)}`);
}
console.log('\n--- 错误 ---');
console.log(errors.length === 0 ? '无' : errors.join('\n'));
console.log('\n--- 警告 ---');
console.log(warns.length === 0 ? '无' : warns.join('\n'));

process.exit(errors.length > 0 ? 1 : 0);
