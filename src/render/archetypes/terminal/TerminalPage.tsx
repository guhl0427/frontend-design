import type { JSX } from 'react';
import Section from '@/render/primitives/Section';
import type { ArchetypeProps } from '@/render/types';

const LINES = [
  { prompt: '$ style-gallery render terminal-cli', out: '' },
  { prompt: '', out: '✓ tokens loaded        8 colors · 2 fonts' },
  { prompt: '', out: '✓ layout resolved      terminal · 1 column' },
  { prompt: '', out: '→ rendering            title bar + output + commands' },
];

const COMMANDS = [
  { cmd: 'render <style>', desc: '把 tokens 渲染成整页样张', flag: '--watch' },
  { cmd: 'export --tokens', desc: '导出 color / type / shape 三组令牌', flag: '--json' },
  { cmd: 'verify', desc: '校验七段结构与 4.5:1 对比度', flag: '--strict' },
];

/**
 * terminal：CLI / 工程 / 设备读数。
 * 用等宽字体、提示符与状态栏表达层级，没有卡片、圆角与阴影。
 */
export default function TerminalPage({ spec, ctx, mode }: ArchetypeProps): JSX.Element {
  const p = ctx.palette;
  const thumb = mode === 'thumb';
  const mono = ctx.tokens.bodyFont;

  return (
    <>
      <Section
        kind="titleBar"
        className="flex items-center justify-between gap-3 px-4 py-2.5"
        style={{ borderBottom: `1px solid ${p.border}`, backgroundColor: p.surface, fontFamily: mono, fontSize: '11px' }}
      >
        <div className="flex items-center gap-2">
          <span aria-hidden="true" className="flex gap-1.5">
            <span style={{ width: '8px', height: '8px', borderRadius: '999px', backgroundColor: p.accent }} />
            <span style={{ width: '8px', height: '8px', borderRadius: '999px', backgroundColor: p.border }} />
            <span style={{ width: '8px', height: '8px', borderRadius: '999px', backgroundColor: p.border }} />
          </span>
          <span style={{ color: p.textMuted }}>~/style-gallery</span>
        </div>
        <span style={{ color: p.textMuted }}>{spec.id} — zsh</span>
      </Section>

      <Section kind="terminalOutput" className="px-4 py-6" style={{ fontFamily: mono }}>
        <div style={{ fontSize: '11px', color: p.textMuted }}>Last login: Thu Nov 28 23:42 on ttys002</div>
        <div className="mt-3 flex flex-col gap-1.5">
          {LINES.map((line, index) => (
            <div key={index} style={{ fontSize: '12.5px', lineHeight: 1.7 }}>
              {line.prompt ? (
                <span style={{ color: p.text }}>
                  <span style={{ color: p.accent }}>❯</span> {line.prompt.slice(2)}
                </span>
              ) : (
                <span style={{ color: p.textMuted }}>{line.out}</span>
              )}
            </div>
          ))}
        </div>
        <div className="mt-4" style={{ fontSize: '12.5px', color: p.text }}>
          <span style={{ color: p.accent }}>❯</span> <span style={{ display: 'inline-block', width: '7px', height: '14px', backgroundColor: p.accent, verticalAlign: '-2px' }} />
        </div>
      </Section>

      {!thumb && (
        <>
          <Section kind="commandList" className="px-4 pb-8" style={{ fontFamily: mono }}>
            <div style={{ borderTop: `1px solid ${p.border}`, paddingTop: '14px', fontSize: '10.5px', letterSpacing: '0.12em', color: p.textMuted }}>
              COMMANDS
            </div>
            <div className="mt-3 flex flex-col">
              {COMMANDS.map((item) => (
                <div
                  key={item.cmd}
                  className="grid items-baseline gap-2 py-2"
                  style={{ gridTemplateColumns: 'minmax(0,1fr) minmax(0,1.6fr) auto', borderTop: `1px dashed ${p.border}` }}
                >
                  <span style={{ fontSize: '12px', color: p.text }}>{item.cmd}</span>
                  <span style={{ fontSize: '11px', color: p.textMuted }}>{item.desc}</span>
                  <span style={{ fontSize: '10.5px', color: p.accent }}>{item.flag}</span>
                </div>
              ))}
            </div>
          </Section>

          <Section
            kind="statusBar"
            className="flex flex-wrap items-center justify-between gap-2 px-4 py-2"
            style={{ borderTop: `1px solid ${p.border}`, backgroundColor: p.surface, fontFamily: mono, fontSize: '10px', color: p.textMuted }}
          >
            <span style={{ color: p.accent }}>-- NORMAL --</span>
            <span>1:1  utf-8  {spec.category}</span>
            <span>{spec.nameEn}</span>
          </Section>
        </>
      )}
    </>
  );
}
