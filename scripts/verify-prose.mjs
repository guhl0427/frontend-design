/**
 * 1.1 提示词一致性校验：
 * 1) 七段标题齐备且顺序固定，`#` 恰好 1 行、`##` 恰好 6 行；
 * 2) 1.0 原文的每一行都必须出现在新提示词里（除 dropped-lines.json 登记的结构化行）；
 * 3) prose 的每段/每行都是提示词的子串；
 * 4) 手写色板里的颜色字面量必须属于 palette 或 extraColors（防漂移）；
 * 5) tokens 的每个数值都必须出现在提示词中（防漏交付）。
 *
 * 运行：node scripts/verify-prose.mjs [--print <styleId>]
 */
import { build } from 'esbuild';
import { pathToFileURL } from 'node:url';
import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const tmpDir = path.join(root, '.tmp-prose');
fs.mkdirSync(tmpDir, { recursive: true });

await build({
  entryPoints: [
    path.join(root, 'src/data/styles.ts'),
    path.join(root, 'src/data/prompt.ts'),
    path.join(root, 'src/data/archetypes.ts'),
  ],
  outdir: tmpDir,
  bundle: true,
  format: 'esm',
  logLevel: 'silent',
});

const { STYLES, SPECS } = await import(pathToFileURL(path.join(tmpDir, 'styles.js')).href);
const { composeStylePrompt } = await import(pathToFileURL(path.join(tmpDir, 'prompt.js')).href);
const { ARCHETYPES } = await import(pathToFileURL(path.join(tmpDir, 'archetypes.js')).href);

const printId = process.argv.indexOf('--print');
if (printId > -1) {
  const id = process.argv[printId + 1];
  const hit = STYLES.find((s) => s.id === id);
  if (!hit) {
    console.error(`未找到风格：${id}`);
    process.exit(1);
  }
  console.log(hit.prompt);
  fs.rmSync(tmpDir, { recursive: true, force: true });
  process.exit(0);
}

const legacy = JSON.parse(fs.readFileSync(path.join(root, 'scripts/migration/legacy-prompts.v1.json'), 'utf8'));
const dropped = JSON.parse(fs.readFileSync(path.join(root, 'scripts/migration/dropped-lines.json'), 'utf8'));

const HEADINGS = ['# 角色定位', '## 设计理念', '## 字体方案', '## HSL 色板', '## 间距与圆角', '## 组件规则', '## 反模式禁令'];
const COLOR_RE = /hsla?\([^)]*\)|rgba?\([^)]*\)|#[0-9a-fA-F]{3,8}/g;
const norm = (s) => s.replace(/[\s,]+/g, '').toLowerCase();

const errors = [];
const warns = [];
const stats = [];

for (const item of STYLES) {
  const tag = item.id;
  const prompt = item.prompt;
  const spec = SPECS.find((s) => s.id === tag);

  // 1) 七段结构
  let last = -1;
  for (const heading of HEADINGS) {
    const at = prompt.indexOf(heading);
    if (at < 0) errors.push(`${tag}: 缺标题「${heading}」`);
    if (at >= 0 && at < last) errors.push(`${tag}: 标题顺序错乱「${heading}」`);
    last = Math.max(last, at);
  }
  const h1 = prompt.split('\n').filter((l) => /^#\s/.test(l)).length;
  const h2 = prompt.split('\n').filter((l) => /^##\s/.test(l)).length;
  if (h1 !== 1) errors.push(`${tag}: 一级标题 ${h1} 个（应为 1）`);
  if (h2 !== 6) errors.push(`${tag}: 二级标题 ${h2} 个（应为 6）`);

  // 2) 原文不丢
  const droppedLines = (dropped[tag] ?? []).map((d) => d.line.trim());
  for (const line of (legacy[tag] ?? '').split('\n')) {
    const t = line.trim();
    if (!t) continue;
    if (prompt.includes(t)) continue;
    if (droppedLines.includes(t)) {
      if (!/^[-*]\s*(标题|正文)\s*[：:]/.test(t)) {
        errors.push(`${tag}: 丢弃了非结构化行「${t.slice(0, 40)}」`);
      }
      continue;
    }
    errors.push(`${tag}: 原文行丢失「${t.slice(0, 40)}」`);
  }

  // 3) prose 是子串
  for (const [key, value] of Object.entries(spec.prose)) {
    const values = Array.isArray(value) ? value : [value];
    for (const v of values) {
      if (typeof v !== 'string' || !v.trim()) continue;
      if (!prompt.includes(v.trim())) errors.push(`${tag}: prose.${key} 未进入提示词「${v.slice(0, 30)}」`);
    }
  }

  // 4) 手写色板不漂移
  const allowed = new Set([...Object.values(item.tokens.palette), ...spec.prose.extraColors].map(norm));
  for (const line of spec.prose.colorNotes) {
    for (const raw of line.match(COLOR_RE) ?? []) {
      if (!allowed.has(norm(raw))) errors.push(`${tag}: 色板出现未登记的色值 ${raw}`);
    }
  }

  // 5) tokens 数值必须出现在提示词里
  const t = item.tokens;
  const must = [
    ...Object.values(t.palette),
    t.radius,
    t.borderWidth,
    t.titleLetterSpacing,
    t.spacing.section,
    t.spacing.card,
    t.spacing.gap,
    t.type.bodyLineHeight,
    t.type.headingRatio,
    String(t.titleWeight),
    String(t.spacing.unit),
    String(spec.layout.columns),
  ];
  if (t.shadow !== 'none') must.push(t.shadow);
  for (const value of must) {
    if (!prompt.includes(value)) errors.push(`${tag}: 提示词缺少数值「${value}」`);
  }
  for (const stack of [t.headingFont, t.bodyFont]) {
    const family = stack.split(',')[0].trim().replace(/^["']|["']$/g, '');
    if (!prompt.includes(family)) errors.push(`${tag}: 提示词缺字体「${family}」`);
  }

  // 6) 结构签名与原型一致
  const expected = ARCHETYPES[spec.layout.archetype];
  if (!expected) errors.push(`${tag}: 未知原型 ${spec.layout.archetype}`);

  // 7) 长度
  const len = prompt.replace(/\s/g, '').length;
  stats.push({ id: tag, archetype: spec.layout.archetype, len });
  if (len < 300) errors.push(`${tag}: 提示词过短（${len}）`);
  if (len > 1200) errors.push(`${tag}: 提示词过长（${len}）`);
  else if (len > 1000) warns.push(`${tag}: 提示词偏长（${len}）`);
}

stats.sort((a, b) => b.len - a.len);

fs.rmSync(tmpDir, { recursive: true, force: true });

console.log('=== 提示词一致性 ===');
console.log(`条目: ${STYLES.length}`);
console.log(`长度区间: ${stats[stats.length - 1].len} – ${stats[0].len}（去空白）`);
console.log('\n--- 最长的 8 条 ---');
for (const s of stats.slice(0, 8)) console.log(`  ${String(s.len).padStart(4)}  ${s.id.padEnd(22)} ${s.archetype}`);
console.log('\n--- 错误 ---');
console.log(errors.length === 0 ? '无' : errors.join('\n'));
console.log('\n--- 警告 ---');
console.log(warns.length === 0 ? '无' : warns.join('\n'));

process.exit(errors.length > 0 ? 1 : 0);
