import type { JSX } from 'react';
import type { StylePalette } from '@/types';
import Section from '@/render/primitives/Section';
import type { ArchetypeProps } from '@/render/types';

const MANIFEST = [
  { no: '01', line: '标题就是主视觉，字号大到不需要插图。' },
  { no: '02', line: '一个强调色，三种字号，其余交给留白。' },
  { no: '03', line: '所有装饰必须是几何图形，不用纹理与拟物。' },
];

const AUTO_GRID = (min: string) => `repeat(auto-fit, minmax(min(100%, ${min}), 1fr))`;

function swatchList(p: StylePalette): Array<{ name: string; value: string }> {
  return [
    { name: '背景', value: p.bg },
    { name: '表面', value: p.surface },
    { name: '强调', value: p.accent },
    { name: '文字', value: p.text },
    { name: '边框', value: p.border },
    { name: '阴影', value: p.shadowColor },
  ];
}

/**
 * poster：海报 / 宣言 / 印刷标题。
 * 单栏巨字构图，靠字号与色块撑满首屏，没有导航与功能卡片。
 */
export default function PosterPage({ spec, ctx, mode }: ArchetypeProps): JSX.Element {
  const p = ctx.palette;
  const thumb = mode === 'thumb';
  const center = ctx.layout.alignment === 'center';
  const title = ctx.tokens.uppercaseTitle ? spec.nameEn.toUpperCase() : spec.nameEn;

  return (
    <>
      <Section
        kind="posterHero"
        className="px-6 py-12 @3xl:px-14 @3xl:py-20"
        style={{ textAlign: center ? 'center' : 'left' }}
      >
        <div
          className="flex flex-wrap items-center gap-3"
          style={{
            justifyContent: center ? 'center' : 'flex-start',
            fontSize: '10px',
            letterSpacing: '0.2em',
            textTransform: 'uppercase',
            color: p.textMuted,
          }}
        >
          <span
            aria-hidden="true"
            style={{ display: 'inline-block', width: '28px', height: '4px', backgroundColor: p.accent }}
          />
          <span>
            {spec.category} · {spec.tags[0] ?? '宣言'}
          </span>
        </div>

        <div
          style={{
            ...ctx.headingStyle,
            marginTop: '18px',
            fontSize: '13cqw',
            lineHeight: 0.88,
            textTransform: ctx.tokens.uppercaseTitle ? 'uppercase' : 'none',
            wordBreak: 'break-word',
          }}
        >
          {title}
        </div>

        <div
          style={{
            marginTop: '22px',
            display: 'flex',
            flexWrap: 'wrap',
            gap: '12px',
            alignItems: 'center',
            justifyContent: center ? 'center' : 'flex-start',
          }}
        >
          <span style={ctx.primary}>进入</span>
          <span style={{ fontSize: '13px', lineHeight: 1.7, color: p.textMuted, maxWidth: '42ch' }}>{spec.summary}</span>
        </div>

        <div
          style={{
            marginTop: '28px',
            paddingTop: '10px',
            borderTop: `1px solid ${p.border}`,
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            gap: '8px',
            fontSize: '10px',
            letterSpacing: '0.14em',
            textTransform: 'uppercase',
            color: p.textMuted,
          }}
        >
          <span>{spec.nameEn}</span>
          <span>MMXXVI</span>
        </div>
      </Section>

      <Section kind="manifest" className="px-6 pb-12 @3xl:px-14">
        <div className="grid gap-x-10 gap-y-4" style={{ gridTemplateColumns: AUTO_GRID('240px') }}>
          {MANIFEST.map((item) => (
            <div key={item.no} style={{ borderTop: `2px solid ${p.text}`, paddingTop: '10px' }}>
              <div style={{ fontSize: '10px', letterSpacing: '0.18em', color: p.accent }}>{item.no}</div>
              <div style={{ ...ctx.headingStyle, marginTop: '6px', fontSize: '16px', lineHeight: 1.45 }}>{item.line}</div>
            </div>
          ))}
        </div>
      </Section>

      {!thumb && (
        <>
          <Section kind="colorBlocks" className="px-6 pb-14 @3xl:px-14">
            <div className="grid gap-2" style={{ gridTemplateColumns: AUTO_GRID('140px') }}>
              {swatchList(p).map((s) => (
                <div key={s.name} style={{ border: `1px solid ${p.border}`, borderRadius: ctx.layout.ornament > 1 ? ctx.radius : '0px' }}>
                  <div aria-hidden="true" style={{ height: '56px', backgroundColor: s.value }} />
                  <div
                    style={{
                      padding: '8px 10px',
                      fontSize: '10.5px',
                      fontFamily: 'ui-monospace, SFMono-Regular, Menlo, monospace',
                      color: p.textMuted,
                      borderTop: `1px solid ${p.border}`,
                    }}
                  >
                    <div style={{ color: p.text }}>{s.name}</div>
                    <div>{s.value}</div>
                  </div>
                </div>
              ))}
            </div>
          </Section>

          <Section
            kind="footer"
            className="flex flex-wrap items-center justify-between gap-2 px-6 py-5 @3xl:px-14"
            style={{ borderTop: `1px solid ${p.border}`, fontSize: '10px', letterSpacing: '0.14em', textTransform: 'uppercase', color: p.textMuted }}
          >
            <span>{spec.nameEn} · {spec.category}</span>
            <span>Style Gallery · 2026</span>
          </Section>
        </>
      )}
    </>
  );
}
