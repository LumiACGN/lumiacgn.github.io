import type { ImageMetadata } from 'astro';
import nightImg from '../assets/illustrations/night.jpg';
import bouquetImg from '../assets/illustrations/bouquet.jpg';
import portraitImg from '../assets/illustrations/portrait.jpg';

export interface Illustration {
  src: ImageMetadata;
  alt: string;
  caption: string;
  seal: string;
  pos: string;
  credit: {
    artist: string;
    source: string;
  };
}

export const ILLUSTRATIONS = {
  night: {
    src: nightImg,
    alt: '暗夜蓝光下的二次元少女侧影',
    caption: '个人收藏 · 夜色',
    seal: '墨樱',
    pos: '54% 22%',
    credit: { artist: '', source: '' },
  },
  bouquet: {
    src: bouquetImg,
    alt: '手持向日葵花束的二次元少女插画',
    caption: '个人收藏 · 花束',
    seal: '素笺',
    pos: 'center 18%',
    credit: { artist: '', source: '' },
  },
  portrait: {
    src: portraitImg,
    alt: '个人收藏二次元角色立绘',
    caption: '个人收藏 · 晴昼',
    seal: '路弥',
    pos: 'center 18%',
    credit: { artist: '', source: '' },
  },
} satisfies Record<string, Illustration>;

export type IllustrationKey = keyof typeof ILLUSTRATIONS;

export const HERO_ART = {
  dark: 'night',
  light: 'bouquet',
} satisfies Record<'dark' | 'light', IllustrationKey>;
