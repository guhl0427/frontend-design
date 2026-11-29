import type { JSX } from 'react';
import Section from '@/render/primitives/Section';
import type { ArchetypeProps } from '@/render/types';

const COLUMNS = [
  { title: '排印优先', body: '标题、导语、正文构成三级阅读节奏，装饰只出现在分隔线上。' },
  { title: '栏线而非卡片', body: '用 1px 栏线与留白划分区域，不靠阴影与圆角制造层级。' },
  { title: '单一强调色', body: '强调色只用于导语首字、链接与关键数字，面积不超过一屏的 3%。' },
];

const QUOTE = '版式不是容器，是阅读的节奏。';

const GALLERY = [
  { no: '01', caption: '刊头与目录', tone: 0.18 },
  { no: '02', caption: '跨页长文', tone: 0.3 },
  { no: '03', caption: '图片专辑', tone: 0.12 },
];

const AUTO_GRID = (min: string) => `repeat(auto-fit, minmax(min(100%, ${min}), 1fr))`;

/**
 * editorial：杂志 / 报刊 / 书斋。文本优先，靠栏线与字号阶梯建立层级，
 * 不使用卡片、按钮组与数据面板。columns 取 2 / 3 / 12 时都收敛为最多 3 栏正文。
 */
export default function EditorialPage({ spec, ctx, mode }: ArchetypeProps): JSX.Element {
  const p = ctx.palette;
  const thumb = mode === 'thumb';
  const center = ctx.layout.alignment === 'center';
  const title = ctx.tokens.uppercaseTitle ? spec.nameEn.toUpperCase() : spec.nameEn;
  const textColumns = Math.min(ctx.layout.columns, 3) || 1;

  return (
    <>
      <Section
        kind="masthead"
        className="px-6 py-4 @3xl:px-12"
        style={{ borderBottom: `1px solid ${p.border}` }}
      >
        <div
          className="flex flex-wrap items-center justify-between gap-3"
          style={{
            fontSize: '10px',
            letterSpacing: '0.14em',
            textTransform: 'uppercase',
            color: p.textMuted,
          }}
        >
          <span>
            {spec.category} · 独立刊
          </span>
          <span style={{ ...ctx.headingStyle, fontSize: '13px', letterSpacing: '0.04em' }}>{spec.nameEn}</span>
          <span>NO. 07 — 2026</span>
        </div>
      </Section>

      <Section
        kind="editorialHero"
        className="px-6 py-10 @3xl:px-12 @3xl:py-16"
        style={{ textAlign: center ? 'center' : 'left' }}
      >
        <span
          style={{
            display: 'inline-block',
            fontSize: '10px',
            letterSpacing: '0.2em',
            textTransform: 'uppercase',
            color: p.accent,
          }}
        >
          特辑 / {spec.tags[0] ?? spec.category}
        </span>
        <div
          style={{
            ...ctx.headingStyle,
            marginTop: '14px',
            fontSize: '7.5cqw',
            lineHeight: 0.98,
            textTransform: ctx.tokens.uppercaseTitle ? 'uppercase' : 'none',
          }}
        >
          {title}
        </div>
        <p
          style={{
            margin: '18px auto 0',
            maxWidth: '56ch',
            fontSize: '13.5px',
            lineHeight: '1.85',
            color: p.textMuted,
            textAlign: center ? 'center' : 'left',
          }}
        >
          {spec.summary}
        </p>
        <div
          style={{
            marginTop: '22px',
            display: 'flex',
            flexWrap: 'wrap',
            gap: '10px',
            justifyContent: center ? 'center' : 'flex-start',
          }}
        >
          <span style={ctx.primary}>开始阅读</span>
          <span style={ctx.secondary}>查看目录</span>
        </div>
        <div
          style={{
            marginTop: '26px',
            paddingTop: '10px',
            borderTop: `1px solid ${p.border}`,
            fontSize: '10.5px',
            letterSpacing: '0.08em',
            color: p.textMuted,
          }}
        >
          撰文 / 编辑部 · 阅读 12 分钟
        </div>
      </Section>

      <Section kind="columns" className="px-6 pb-10 @3xl:px-12" style={{ borderTop: `1px solid ${p.border}` }}>
        <div className="grid gap-x-8 gap-y-6 pt-8" style={{ gridTemplateColumns: AUTO_GRID('200px') }}>
          {COLUMNS.slice(0, textColumns).map((col, index) => (
            <div key={col.title} style={{ borderTop: `2px solid ${p.text}`, paddingTop: '12px' }}>
              <div style={{ fontSize: '10px', letterSpacing: '0.16em', color: p.accent }}>
                {String(index + 1).padStart(2, '0')}
              </div>
              <div style={{ ...ctx.headingStyle, marginTop: '8px', fontSize: '15px', lineHeight: 1.4 }}>
                {col.title}
              </div>
              <p style={{ margin: '8px 0 0', fontSize: '12px', lineHeight: 1.8, color: p.textMuted }}>{col.body}</p>
            </div>
          ))}
        </div>
      </Section>

      {!thumb && (
        <>
          <Section kind="quote" className="px-6 pb-12 @3xl:px-12">
            <blockquote
              style={{
                margin: 0,
                paddingLeft: '20px',
                borderLeft: `3px solid ${p.accent}`,
                ...ctx.headingStyle,
                fontSize: '3.4cqw',
                lineHeight: 1.35,
                fontStyle: 'italic',
              }}
            >
              {QUOTE}
            </blockquote>
          </Section>

          <Section kind="gallery" className="px-6 pb-12 @3xl:px-12">
            <div className="grid gap-4" style={{ gridTemplateColumns: AUTO_GRID('180px') }}>
              {GALLERY.map((plate) => (
                <figure key={plate.no} style={{ margin: 0 }}>
                  <div
                    aria-hidden="true"
                    style={{
                      height: '120px',
                      backgroundColor: p.accent,
                      opacity: plate.tone + 0.15,
                      borderRadius: ctx.layout.ornament > 1 ? ctx.radius : '0px',
                    }}
                  />
                  <figcaption
                    style={{
                      marginTop: '8px',
                      display: 'flex',
                      justifyContent: 'space-between',
                      gap: '8px',
                      fontSize: '10.5px',
                      color: p.textMuted,
                    }}
                  >
                    <span>{plate.caption}</span>
                    <span>{plate.no}</span>
                  </figcaption>
                </figure>
              ))}
            </div>
          </Section>

          <Section
            kind="footer"
            className="flex flex-wrap items-center justify-between gap-2 px-6 py-5 @3xl:px-12"
            style={{ borderTop: `1px solid ${p.border}`, fontSize: '10px', letterSpacing: '0.08em', color: p.textMuted }}
          >
            <span>{spec.nameEn} · {spec.category}</span>
            <span>Style Gallery · 2026</span>
          </Section>
        </>
      )}
    </>
  );
}
