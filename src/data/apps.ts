import appStore from './app-store.json';

export type Platform = 'iOS' | 'Android' | 'Web';

export interface AppInfo {
  id: string;
  name: string;
  tagline: string;
  description: string;
  color: string;
  bgColor: string;
  icon: string;
  contactEmail: string;
  platforms: Platform[];
  version?: string;
  releaseDate?: string;
  appStoreId?: string;
  appStoreUrl?: string;
  playStoreUrl?: string;
  pages: {
    support: boolean;
    privacy: boolean;
    terms: boolean;
    tokushoho: boolean;
  };
  released: boolean;
  // Announced apps that are listed with the others before the store release.
  comingSoon?: boolean;
  // Tools for local businesses are listed apart from the everyday-life apps.
  business?: boolean;
  thumbnail?: { src: string; alt: string };
  status?: string;
}

export const apps: Record<string, AppInfo> = {
  picolle: {
    id: 'picolle',
    name: 'Picolle.',
    tagline: 'お子さまの作品を、美術館の展示風に。',
    description: 'お子さまの絵や工作を撮って「個展」に。AI学芸員ルゥのメモ、制作時の年齢記録、家族共有で、小さな芸術家の成長を残せるアプリです。',
    color: 'picolle',
    bgColor: 'picolle-bg',
    icon: '/images/picolle-icon.png',
    contactEmail: 'support@daywizz.com',
    platforms: ['iOS'],
    version: `v${appStore.picolle.version}`,
    releaseDate: appStore.picolle.releaseDate,
    appStoreId: appStore.picolle.id,
    appStoreUrl: 'https://apps.apple.com/jp/app/id6758279279',
    pages: { support: true, privacy: true, terms: true, tokushoho: true },
    released: true,
    thumbnail: { src: '/images/thumb-picolle.webp', alt: 'Picolle. こどもの作品を小さな美術館に。' },
  },
  pawsteps: {
    id: 'pawsteps',
    name: 'PawSteps',
    tagline: 'かわいい犬と歩く、習慣がつづく歩数計',
    description: '15犬種と猫・午のキャラクターと一緒に歩き、ミッションやごはん、日々変わるセリフを楽しみながら健康習慣を育てる歩数計アプリです。',
    color: 'pawsteps',
    bgColor: 'pawsteps-bg',
    icon: '/images/pawsteps-icon.png',
    contactEmail: 'support@daywizz.com',
    platforms: ['iOS'],
    version: `v${appStore.pawsteps.version}`,
    releaseDate: appStore.pawsteps.releaseDate,
    appStoreId: appStore.pawsteps.id,
    appStoreUrl: 'https://apps.apple.com/jp/app/id6747422609',
    pages: { support: true, privacy: true, terms: true, tokushoho: true },
    released: true,
    thumbnail: { src: '/images/thumb-pawsteps.webp', alt: 'PawSteps 歩くほど、相棒が喜ぶ。' },
  },
  // On release: set appStoreId / appStoreUrl / releaseDate, set released: true,
  // and remove comingSoon and status.
  'kake-chizu': {
    id: 'kake-chizu',
    name: 'かけーちず',
    tagline: '家族のつながりを、もっと身近に。',
    description: '家族の写真やプロフィールを登録して、世代を超えたつながりを見やすい家系図に。誕生日や記念日、お祝いの記録もまとめて管理できるアプリです。',
    color: 'kake-chizu',
    bgColor: 'kake-chizu-bg',
    icon: '/images/kake-chizu/icon.png',
    contactEmail: 'support@daywizz.com',
    platforms: ['iOS'],
    appStoreUrl: undefined,
    pages: { support: true, privacy: true, terms: true, tokushoho: true },
    released: false,
    comingSoon: true,
    thumbnail: { src: '/images/thumb-kake-chizu.webp', alt: 'かけーちず 家族のつながりを、もっと身近に。' },
    status: '近日公開',
  },
  nagalane: {
    id: 'nagalane',
    name: 'ナガレーン',
    tagline: '業務の流れを、文章から図に。',
    description: '事業者や、事業者を支援するコンサルタント向けに、業務フローを文章から図にし、課題と紐づけて版管理するクラウドサービスです。',
    color: 'nagalane',
    bgColor: 'nagalane-bg',
    icon: '/images/nagalane-icon.svg',
    contactEmail: 'support@daywizz.com',
    platforms: ['Web'],
    releaseDate: '2026-12-27',
    pages: { support: false, privacy: true, terms: true, tokushoho: true },
    released: true,
    thumbnail: { src: '/images/thumb-nagalane.webp', alt: 'ナガレーン 業務の流れを、文章から図に。' },
    status: '招待制の先行提供',
    business: true,
  },
  omiya: {
    id: 'omiya',
    name: 'omiya',
    tagline: '日本のおみやげ文化を世界へ',
    description: '訪日観光客向けのお土産紹介アプリです。',
    color: 'omiya',
    bgColor: 'omiya-bg',
    icon: '',
    contactEmail: 'shintaro@daywizz.com',
    platforms: ['iOS', 'Android'],
    pages: { support: false, privacy: false, terms: false, tokushoho: false },
    released: false,
  },
};

export const appList = Object.values(apps);
// Most recently updated first (ISO dates compare correctly as strings)
export const releasedProducts = appList
  .filter(app => app.released)
  .sort((a, b) => (b.releaseDate ?? '').localeCompare(a.releaseDate ?? ''));
export const releasedApps = releasedProducts.filter(app => !app.business);
// Released apps first, then the announced ones.
export const listedApps = [...releasedApps, ...appList.filter(app => app.comingSoon)];
export const businessTools = releasedProducts.filter(app => app.business);
