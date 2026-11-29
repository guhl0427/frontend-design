import type { JSX } from 'react';
import Section from '@/render/primitives/Section';
import type { ArchetypeProps } from '@/render/types';

const CARDS = [
  { title: '透镜', body: '背景透过玻璃仍然可读，靠边缘高光说明这一层存在。' },
  { title: '层次', body: '内容层永远实心，玻璃只用在导航、控件与浮层。' },
  { title: '克制', body: '一个屏幕最多两层玻璃，第三层就退化成噪声。' },
];

const STATS = [
  { value: '2px', label: '模糊半径' },
  { value: '3', label: '玻璃层上限' },
  { value: '4.5:1', label: '最低对比度' },
];

/**
 * stage：玻璃 / 渐变 / 未来 / 沉浸。
 * 背景图层占主导，内容浮在半透明面板上；没有实体卡片与粗描边。
 */
export default function StagePage({ spec, ctx, mode }: ArchetypeProps): JSX.Element {
  const p = ctx.palette;
  const thumb = mode === 'thumb';
  const title = ctx.tokens.uppercaseTitle ? spec.nameEn.toUpperCase() : spec.nameEn;

  return (
    <>
      <Section kind="floatingNav" className="px-5 pt-5">
        <div
          className="mx-auto flex max-w-[720px] flex-wrap items-center justify-between gap-2"
          style={{ ...ctx.panel({ padding: '8px 10px 8px 14px' }), borderRadius: '999px' }}
        >
          <span style={{ ...ctx.headingStyle, fontSize: '12.5px' }}>{title}</span>
          <span className="flex items-center gap-4" style={{ fontSize: '11px', color: p.textMuted }}>
            <span>概览</span>
            <span>材质</span>
            <span>规范</span>
            <span style={ctx.primary}>进入</span>
          </span>
        </div>
      </Section>

      <Section kind="stageHero" className="px-6 py-12 text-center @3xl:py-16">
        <span
          style={{
            display: 'inline-block',
            padding: '4px 10px',
            fontSize: '9.5px',
            letterSpacing: '0.18em',
            textTransform: 'uppercase',
            color: p.accentText,
            backgroundColor: p.accent,
            borderRadius: '999px',
          }}
        >
          {spec.category} · {spec.tags[0] ?? 'material'}
        </span>
        <div
          style={{
            ...ctx.headingStyle,
            margin: '16px auto 0',
            maxWidth: '18ch',
            fontSize: '8cqw',
            lineHeight: 1.02,
            textTransform: ctx.tokens.uppercaseTitle ? 'uppercase' : 'none',
          }}
        >
          {title}
        </div>
        <p style={{ margin: '14px auto 0', maxWidth: '46ch', fontSize: '13px', lineHeight: 1.8, color: p.textMuted }}>
          {spec.summary}
        </p>
        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
          <span style={ctx.primary}>开始使用</span>
          <span style={ctx.secondary}>查看材质</span>
        </div>
      </Section>

      {!thumb && (
        <>
          <Section kind="glassCards" className="px-6 pb-8 @3xl:px-10">
            <div className="grid gap-3" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 200px), 1fr))' }}>
              {CARDS.map((card) => (
                <div key={card.title} style={ctx.panel({ padding: '16px 18px' })}>
                  <div style={{ ...ctx.headingStyle, fontSize: '14px' }}>{card.title}</div>
                  <p style={{ margin: '6px 0 0', fontSize: '11.5px', lineHeight: 1.75, color: p.textMuted }}>{card.body}</p>
                </div>
              ))}
            </div>
          </Section>

          <Section kind="statStrip" className="px-6 pb-8 @3xl:px-10">
            <div
              className="grid gap-3"
              style={{
                ...ctx.panel({ padding: '14px 18px' }),
                gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 140px), 1fr))',
              }}
            >
              {STATS.map((stat) => (
                <div key={stat.label}>
                  <div style={{ ...ctx.headingStyle, fontSize: '19px' }}>{stat.value}</div>
                  <div style={{ marginTop: '3px', fontSize: '10.5px', color: p.textMuted }}>{stat.label}</div>
                </div>
              ))}
            </div>
          </Section>

          <Section kind="cta" className="px-6 pb-12 @3xl:px-10">
            <div
              className="flex flex-wrap items-center justify-between gap-4"
              style={ctx.panel({ padding: '20px 22px' })}
            >
              <div style={{ ...ctx.headingStyle, fontSize: '17px' }}>把这套材质写进你的项目</div>
              <span style={ctx.primary}>复制提示词</span>
            </div>
          </Section>

          <Section
            kind="footer"
            className="flex flex-wrap items-center justify-between gap-2 px-6 py-5 @3xl:px-10"
            style={{ borderTop: `1px solid ${p.border}`, fontSize: '10.5px', color: p.textMuted }}
          >
            <span>{spec.nameEn} · {spec.category}</span>
            <span>Style Gallery · 2026</span>
          </Section>
        </>
      )}
    </>
  );
}
