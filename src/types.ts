/** 风格分类（与筛选 chip 一一对应） */
export type StyleCategory =
  | '现代'
  | '极简'
  | '复古'
  | '工业'
  | '柔和'
  | '未来'
  | '艺术'
  | '国风'
  | '企业';

/** 预览区色板（全部为 HSL / rgba 字符串，可直接用于 CSS） */
export interface StylePalette {
  /** 预览区背景色 */
  bg: string;
  /** 卡片 / 面板表面色 */
  surface: string;
  /** 主文字色 */
  text: string;
  /** 次级文字色 */
  textMuted: string;
  /** 强调色（CTA / 焦点态专用） */
  accent: string;
  /** 强调色上的文字色 */
  accentText: string;
  /** 边框色 */
  border: string;
  /** 硬阴影 / 发光阴影色 */
  shadowColor: string;
}

export type ButtonVariant =
  | 'solid'
  | 'outline'
  | 'hard'
  | 'glass'
  | 'gradient'
  | 'terminal'
  | 'pixel'
  | 'clay'
  | 'liquid'
  | 'riso';
export type CardVariant =
  | 'flat'
  | 'hard'
  | 'glass'
  | 'inset'
  | 'outline'
  | 'pixel'
  | 'sketch'
  | 'acrylic'
  | 'clay'
  | 'liquid'
  | 'riso';

/* ------------------------------ 2.0 数据模型 ------------------------------ */

/** 版式原型：决定页面的段落顺序与构图，不随条目变化 */
export type ArchetypeId =
  | 'classic'
  | 'editorial'
  | 'poster'
  | 'dashboard'
  | 'terminal'
  | 'bento'
  | 'stage'
  | 'spec'
  | 'playground';

/** 段落类型：每个原型的段落顺序由 ARCHETYPES 定义，条目不可覆盖 */
export type SectionKind =
  | 'nav'
  | 'hero'
  | 'stats'
  | 'features'
  | 'cta'
  | 'footer'
  | 'masthead'
  | 'editorialHero'
  | 'columns'
  | 'quote'
  | 'gallery'
  | 'posterHero'
  | 'manifest'
  | 'colorBlocks'
  | 'appBar'
  | 'kpi'
  | 'chart'
  | 'table'
  | 'titleBar'
  | 'terminalOutput'
  | 'commandList'
  | 'statusBar'
  | 'bentoTiles'
  | 'featureStrip'
  | 'floatingNav'
  | 'stageHero'
  | 'glassCards'
  | 'statStrip'
  | 'specHeader'
  | 'drawing'
  | 'specTable'
  | 'annotations'
  | 'stickerNav'
  | 'collageHero'
  | 'stickerGrid';

/** 间距刻度：样张与提示词共用同一组数值 */
export interface StyleSpacing {
  /** 区块间距 */
  section: string;
  /** 卡片内边距 */
  card: string;
  /** 网格间距 */
  gap: string;
  /** 间距基准 */
  unit: 4 | 6 | 8;
}

/** 字体排印的两个可量化参数 */
export interface StyleTypeTokens {
  /** 正文行高 */
  bodyLineHeight: string;
  /** 标题字号相对正文的最小倍数 */
  headingRatio: string;
}

/**
 * 视觉令牌：一条风格「长什么样」的唯一真相。
 * 预览、整页样张、提示词的数值段全部从这里派生。
 */
export interface StyleTokens {
  palette: StylePalette;
  /** 标题字体（Google Fonts 已引入的真实字体） */
  headingFont: string;
  /** 正文字体 */
  bodyFont: string;
  /** 圆角（CSS 值，允许四值） */
  radius: string;
  /** 边框宽度（CSS 值） */
  borderWidth: string;
  /** 卡片阴影 */
  shadow: string;
  /** 标题字重 */
  titleWeight: number;
  /** 标题字距 */
  titleLetterSpacing: string;
  /** 标题是否全大写 */
  uppercaseTitle: boolean;
  buttonVariant: ButtonVariant;
  cardVariant: CardVariant;
  /** 可选背景图层（CSS background-image，如渐变 / 网格） */
  backgroundImage?: string;
  spacing: StyleSpacing;
  type: StyleTypeTokens;
}

