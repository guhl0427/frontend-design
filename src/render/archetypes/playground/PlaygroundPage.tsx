import type { JSX } from 'react';
import Section from '@/render/primitives/Section';
import type { ArchetypeProps } from '@/render/types';

const STICKERS = [
  { label: '粗描边', value: '3px', rot: -3 },
  { label: '硬阴影', value: '6px', rot: 2 },
  { label: '撞色', value: '3 组', rot: -1.5 },
  { label: '圆角', value: '0', rot: 2.5 },
];

const TILES = [
  { title: '标题即主视觉', body: '字号拉开到正文的 2 倍以上', rot: -1.2 },
  { title: '色块先于图像', body: '用大面积纯色代替插画与照片', rot: 1.4 },
  { title: '允许错位', body: '2–6px 的偏移让版面有手作感', rot: -2 },
];

/**
 * playground：波普 / 拼贴 / 实验 / 手作。
 * 故意重叠、旋转与错位，结构松弛但信息仍然可读。
 */
export default function PlaygroundPage({ spec, ctx, mode }: ArchetypeProps): JSX.Element {
  const p = ctx.palette;
  const thumb = mode === 'thumb';
  const title = ctx.tokens.uppercaseTitle ? spec.nameEn.toUpperCase() : spec.nameEn;
  const swing = (ctx.layout.asymmetry - 5) * 0.4;

  return (
    <>
      <Section kind="stickerNav" className="flex flex-wrap items-center justify-between gap-3 px-6 py-4 @3xl:px-10">
        <div className="flex flex-wrap items-center gap-2">
          {STICKERS.slice(0, 3).map((sticker) => (
            <span
              key={sticker.label}
              style={{
                display: 'inline-block',
                padding: '4px 10px',
                fontSize: '10.5px',
                backgroundColor: p.surface,
                color: p.text,
                border: `${ctx.borderWidth} solid ${p.border}`,
                borderRadius: ctx.radius,
                boxShadow: ctx.tokens.shadow === 'none' ? undefined : ctx.tokens.shadow,
                transform: `rotate(${sticker.rot}deg)`,
              }}
            >
              {sticker.label}
            </span>
          ))}
        </div>
        <span style={{ ...ctx.headingStyle, fontSize: '13px' }}>{spec.nameEn}</span>
      </Section>

      <Section kind="collageHero" className="px-6 py-10 @3xl:px-10 @3xl:py-14">
        <div style={{ position: 'relative' }}>
          <div
            aria-hidden="true"
            style={{
              position: 'absolute',
              left: '-8px',
              top: '8px',
              width: '38%',
              height: '56%',
              backgroundColor: p.accent,
              borderRadius: ctx.radius,
              transform: `rotate(${-swing * 1.4}deg)`,
              /* 压在标题下方当记号笔底纹：透明度必须压住，否则正文对比度跌破 4.5:1 */
              opacity: 0.2,
            }}
          />
          <div
            style={{
              ...ctx.headingStyle,
              position: 'relative',
              fontSize: '11cqw',
              lineHeight: 0.92,
              textTransform: ctx.tokens.uppercaseTitle ? 'uppercase' : 'none',
              transform: `rotate(${-swing * 0.3}deg)`,
              wordBreak: 'break-word',
            }}
          >
            {title}
          </div>
          <div
            className="mt-4 flex flex-wrap items-center gap-3"
            style={{ position: 'relative', transform: `rotate(${swing * 0.2}deg)` }}
          >
            <span style={ctx.primary}>开始玩</span>
            <span style={ctx.secondary}>看规则</span>
          </div>
        </div>
        <p style={{ margin: '18px 0 0', maxWidth: '46ch', fontSize: '13px', lineHeight: 1.75, color: p.textMuted }}>
          {spec.summary}
        </p>
      </Section>

      {!thumb && (
        <>
          <Section kind="stickerGrid" className="px-6 pb-10 @3xl:px-10">
            <div className="grid gap-4" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 220px), 1fr))' }}>
              {TILES.map((tile, index) => (
                <div
                  key={tile.title}
                  style={{
                    ...ctx.panel({ padding: '16px 18px' }),
                    transform: `rotate(${tile.rot}deg) translateY(${(index % 2) * 6}px)`,
                  }}
                >
                  <div style={{ ...ctx.headingStyle, fontSize: '14px', lineHeight: 1.3 }}>{tile.title}</div>
                  <p style={{ margin: '6px 0 0', fontSize: '11.5px', lineHeight: 1.7, color: p.textMuted }}>{tile.body}</p>
                </div>
              ))}
            </div>
          </Section>

          <Section kind="footer" className="px-6 pb-10 @3xl:px-10">
            <div
              className="flex flex-wrap items-center justify-between gap-2 px-4 py-3"
              style={{
                backgroundColor: p.surface,
                border: `${ctx.borderWidth} solid ${p.border}`,
                borderRadius: ctx.radius,
                fontSize: '10.5px',
                color: p.textMuted,
              }}
            >
              <span>{spec.nameEn} · {spec.category}</span>
              <span>Style Gallery · 2026</span>
            </div>
          </Section>
        </>
      )}
    </>
  );
}
