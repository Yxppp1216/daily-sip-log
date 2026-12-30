export interface LogItem {
  id: string;
  brand: string;
  name: string;
  category?: string;
  rating: number;
  ice?: string;
  price?: number;
  city?: string;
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

// 用户指定保留的品牌：瑞幸、星巴克，加入 Grid、JPG、manner、Peets
export const BRANDS = [
  '全部',
  '瑞幸',
  '星巴克',
  'Grid',
  'JPG',
  'Manner',
  'Peets',
];

export const ICE_OPTIONS = ['正常冰', '少冰', '去冰', '热'];

// 常见咖啡分类
export const CATEGORIES = [
  '美式',
  '拿铁',
  '澳白',
  '卡布奇诺',
  '摩卡',
  'Dirty',
  '冷萃',
  '手冲',
  '浓缩',
  '特调',
];