/** 1.x 兼容别名：旧代码里的 PreviewConfig 即 tokens */
export type PreviewConfig = StyleTokens;

/** 版式参数：同一原型内靠这些参数与 tokens 拉开差异 */
export interface StyleLayout {
  archetype: ArchetypeId;
  density: 'airy' | 'regular' | 'compact';
  alignment: 'left' | 'center' | 'split';
  columns: 1 | 2 | 3 | 4 | 6 | 12;
  heroScale: 'compact' | 'standard' | 'tall' | 'full';
  ornament: 0 | 1 | 2 | 3;
  /** 0–10 整数，越大越不对称 */
  asymmetry: number;
  media: 'none' | 'panel' | 'chart' | 'terminal' | 'poster' | 'blueprint';
}

/**
 * 手写段落：提示词里不能由 tokens 推导的部分。
 * 字体/色板/间距段保留原文整行，生成器只在前面补一行由 tokens 派生的规范行。
 */
export interface StyleProse {
  /** `# 角色定位` 正文 */
  role: string;
  /** `## 设计理念` 正文 */
  concept: string;
  /** `## 组件规则` 正文 */
  components: string;
  /** `## 反模式禁令` 正文 */
  bans: string;
  /** `## 字体方案` 中除「标题 / 正文」两行外的其余行 */
  typeNotes: string[];
  /** `## HSL 色板` 原文全部行（保留配色语义与第 9/10 个颜色） */
  colorNotes: string[];
  /** `## 间距与圆角` 原文全部行 */
  spacingNotes: string[];
  /** colorNotes 中出现、但不在 palette 里的颜色字面量白名单 */
  extraColors: string[];
}

/** 一条风格的完整数据（提示词尚未注入） */
export interface StyleSpec {
  id: string;
  /** 中文名 */
  nameZh: string;
  /** 英文名 */
  nameEn: string;
  category: StyleCategory;
  /** 检索用标签 */
  tags: string[];
  /** 一句话摘要（卡片展示） */
  summary: string;
  tokens: StyleTokens;
  layout: StyleLayout;
  prose: StyleProse;
}

/** 一条风格提示词的完整数据（提示词已由 tokens + prose 生成） */
export interface StyleItem extends StyleSpec {
  /** 完整提示词正文（Markdown 风格纯文本，供复制与详情渲染） */
  prompt: string;
}

/* ------------------------------ 定制器（抽屉参数面板） ------------------------------ */

/** 三档参数，全部为 1-10 刻度 */
export interface CustomizeTuning {
  /** 布局实验度：1 对称保守 → 10 艺术化不对称 */
  variance: number;
  /** 动效强度：1 静态 → 10 电影级（仅作用于生成的提示词文本） */
  motion: number;
  /** 信息密度：1 画廊级留白 → 10 仪表盘级密度 */
  density: number;
}

/** 品牌占位符：留空则沿用风格自身的推荐值 */
export interface CustomizeBrand {
  /** 产品或品牌名，用于替换提示词中的占位表述 */
  productName: string;
  /** 品牌主色（hex，如 #22c55e） */
  accentColor: string;
  /** 标题字体（留空沿用风格推荐） */
  headingFont: string;
  /** 正文字体（留空沿用风格推荐） */
  bodyFont: string;
}

/** 段落开关：关闭后该章节不会出现在生成的提示词中 */
export interface CustomizeSections {
  palette: boolean;
  components: boolean;
  bans: boolean;
}

/** 定制器完整选项 */
export interface CustomizeOptions {
  tuning: CustomizeTuning;
  brand: CustomizeBrand;
  sections: CustomizeSections;
}
