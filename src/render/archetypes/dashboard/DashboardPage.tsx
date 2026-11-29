import type { JSX } from 'react';
import Section from '@/render/primitives/Section';
import type { ArchetypeProps } from '@/render/types';

const KPIS = [
  { label: '活跃用户', value: '24,806', delta: '+18.2%', up: true },
  { label: '请求延迟', value: '38ms', delta: '-12.4%', up: false },
  { label: '错误率', value: '0.07%', delta: '-0.02%', up: false },
  { label: '可用性', value: '99.98%', delta: '+0.01%', up: true },
];

const BARS = [38, 52, 44, 66, 58, 72, 61, 84, 70, 92, 78, 88];
const MONTHS = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '11', '12'];

const ROWS = [
  { name: 'api-gateway', owner: '平台组', status: '运行中', value: '12.4k req/min' },
  { name: 'billing-worker', owner: '计费组', status: '运行中', value: '3.1k jobs/h' },
  { name: 'search-index', owner: '搜索组', status: '扩容中', value: '860 shards' },
  { name: 'export-queue', owner: '数据组', status: '排队', value: '124 jobs' },
];

const AUTO_GRID = (min: string) => `repeat(auto-fit, minmax(min(100%, ${min}), 1fr))`;

/**
 * dashboard：数据产品 / 企业应用。
 * 应用壳 + 指标 + 图表 + 表格，信息密度最高，没有营销段落。
 */
export default function DashboardPage({ spec, ctx, mode }: ArchetypeProps): JSX.Element {
  const p = ctx.palette;
  const thumb = mode === 'thumb';
  const mono = 'ui-monospace, SFMono-Regular, Menlo, monospace';

  return (
    <>
      <Section
        kind="appBar"
        className="flex flex-wrap items-center justify-between gap-3 px-5 py-3"
        style={{ borderBottom: `1px solid ${p.border}`, backgroundColor: p.surface }}
      >
        <div className="flex items-center gap-3">
          <span
            aria-hidden="true"
            style={{
              display: 'grid',
              placeItems: 'center',
              width: '22px',
              height: '22px',
              backgroundColor: p.accent,
              color: p.accentText,
              borderRadius: ctx.radius === '0px' ? '0px' : '4px',
              fontSize: '11px',
              fontWeight: 700,
            }}
          >
            {spec.nameZh.slice(0, 1)}
          </span>
          <span style={{ ...ctx.headingStyle, fontSize: '13px' }}>{spec.nameEn}</span>
          <span style={{ fontSize: '10px', color: p.textMuted, fontFamily: mono }}>/ overview</span>
        </div>
        <div className="flex items-center gap-2" style={{ fontSize: '11px', color: p.textMuted }}>
          <span
            style={{
              padding: '3px 8px',
              border: `1px solid ${p.border}`,
              borderRadius: ctx.radius === '0px' ? '0px' : '4px',
              minWidth: '120px',
            }}
          >
            搜索指标…
          </span>
          <span>文档</span>
          <span
            aria-hidden="true"
            style={{ width: '22px', height: '22px', borderRadius: '999px', backgroundColor: p.border }}
          />
        </div>
      </Section>

      <Section kind="kpi" className="px-5 py-6">
        <div className="grid gap-3" style={{ gridTemplateColumns: AUTO_GRID('150px') }}>
          {KPIS.map((kpi) => (
            <div key={kpi.label} style={ctx.panel({ padding: '12px 14px' })}>
              <div style={{ fontSize: '10.5px', letterSpacing: '0.06em', color: p.textMuted }}>{kpi.label}</div>
              <div style={{ ...ctx.headingStyle, marginTop: '6px', fontSize: '21px', lineHeight: 1.1 }}>{kpi.value}</div>
              <div style={{ marginTop: '4px', fontSize: '10.5px', fontFamily: mono, color: kpi.up ? p.accent : p.textMuted }}>
                {kpi.delta}
              </div>
            </div>
          ))}
        </div>
      </Section>

      <Section kind="chart" className="px-5 pb-6">
        <div style={ctx.panel({ padding: '14px 16px' })}>
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <div style={{ ...ctx.headingStyle, fontSize: '13px' }}>月度请求量</div>
            <div style={{ fontSize: '10.5px', color: p.textMuted, fontFamily: mono }}>2026 · 单位 万</div>
          </div>
          <div className="mt-4 flex items-end gap-1.5" style={{ height: '96px' }} aria-hidden="true">
            {BARS.map((h, i) => (
              <span
                key={MONTHS[i]}
                style={{
                  flex: '1 1 0',
                  height: `${h}%`,
                  backgroundColor: i === BARS.length - 2 ? p.accent : p.border,
                  borderRadius: ctx.radius === '0px' ? '0px' : '2px',
                }}
              />
            ))}
          </div>
          <div className="mt-2 flex gap-1.5" style={{ fontSize: '9px', color: p.textMuted, fontFamily: mono }} aria-hidden="true">
            {MONTHS.map((m) => (
              <span key={m} style={{ flex: '1 1 0', textAlign: 'center' }}>
                {m}
              </span>
            ))}
          </div>
        </div>
      </Section>

      <Section kind="table" className="px-5 pb-6">
        <div style={{ ...ctx.panel({ padding: '0' }), overflow: 'hidden' }}>
          <div
            className="grid gap-2 px-4 py-2.5"
            style={{
              gridTemplateColumns: 'minmax(0,1.4fr) minmax(0,0.8fr) minmax(0,0.8fr) minmax(0,1fr)',
              fontSize: '10px',
              letterSpacing: '0.08em',
              textTransform: 'uppercase',
              color: p.textMuted,
              borderBottom: `1px solid ${p.border}`,
            }}
          >
            <span>服务</span>
            <span>负责团队</span>
            <span>状态</span>
            <span>吞吐</span>
          </div>
          {ROWS.map((row) => (
            <div
              key={row.name}
              className="grid gap-2 px-4 py-2.5"
              style={{
                gridTemplateColumns: 'minmax(0,1.4fr) minmax(0,0.8fr) minmax(0,0.8fr) minmax(0,1fr)',
                fontSize: '11.5px',
                borderTop: `1px solid ${p.border}`,
                alignItems: 'center',
              }}
            >
              <span style={{ fontFamily: mono }}>{row.name}</span>
              <span style={{ color: p.textMuted }}>{row.owner}</span>
              <span style={{ color: row.status === '运行中' ? p.accent : p.text }}>{row.status}</span>
              <span style={{ color: p.textMuted, fontFamily: mono }}>{row.value}</span>
            </div>
          ))}
        </div>
      </Section>

      {!thumb && (
        <>
          <Section
            kind="footer"
            className="flex flex-wrap items-center justify-between gap-2 px-5 py-3"
            style={{ borderTop: `1px solid ${p.border}`, fontSize: '10px', color: p.textMuted, fontFamily: mono }}
          >
            <span>
              <span aria-hidden="true" style={{ display: 'inline-block', width: '6px', height: '6px', borderRadius: '999px', backgroundColor: p.accent, marginRight: '6px' }} />
              全部系统正常 · 4 个服务
            </span>
            <span>{spec.nameEn} · {spec.category}</span>
          </Section>
        </>
      )}
    </>
  );
}
