import { Coffee, Sparkles, Leaf, Zap, Moon, Cloud, Sun, Flame, Droplets, LayoutGrid } from 'lucide-react';

interface BrandLogoProps {
  brand: string;
  size?: number;
}

const LOCAL_LOGOS: Record<string, string> = {
  '星巴克': '/logos/星巴克logo.svg',
  '喜茶': '/logos/icon_喜茶.svg',
  '瑞幸': '/logos/icon_瑞幸咖啡-copy.svg',
  '瑞幸咖啡': '/logos/icon_瑞幸咖啡-copy.svg',
  '霸王茶姬': '/logos/霸王茶姬.svg',
  '茶颜悦色': '/logos/茶颜悦色.svg',
  '蜜雪冰城': '/logos/蜜雪冰城.svg',
  '古茗': '/logos/古茗.svg',
  '奈雪的茶': '/logos/奈雪的茶-04.svg',
  '一点点': '/logos/一点点.jpg',
  '库迪': '/logos/库迪咖啡.svg',
  '库迪咖啡': '/logos/库迪咖啡.svg',
  'Manner': '/logos/Manner.png',
  'MStand': '/logos/MStand-logo.svg',
  'Peets': '/logos/Peets.jpg',
  '煲珠公': '/logos/煲珠公.webp',
  '麒麟大口茶': '/logos/麒麟大口茶.jpeg',
  'jpg咖啡': '/logos/JPG.png',
  'JPG': '/logos/JPG.png',
  '茶百道': '/logos/茶百道.png',
  '茶救星球': '/logos/茶救星球.webp',
  '茉莉奶白': '/logos/茉莉奶白.jpg',
  '茉酸奶': '/logos/茉酸奶.jpg',
  '阿嫲手作': '/logos/阿嫲手作.png',
  'koi': '/logos/koi.jpg',
};

const BRAND_LOGOS: Record<string, { icon: typeof Coffee; color: string; bgColor: string }> = {
  '瑞幸': { icon: Sparkles, color: '#00B060', bgColor: '#E8F8EF' },
  'Grid': { icon: LayoutGrid, color: '#0284c7', bgColor: '#E0F2FE' },
  '霸王茶姬': { icon: Flame, color: '#D4AF37', bgColor: '#FFF8E7' },
  '蜜雪冰城': { icon: Sun, color: '#FF6B6B', bgColor: '#FFEBEB' },
  '古茗': { icon: Droplets, color: '#4ECDC4', bgColor: '#E8F9F7' },
  '奈雪的茶': { icon: Leaf, color: '#2ECC71', bgColor: '#E8F8ED' },
  '一点点': { icon: Zap, color: '#FF6B35', bgColor: '#FFF0E6' },
  '库迪': { icon: Moon, color: '#6C5CE7', bgColor: '#F5F2FF' },
  'MStand': { icon: Cloud, color: '#1ABC9C', bgColor: '#E8F6F3' },
  'Peets': { icon: Coffee, color: '#8B4513', bgColor: '#F5EEE6' },
  '煲珠公': { icon: Droplets, color: '#9B59B6', bgColor: '#F5EEF8' },
  '麒麟大口茶': { icon: Flame, color: '#E67E22', bgColor: '#FEF5E7' },
};

export const BrandLogo = ({ brand, size = 24 }: BrandLogoProps) => {
  const localPath = LOCAL_LOGOS[brand];
  
  if (localPath) {
    return (
      <img
        src={localPath}
        alt={brand}
        className="object-contain rounded-full"
        style={{
          width: size,
          height: size,
          backgroundColor: '#FFFFFF',
        }}
        onError={(e) => {
          const target = e.target as HTMLImageElement;
          target.style.display = 'none';
        }}
      />
    );
  }
  
  const logoConfig = BRAND_LOGOS[brand];
  
  if (logoConfig) {
    const Icon = logoConfig.icon;
    return (
      <div
        className="rounded-full flex items-center justify-center"
        style={{
          backgroundColor: logoConfig.bgColor,
          width: size,
          height: size,
        }}
      >
        <Icon
          size={size * 0.55}
          style={{ color: logoConfig.color }}
        />
      </div>
    );
  }
  
  const initial = brand.charAt(0);
  return (
    <div
      className="rounded-full flex items-center justify-center bg-gradient-to-br from-amber-100 to-pink-100"
      style={{ width: size, height: size }}
    >
      <span className="text-amber-500 font-bold text-sm" style={{ fontSize: size * 0.4 }}>
        {initial}
      </span>
    </div>
  );
};

export const getBrandColor = (brand: string): string => {
  if (LOCAL_LOGOS[brand]) {
    if (brand === '星巴克') return '#00704A';
    if (brand === '喜茶') return '#1A1A1A';
    if (brand === '瑞幸' || brand === '瑞幸咖啡') return '#00B060';
    if (brand === '霸王茶姬') return '#D4AF37';
    if (brand === '茶颜悦色') return '#C91818';
    if (brand === '蜜雪冰城') return '#FF6B6B';
    if (brand === '古茗') return '#4ECDC4';
    if (brand === '奈雪的茶') return '#2ECC71';
    if (brand === '一点点') return '#FF6B35';
    if (brand === '库迪' || brand === '库迪咖啡') return '#6C5CE7';
    if (brand === 'Manner') return '#1A1A1A';
    if (brand === 'MStand') return '#1ABC9C';
    if (brand === 'Peets') return '#8B4513';
    if (brand === '煲珠公') return '#9B59B6';
    if (brand === '麒麟大口茶') return '#E67E22';
    if (brand === 'jpg咖啡' || brand === 'JPG') return '#1A1A1A';
    if (brand === '茶百道') return '#FF6B6B';
    if (brand === '茶救星球') return '#4ECDC4';
    if (brand === '茉莉奶白') return '#2ECC71';
    if (brand === '茉酸奶') return '#4ECDC4';
    if (brand === '阿嫲手作') return '#8B4513';
    if (brand === 'koi') return '#FF6B35';
  }
  return BRAND_LOGOS[brand]?.color || '#F59E0B';
};

export const getBrandBgColor = (brand: string): string => {
  if (LOCAL_LOGOS[brand]) {
    return '#FFFFFF';
  }
  return BRAND_LOGOS[brand]?.bgColor || '#FFFBEB';
};
