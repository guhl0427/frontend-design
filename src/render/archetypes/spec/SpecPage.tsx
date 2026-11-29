import type { JSX } from 'react';
import Section from '@/render/primitives/Section';
import type { ArchetypeProps } from '@/render/types';

const NOTES = [
  { no: '01', text: '外框与内容区共用同一套描边宽度，不额外加阴影。' },
  { no: '02', text: '所有尺寸标注以 4px 为最小刻度，标注线不参与布局。' },
  { no: '03', text: '图纸底色由背景图层提供，禁止再叠半透明白。' },
];

/**
 * spec：蓝图 / 规格书 / 设备面板。
 * 技术制图语气：等宽标注、尺寸线、参数表，没有营销段落。
 */
export default function SpecPage({ spec, ctx, mode }: ArchetypeProps): JSX.Element {
  const p = ctx.palette;
  const thumb = mode === 'thumb';
  const mono = 'ui-monospace, SFMono-Regular, Menlo, monospace';
  const heading = ctx.tokens.headingFont.split(',')[0].trim().replace(/^["']|["']$/g, '');

  const rows: Array<[string, string]> = [
    ['圆角', ctx.tokens.radius],
    ['描边', ctx.tokens.borderWidth],
    ['阴影', ctx.tokens.shadow],
    ['标题字族', heading],
    ['间距基准', `${ctx.tokens.spacing.unit}px`],
  ];

  return (
    <>
      <Section
        kind="specHeader"
        className="flex flex-wrap items-end justify-between gap-3 px-6 py-5 @3xl:px-10"
        style={{ borderBottom: `1px solid ${p.border}`, fontFamily: mono }}
      >
        <div>
          <div style={{ fontSize: '10px', letterSpacing: '0.18em', color: p.textMuted }}>
            SPEC SHEET · {spec.category}
          </div>
          <div style={{ ...ctx.headingStyle, marginTop: '6px', fontSize: '26px', fontFamily: ctx.tokens.headingFont }}>
            {spec.nameEn}
          </div>
        </div>
        <div style={{ fontSize: '10px', lineHeight: 1.7, color: p.textMuted, textAlign: 'right' }}>
          <div>DOC / SG-{spec.id.slice(0, 6).toUpperCase()}</div>
          <div>REV 2.0 — 2026.11</div>
        </div>
      </Section>

      <Section kind="drawing" className="px-6 py-6 @3xl:px-10">
        <div
          aria-hidden="true"
          style={{
            position: 'relative',
            height: '220px',
            border: `1px solid ${p.border}`,
            backgroundColor: p.surface,
          }}
        >
          {/* 水平尺寸线 */}
          <div style={{ position: 'absolute', left: '18%', right: '26%', top: '22px', borderTop: `1px solid ${p.accent}` }} />
          <div style={{ position: 'absolute', left: '18%', top: '17px', height: '10px', borderLeft: `1px solid ${p.accent}` }} />
          <div style={{ position: 'absolute', right: '26%', top: '17px', height: '10px', borderLeft: `1px solid ${p.accent}` }} />
          <div style={{ position: 'absolute', left: '18%', right: '26%', top: '10px', textAlign: 'center', fontSize: '9.5px', color: p.accent, fontFamily: mono }}>
            1200
          </div>

          {/* 被标注的矩形 */}
          <div style={{ position: 'absolute', left: '18%', right: '26%', top: '42px', bottom: '34px', border: `1px solid ${p.text}` }} />
          <div
            style={{
              position: 'absolute',
              left: '18%',
              right: '26%',
              top: '42px',
              bottom: '34px',
              border: `1px dashed ${p.accent}`,
              opacity: 0.5,
            }}
          />

          {/* 垂直尺寸线 */}
          <div style={{ position: 'absolute', left: '18%', top: '42px', bottom: '34px', borderLeft: `1px solid ${p.accent}`, transform: 'translateX(-10px)' }} />
          <div
            style={{
              position: 'absolute',
              left: 'calc(18% - 46px)',
              top: '50%',
              transform: 'translateY(-50%)',
              fontSize: '9.5px',
              color: p.accent,
              fontFamily: mono,
            }}
          >
            560
          </div>

          <div style={{ position: 'absolute', right: '4%', top: '50%', transform: 'translateY(-50%)', fontSize: '9.5px', color: p.textMuted, fontFamily: mono }}>
            r = {ctx.tokens.radius}
          </div>
        </div>
      </Section>

      {!thumb && (
        <>
          <Section kind="specTable" className="px-6 pb-6 @3xl:px-10">
            <div style={{ border: `1px solid ${p.border}` }}>
              {rows.map(([label, value], index) => (
                <div
                  key={label}
                  className="grid gap-2 px-3 py-2"
                  style={{
                    gridTemplateColumns: 'minmax(0,0.8fr) minmax(0,1.4fr)',
                    borderTop: index === 0 ? 'none' : `1px solid ${p.border}`,
                    fontFamily: mono,
                    fontSize: '11px',
                  }}
                >
                  <span style={{ color: p.textMuted }}>{label}</span>
                  <span style={{ color: p.text, wordBreak: 'break-word' }}>{value}</span>
                </div>
              ))}
            </div>
          </Section>

          <Section kind="annotations" className="px-6 pb-10 @3xl:px-10">
            <div className="flex flex-col gap-2">
              {NOTES.map((note) => (
                <div key={note.no} className="flex items-baseline gap-3" style={{ fontSize: '11.5px', lineHeight: 1.7 }}>
                  <span style={{ fontFamily: mono, fontSize: '10px', color: p.accent }}>{note.no}</span>
                  <span style={{ color: p.textMuted }}>{note.text}</span>
                </div>
              ))}
            </div>
          </Section>

          <Section
            kind="footer"
            className="flex flex-wrap items-center justify-between gap-2 px-6 py-3 @3xl:px-10"
            style={{ borderTop: `1px solid ${p.border}`, fontFamily: mono, fontSize: '9.5px', color: p.textMuted }}
          >
            <span>SHEET 1 / 1</span>
            <span>{spec.nameEn} · {spec.category}</span>
            <span>Style Gallery · 2026</span>
          </Section>
        </>
      )}
    </>
  );
}
