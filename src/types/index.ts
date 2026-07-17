export interface LogItem {
  id: string;
  brand: string;
  name: string;
  rating: number;
  sweetness?: string;
  ice?: string;
  price?: number;
  comment?: string;
  imageUrl?: string;
  createdAt: string;
}

export type SortType = 'latest' | 'highest';

export interface FilterOptions {
  search: string;
  brand: string;
  date: string;
  sort: SortType;
}

export const BRANDS = ['全部', '瑞幸', '霸王茶姬', '喜茶', '星巴克', '蜜雪冰城', '古茗', '茶颜悦色', '奈雪的茶', '一点点'];

export const SWEETNESS_OPTIONS = ['正常糖', '少糖', '半糖', '微糖', '不另外加糖'];

export const ICE_OPTIONS = ['正常冰', '少冰', '去冰', '热'];
