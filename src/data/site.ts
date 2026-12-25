export interface NavItem {
  label: string;
  href: string;
  match?: string;
}

export const SITE = {
  title: '路弥 · 墨染樱',
  shortTitle: '墨染樱',
  owner: '路弥',
  handle: 'LumiACGN',
  url: 'https://lumiacgn.github.io',
  githubUrl: 'https://github.com/LumiACGN',
  profileRepoUrl: 'https://github.com/LumiACGN/LumiACGN',
  description: 'LumiACGN · 墨染樱 —— 程序员的静谧书斋与二次元美少女画卷。延续 GitHub 主页「墨夜樱」视觉语言。',
  subtitle: 'LumiACGN · 写代码的人 · 二次元美少女爱好者',
  verticalColophon: '二〇二六 · 墨染樱私邸 · 路弥',
  footerEpigraph: '未曾初恋，却已失恋',
  nav: [
    { label: '首页', href: '/', match: '/' },
    { label: '札记', href: '/posts/', match: '/posts' },
    { label: '造物', href: '/projects/', match: '/projects' },
    { label: '二次元', href: '/acgn/', match: '/acgn' },
    { label: '关于', href: '/about/', match: '/about' },
  ] satisfies NavItem[],
};

/** 忠实继承自 LumiACGN/LumiACGN/tools/gen_stage_cards.py 的三句题词 */
export const EPIGRAPH_LINES = [
  { pre: '我知道的最温暖的一个字是', hi: '爱' },
  { pre: '两个字是', hi: '动漫' },
  { pre: '三个字是', hi: '二次元' },
] as const;

/** 忠实继承自 LumiACGN/LumiACGN/tools/gen_about_cards.py 的常量文案 */
export const RULE6: ReadonlyArray<[string, string]> = [
  ['一：', '要好好打招呼。'],
  ['二：', '尽量不要放弃。'],
  ['三：', '要吃好睡好。'],
  ['四：', '有烦心事要一起商量。'],
  ['五：', '只要努力了，基本都会有办法。'],
  ['六：', '不要逞强，自己也要幸福。'],
];

export const QUOTE_A: readonly string[] = [
  '她们是点阵、是数据、这种事情我知道。',
  '那你喜欢的那个女孩又是什么？蛋白质？钙？',
  '争论是愚蠢的，重要的是充满爱的心。',
];

export const QUOTE_B: readonly string[] = [
  '决定现在无聊与否，快乐与否，平凡与否的',
  '不是现实，是我来决定的。',
];

export const RULE20: readonly string[] = [
  '妹妹永远是最重要之人',
  '享受和妹妹相处的时间',
  '满足妹妹的任性要求',
  '再怎么夸奖妹妹也不为过',
  '妹妹的喜好牢记于心',
  '妹妹的请求高于一切',
  '妹妹的生日是最重要的日子',
  '认真倾听妹妹的每一句话',
  '全力守护妹妹的笑容',
  '尊重妹妹的隐私',
  '不可让妹妹等待/秒回妹妹的消息',
  '第一时间处理妹妹的烦恼',
  '避免让妹妹不安的状况',
  '不惜一切代价保护妹妹',
  '妹妹的眼泪是最大的失败，绝不允许发生',
  '不吃光妹妹做的饭菜是不可饶恕的罪行',
  '妹妹买给自己的东西，从一开始就不存在送人或是扔掉的选择',
  '妹妹的夸奖是全天下最强的动力',
  '要永远和妹妹在一起',
  '保证妹妹永远走在正确的道路上',
];

export const DEV_SPEC = [
  { key: '桌面环境', val: 'Linux · niri + Quickshell (Clavis Shell)' },
  { key: '常用语言', val: 'Python · JavaScript / TypeScript · QML · Bash' },
  { key: '审美色板', val: '墨夜樱 (#1d1c27 / #f5c2e7 / #cba6f7)' },
  { key: '当前状态', val: '框架已就绪，占位文案待替换为真实记录' },
  { key: '站点引擎', val: 'Astro 7 静态构建 · 纯手写 Vanilla CSS' },
] as const;

export const HERO_PORTRAITS = [
  {
    id: 'sakura-girl',
    label: '墨夜樱 · 绘卷',
    src: '/images/hero-sakura-girl.jpg',
    alt: '墨夜樱月下黑长直二次元美少女插画',
    caption: '原创占位绘卷 · 檐下月与墨染樱',
    seal: '墨樱',
  },
  {
    id: 'sankarea',
    label: '散华礼弥 · 珍藏',
    src: '/images/sankarea.jpg',
    alt: '散华礼弥与绣球花、和伞的插画',
    caption: '沿用自 LumiACGN/LumiACGN · 散华礼弥',
    seal: '礼弥',
  },
] as const;
