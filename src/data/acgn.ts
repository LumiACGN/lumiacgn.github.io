export interface GalleryArtwork {
  id: string;
  title: string;
  series: string;
  src: string;
  alt: string;
  description: string;
  ratio: 'portrait' | 'landscape';
}

export interface CharacterCard {
  id: string;
  name: string;
  work: string;
  tag: string;
  note: string;
  placeholder?: boolean;
}

export type AcgnLogKind = '追番中' | '已补完' | 'Galgame' | '占位示例';

export interface AcgnLogEntry {
  id: string;
  title: string;
  kind: AcgnLogKind;
  year: string;
  score: string;
  note: string;
  placeholder?: boolean;
}

export const GALLERY_ARTWORKS: GalleryArtwork[] = [
  {
    id: 'hero-sakura-girl',
    title: '墨夜樱 · 檐下月',
    series: '站内原创主视觉',
    src: '/images/hero-sakura-girl.jpg',
    alt: '月夜樱枝下身着墨色羽织的黑长直二次元美少女',
    description: '为本站点「墨染樱」主题绘制的竖幅主视觉：黑长直、绯粉眼眸、檐下月晕与飘落樱瓣。',
    ratio: 'portrait',
  },
  {
    id: 'sankarea',
    title: '散华礼弥 · 绣球花与和伞',
    series: 'LumiACGN 主页珍藏',
    src: '/images/sankarea.jpg',
    alt: '散华礼弥坐在绣球花丛与和伞旁的插画',
    description: '延续自 LumiACGN/LumiACGN 世界观卡的核心插画——随时可在 /about/ 的舞台区再次相遇。',
    ratio: 'landscape',
  },
  {
    id: 'acgn-shrine-banner',
    title: '深夜书斋 · 樱落窗台',
    series: '站内原创横幅',
    src: '/images/acgn-shrine-banner.jpg',
    alt: '窗外是月夜樱花、桌前有机械键盘与热茶的二次元美少女',
    description: '程序员与二次元的交汇时刻：窗外是墨夜落樱，桌上是淡樱粉键帽与尚未写完的梦。',
    ratio: 'landscape',
  },
];

export const FAVORITE_CHARACTERS: CharacterCard[] = [
  {
    id: 'sankarea-rea',
    name: '散华礼弥',
    work: '《散华礼弥》',
    tag: 'LumiACGN 主页常驻',
    note: '黑长直、绯色瞳孔与绣球花间的温柔笑容——永远是主页世界观卡里的第一位女主角。',
  },
  {
    id: 'yuki-yuna',
    name: '结城友奈',
    work: '《结城友奈是勇者》',
    tag: '勇者部精神',
    note: '「勇者部六条」的来源。哪怕世界有时严苛，也要打好招呼、吃好睡好、不要放弃。',
  },
  {
    id: 'placeholder-char-1',
    name: '[本命席位 · 待填写]',
    work: '《你最喜欢的作品名》',
    tag: '占位卡片',
    note: '可以在 src/data/acgn.ts 中替换成你心目中的妹妹系、黑长直或银发美少女，写下一句偏爱理由。',
    placeholder: true,
  },
  {
    id: 'placeholder-char-2',
    name: '[本命席位 · 待填写]',
    work: '《Galgame / 轻小说角色》',
    tag: '占位卡片',
    note: '预留用于补充角色出处、印象曲、名台词，或搭配对应的本地高清插画卡片。',
    placeholder: true,
  },
];

export const ACGN_LOGS: AcgnLogEntry[] = [
  {
    id: 'log-sankarea',
    title: '《散华礼弥》',
    kind: '已补完',
    year: '常驻重温',
    score: '殿堂',
    note: '占位备注：可补充初遇时间、最喜欢的 ED 或截图感想。',
  },
  {
    id: 'log-yuyuyu',
    title: '《结城友奈是勇者》',
    kind: '已补完',
    year: '常驻重温',
    score: '殿堂',
    note: '勇者部六条的精神原点。适合深夜写完代码后重新翻阅。',
  },
  {
    id: 'log-placeholder-watching',
    title: '[追番占位 · 本季新番标题]',
    kind: '追番中',
    year: '2026',
    score: '-- / 10',
    note: '在 src/data/acgn.ts 里更新进度、放送星期与简评即可。',
    placeholder: true,
  },
  {
    id: 'log-placeholder-gal-1',
    title: '[Galgame 占位 · 樱之诗 / 任选]',
    kind: 'Galgame',
    year: '待补完',
    score: '-- / 10',
    note: '预留用于记录通关路线、最喜欢的女主与配乐印象。',
    placeholder: true,
  },
  {
    id: 'log-placeholder-gal-2',
    title: '[占位示例 · 妹妹系作品合集]',
    kind: '占位示例',
    year: '长期',
    score: '∞',
    note: '和 /about/ 的「妹控二十条」挂轴遥相呼应的私心书单。',
    placeholder: true,
  },
];
