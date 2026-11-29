import type { ArchetypeId, SectionKind, StyleLayout } from '@/types';

/** 原型定义：段落顺序由原型决定，条目不可覆盖 */
export interface ArchetypeDef {
  id: ArchetypeId;
  /** 页面模式的固定段落顺序 */
  sections: SectionKind[];
  /** 条目未显式给出的版式参数 */
  defaults: Omit<StyleLayout, 'archetype'>;
}

export const ARCHETYPES: Record<ArchetypeId, ArchetypeDef> = {
  classic: {
    id: 'classic',
    sections: ['nav', 'hero', 'stats', 'features', 'cta', 'footer'],
    defaults: {
      density: 'regular',
      alignment: 'left',
      columns: 3,
      heroScale: 'standard',
      ornament: 0,
      asymmetry: 3,
      media: 'panel',
    },
  },
  editorial: {
    id: 'editorial',
    sections: ['masthead', 'editorialHero', 'columns', 'quote', 'gallery', 'footer'],
    defaults: {
      density: 'airy',
      alignment: 'left',
      columns: 3,
      heroScale: 'tall',
      ornament: 0,
      asymmetry: 3,
      media: 'none',
    },
  },
  poster: {
    id: 'poster',
    sections: ['posterHero', 'manifest', 'colorBlocks', 'footer'],
    defaults: {
      density: 'airy',
      alignment: 'center',
      columns: 1,
      heroScale: 'full',
      ornament: 2,
      asymmetry: 3,
      media: 'poster',
    },
  },
  dashboard: {
    id: 'dashboard',
    sections: ['appBar', 'kpi', 'chart', 'table', 'footer'],
    defaults: {
      density: 'compact',
      alignment: 'left',
      columns: 12,
      heroScale: 'compact',
      ornament: 0,
      asymmetry: 2,
      media: 'chart',
    },
  },
  terminal: {
    id: 'terminal',
    sections: ['titleBar', 'terminalOutput', 'commandList', 'statusBar'],
    defaults: {
      density: 'compact',
      alignment: 'left',
      columns: 1,
      heroScale: 'compact',
      ornament: 1,
      asymmetry: 1,
      media: 'terminal',
    },
  },
  bento: {
    id: 'bento',
    sections: ['nav', 'bentoTiles', 'featureStrip', 'footer'],
    defaults: {
      density: 'regular',
      alignment: 'left',
      columns: 6,
      heroScale: 'standard',
      ornament: 1,
      asymmetry: 4,
      media: 'panel',
    },
  },
  stage: {
    id: 'stage',
    sections: ['floatingNav', 'stageHero', 'glassCards', 'statStrip', 'cta', 'footer'],
    defaults: {
      density: 'airy',
      alignment: 'center',
      columns: 3,
      heroScale: 'tall',
      ornament: 1,
      asymmetry: 4,
      media: 'panel',
    },
  },
  spec: {
    id: 'spec',
    sections: ['specHeader', 'drawing', 'specTable', 'annotations', 'footer'],
    defaults: {
      density: 'compact',
      alignment: 'left',
      columns: 12,
      heroScale: 'compact',
      ornament: 2,
      asymmetry: 2,
      media: 'blueprint',
    },
  },
  playground: {
    id: 'playground',
    sections: ['stickerNav', 'collageHero', 'stickerGrid', 'footer'],
    defaults: {
      density: 'regular',
      alignment: 'left',
      columns: 12,
      heroScale: 'standard',
      ornament: 2,
      asymmetry: 6,
      media: 'poster',
    },
  },
};

export const ARCHETYPE_IDS = Object.keys(ARCHETYPES) as ArchetypeId[];

/** 按原型默认值补全条目级参数 */
export function resolveLayout(
  archetype: ArchetypeId,
  overrides: Partial<Omit<StyleLayout, 'archetype'>> = {},
): StyleLayout {
  return { archetype, ...ARCHETYPES[archetype].defaults, ...overrides };
}
