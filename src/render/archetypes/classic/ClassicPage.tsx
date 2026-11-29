import type { CSSProperties, JSX } from 'react';
import type { StylePalette } from '@/types';
import Section from '@/render/primitives/Section';
import type { ArchetypeProps } from '@/render/types';
import { BAR_HEIGHTS, BAR_LABELS, FEATURES, GLYPHS, HERO_CHECKS, NAV_LINKS, STATS } from './copy';

/** 特性卡片的图标位：用几何形而非图标字体，避免引入额外字体 */
function glyphStyle(kind: (typeof GLYPHS)[number], p: StylePalette, radius: string): CSSProperties {
  const base: CSSProperties = {
    display: 'block',
    width: '16px',
    height: '16px',
    backgroundColor: p.accent,
    borderRadius: radius,
  };
  if (kind === 'circle') return { ...base, borderRadius: '999px' };
  if (kind === 'diamond') return { ...base, borderRadius: '2px', transform: 'rotate(45deg)' };
  return base;
}

/**
 * classic：通用 SaaS / 企业官网版式。
 * 逐行复刻 1.x 的 StyleShowcase，保证 2.0 迁移期详情页视觉零变化。
 */
export default function ClassicPage({ spec, ctx, mode }: ArchetypeProps): JSX.Element {
  const cfg = ctx.tokens;
  const p = ctx.palette;
  const radius = ctx.radius;
  const headingStyle = ctx.headingStyle;
  const title = cfg.uppercaseTitle ? spec.nameEn.toUpperCase() : spec.nameEn;
  const thumb = mode === 'thumb';

  return (
    <>
      <Section
        kind="nav"
        className="flex flex-wrap items-center justify-between gap-3 px-5 py-4 @2xl:px-8"
        style={{ borderBottom: `1px solid ${p.border}` }}
      >
        <div className="flex items-center gap-2.5">
          <span
            aria-hidden="true"
            className="grid place-items-center"
            style={{
              width: '22px',
              height: '22px',
              flex: '0 0 auto',
              backgroundColor: p.accent,
              color: p.accentText,
              borderRadius: radius === '0px' ? '0px' : '999px',
              fontSize: '11px',
              fontWeight: 700,
            }}
          >
            {spec.nameZh.slice(0, 1)}
          </span>
          <span
            style={{
              ...headingStyle,
              fontSize: '15px',
              lineHeight: 1.2,
              textTransform: cfg.uppercaseTitle ? 'uppercase' : 'none',
            }}
          >
            {title}
          </span>
        </div>
        <div className="flex items-center gap-5">
          <div className="hidden items-center gap-5 @2xl:flex" style={{ fontSize: '12px', color: p.textMuted }}>
            {NAV_LINKS.map((link) => (
              <span key={link}>{link}</span>
            ))}
          </div>
          <span style={ctx.primary}>开始使用</span>
        </div>
      </Section>

      <Section kind="hero" className="grid gap-8 px-5 py-8 @2xl:px-8 @2xl:py-12 @3xl:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] @3xl:gap-10">
        <div className="min-w-0">
          <span
            style={{
              display: 'inline-block',
              fontSize: '9.5px',
              fontWeight: 600,
              letterSpacing: '0.16em',
              textTransform: 'uppercase',
              padding: '4px 9px',
              borderRadius: radius === '0px' ? '0px' : '999px',
              backgroundColor: p.accent,
              color: p.accentText,
            }}
          >
            {spec.category} · 风格样张
          </span>
          <div
            style={{
              ...headingStyle,
              marginTop: '16px',
              fontSize: 'clamp(26px, 3.4vw, 40px)',
              lineHeight: 1.08,
              textTransform: cfg.uppercaseTitle ? 'uppercase' : 'none',
            }}
          >
            {title}
          </div>
          <p style={{ margin: '14px 0 0', maxWidth: '46ch', fontSize: '13px', lineHeight: 1.8, color: p.textMuted }}>
            {spec.summary}
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <span style={ctx.primary}>立即开始</span>
            <span style={ctx.secondary}>查看规范</span>
          </div>
          <div className="mt-6 flex flex-wrap gap-x-5 gap-y-1.5" style={{ fontSize: '11px', color: p.textMuted }}>
            {HERO_CHECKS.map((check) => (
              <span key={check}>✓ {check}</span>
            ))}
          </div>
        </div>

        {/* 主视觉右侧：一张数据卡片，用真实的面板变体体现圆角 / 阴影 / 描边 */}
        <div className="min-w-0">
          <div style={ctx.panel({ padding: '16px 18px' })}>
            <div className="flex items-baseline justify-between gap-3">
              <span style={{ fontSize: '11px', letterSpacing: '0.08em', color: p.textMuted }}>本周访问</span>
              <span style={{ fontSize: '11px', fontWeight: 600, color: p.text }}>+18.2%</span>
            </div>
            <div style={{ ...headingStyle, marginTop: '8px', fontSize: '26px', lineHeight: 1 }}>24,806</div>
            <div className="mt-4 flex items-end gap-1.5" style={{ height: '62px' }} aria-hidden="true">
              {BAR_HEIGHTS.map((height, index) => (
                <span
                  key={BAR_LABELS[index]}
                  style={{
                    flex: '1 1 0',
                    height: `${height}%`,
                    backgroundColor: p.accent,
                    borderRadius: radius === '0px' ? '0px' : '2px',
                  }}
                />
              ))}
            </div>
            <div className="mt-2 flex gap-1.5" style={{ fontSize: '10px', color: p.textMuted }} aria-hidden="true">
              {BAR_LABELS.map((label) => (
                <span key={label} style={{ flex: '1 1 0', textAlign: 'center' }}>
                  {label}
                </span>
              ))}
            </div>
          </div>
          <div className="mt-3 flex flex-wrap items-center gap-x-2 gap-y-1" style={{ fontSize: '10.5px', color: p.textMuted }}>
            <span>圆角 {cfg.radius}</span>
            <span aria-hidden="true">·</span>
            <span>描边 {cfg.borderWidth}</span>
            <span aria-hidden="true">·</span>
            <span>字重 {cfg.titleWeight}</span>
          </div>
        </div>
      </Section>

      <Section
        kind="stats"
        className="grid grid-cols-1 @2xl:grid-cols-3"
        style={{ borderTop: `1px solid ${p.border}`, borderBottom: `1px solid ${p.border}` }}
      >
        {STATS.map((stat) => (
          <div
            key={stat.label}
            className="border-t border-solid px-5 py-4 first:border-t-0 @2xl:border-t-0 @2xl:border-l @2xl:px-8 @2xl:first:border-l-0"
            style={{ borderColor: p.border }}
          >
            <div style={{ ...headingStyle, fontSize: '19px', lineHeight: 1.2 }}>{stat.value}</div>
            <div style={{ marginTop: '4px', fontSize: '11px', color: p.textMuted }}>{stat.label}</div>
          </div>
        ))}
      </Section>

      {!thumb && (
        <>
      <Section kind="features" className="px-5 py-8 @2xl:px-8 @2xl:py-12">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <div style={{ ...headingStyle, fontSize: '18px', lineHeight: 1.3 }}>组件与规则</div>
          <span style={{ fontSize: '11px', color: p.textMuted }}>03 项</span>
        </div>
        <div className="mt-5 grid gap-3 @2xl:grid-cols-3">
          {FEATURES.map((feature, index) => (
            <div key={feature.title} style={ctx.panel({ padding: '16px' })}>
              <span aria-hidden="true" style={glyphStyle(GLYPHS[index], p, radius)} />
              <div style={{ ...headingStyle, marginTop: '12px', fontSize: '13px', lineHeight: 1.4 }}>{feature.title}</div>
              <p style={{ margin: '6px 0 0', fontSize: '11.5px', lineHeight: 1.7, color: p.textMuted }}>{feature.body}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section kind="cta" className="px-5 pb-8 @2xl:px-8 @2xl:pb-12">
        <div
          className="flex flex-wrap items-center justify-between gap-4"
          style={ctx.panel({ padding: '20px 22px' })}
        >
          <div className="min-w-0">
            <div style={{ ...headingStyle, fontSize: '17px', lineHeight: 1.35 }}>把这套风格写进你的项目</div>
            <p style={{ margin: '6px 0 0', fontSize: '12px', lineHeight: 1.7, color: p.textMuted }}>
              7 段提示词可直接粘贴至 Claude / Cursor / v0。
            </p>
          </div>
          <span style={ctx.primary}>复制提示词</span>
        </div>
      </Section>

      <Section
        kind="footer"
        className="flex flex-wrap items-center justify-between gap-2 px-5 py-4 @2xl:px-8"
        style={{ borderTop: `1px solid ${p.border}`, fontSize: '10.5px', color: p.textMuted }}
      >
        <span>
          {spec.nameEn} · {spec.category}
        </span>
        <span>Style Gallery · 2026</span>
      </Section>
        </>
      )}
    </>
  );
}
