import type { JSX } from 'react';
import Section from '@/render/primitives/Section';
import type { ArchetypeProps } from '@/render/types';

const BARS = [42, 68, 54, 82, 61, 94, 70];

const TILES = [
  { span: 4, title: '本周活跃', value: '24,806', note: '+18.2%', bars: true },
  { span: 2, title: '首屏', value: '12ms', note: 'P95' },
  { span: 2, title: '版本', value: '1.1.0', note: 'stable' },
  { span: 4, title: '组件覆盖', value: '42 / 42', note: '全部对齐令牌' },
];

const STRIP = [
  { title: '圆角一致', value: '单一刻度' },
  { title: '阴影分层', value: '最多两层' },
  { title: '对比度', value: '≥ 4.5:1' },
];

/**
 * bento：模块化 / 柔和 / 消费级。
 * 6 栏不等格布局，卡片跨列制造节奏，视觉重量由圆角与阴影承担。
 */
export default function BentoPage({ spec, ctx, mode }: ArchetypeProps): JSX.Element {
  const p = ctx.palette;
  const thumb = mode === 'thumb';
  const title = ctx.tokens.uppercaseTitle ? spec.nameEn.toUpperCase() : spec.nameEn;

  return (
    <>
      <Section
        kind="nav"
        className="flex flex-wrap items-center justify-between gap-3 px-6 py-4 @3xl:px-10"
        style={{ borderBottom: `1px solid ${p.border}` }}
      >
        <div className="flex items-center gap-2.5">
          <span
            aria-hidden="true"
            style={{
              display: 'grid',
              placeItems: 'center',
              width: '24px',
              height: '24px',
              backgroundColor: p.accent,
              color: p.accentText,
              borderRadius: ctx.radius,
              fontSize: '12px',
              fontWeight: 700,
            }}
          >
            {spec.nameZh.slice(0, 1)}
          </span>
          <span style={{ ...ctx.headingStyle, fontSize: '14px' }}>{title}</span>
        </div>
        <div className="flex items-center gap-4" style={{ fontSize: '11.5px', color: p.textMuted }}>
          <span>工作台</span>
          <span>模板</span>
          <span style={ctx.primary}>新建</span>
        </div>
      </Section>

      <Section kind="bentoTiles" className="px-6 py-6 @3xl:px-10">
        <div className="grid grid-cols-2 gap-3 @3xl:grid-cols-6">
          {TILES.map((tile) => (
            <div
              key={tile.title}
              className={`col-span-2 ${tile.span === 4 ? '@3xl:col-span-4' : '@3xl:col-span-2'}`}
              style={{ ...ctx.panel({ padding: '16px 18px' }), minWidth: 0 }}
            >
              <div className="flex items-baseline justify-between gap-2">
                <span style={{ fontSize: '10.5px', letterSpacing: '0.08em', color: p.textMuted }}>{tile.title}</span>
                <span style={{ fontSize: '10px', color: p.accent }}>{tile.note}</span>
              </div>
              <div style={{ ...ctx.headingStyle, marginTop: '8px', fontSize: '22px', lineHeight: 1.1 }}>{tile.value}</div>
              {tile.bars && (
                <div className="mt-3 flex items-end gap-1" style={{ height: '40px' }} aria-hidden="true">
                  {BARS.map((h, i) => (
                    <span
                      key={i}
                      style={{
                        flex: '1 1 0',
                        height: `${h}%`,
                        backgroundColor: i === BARS.length - 2 ? p.accent : p.border,
                        borderRadius: ctx.radius === '0px' ? '0px' : '2px',
                      }}
                    />
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      </Section>

      {!thumb && (
        <>
          <Section kind="featureStrip" className="px-6 pb-10 @3xl:px-10">
            <div className="grid gap-3" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 160px), 1fr))' }}>
              {STRIP.map((item) => (
                <div key={item.title} style={{ ...ctx.panel({ padding: '14px 16px' }) }}>
                  <div style={{ ...ctx.headingStyle, fontSize: '13px' }}>{item.title}</div>
                  <div style={{ marginTop: '4px', fontSize: '11px', color: p.textMuted }}>{item.value}</div>
                </div>
              ))}
            </div>
          </Section>

          <Section
            kind="footer"
            className="flex flex-wrap items-center justify-between gap-2 px-6 py-4 @3xl:px-10"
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
