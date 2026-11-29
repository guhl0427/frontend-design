import type { ComponentType } from 'react';
import type { ArchetypeId } from '@/types';
import BentoPage from './archetypes/bento/BentoPage';
import ClassicPage from './archetypes/classic/ClassicPage';
import DashboardPage from './archetypes/dashboard/DashboardPage';
import EditorialPage from './archetypes/editorial/EditorialPage';
import PlaygroundPage from './archetypes/playground/PlaygroundPage';
import PosterPage from './archetypes/poster/PosterPage';
import SpecPage from './archetypes/spec/SpecPage';
import StagePage from './archetypes/stage/StagePage';
import TerminalPage from './archetypes/terminal/TerminalPage';
import type { ArchetypeProps } from './types';

/** 已实现的版式原型：9 个原型覆盖 35 条风格 */
export const REGISTRY: Partial<Record<ArchetypeId, ComponentType<ArchetypeProps>>> = {
  classic: ClassicPage,
  editorial: EditorialPage,
  poster: PosterPage,
  dashboard: DashboardPage,
  terminal: TerminalPage,
  bento: BentoPage,
  stage: StagePage,
  spec: SpecPage,
  playground: PlaygroundPage,
};

/** 找不到实现时的兜底原型 */
export const FALLBACK_ARCHETYPE: ArchetypeId = 'classic';

/** 该原型是否已实现（决定卡片用整页缩略图还是旧版迷你预览） */
export function hasArchetype(id: ArchetypeId): boolean {
  return REGISTRY[id] !== undefined;
}
