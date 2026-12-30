import type { LogItem } from '../types';

// 计算总记录数、本月开销、本月打卡数、去过咖啡店数量
export const calculateStats = (logs: LogItem[]) => {
  const totalCount = logs.length;

  const currentMonth = new Date().getMonth();
  const currentYear = new Date().getFullYear();

  const monthlyLogs = logs.filter(log => {
    const date = new Date(log.createdAt);
    return date.getMonth() === currentMonth && date.getFullYear() === currentYear;
  });

  const totalExpense = monthlyLogs.reduce((sum, log) => sum + (log.price || 0), 0);
  const monthlyCount = monthlyLogs.length;

  const visitedBrands = new Set(logs.map(log => log.brand)).size;

  return {
    totalCount,
    totalExpense: totalExpense.toFixed(2),
    monthlyCount,
    visitedBrands,
  };
};

export type PeriodType = 'all' | 'year' | 'month';

export const filterLogsByPeriod = (logs: LogItem[], period: PeriodType): LogItem[] => {
  const now = new Date();
  if (period === 'all') return logs;
  if (period === 'year') {
    return logs.filter(log => new Date(log.createdAt).getFullYear() === now.getFullYear());
  }
  return logs.filter(log => {
    const d = new Date(log.createdAt);
    return d.getFullYear() === now.getFullYear() && d.getMonth() === now.getMonth();
  });
};

// 统计结果
export const getPeriodStats = (logs: LogItem[]) => {
  const totalCount = logs.length;
  const totalExpense = logs.reduce((sum, log) => sum + (log.price || 0), 0);
  const visitedBrands = new Set(logs.map(l => l.brand)).size;

  const brandCounts: Record<string, number> = {};
  logs.forEach(log => {
    brandCounts[log.brand] = (brandCounts[log.brand] || 0) + 1;
  });

  const topBrands = Object.entries(brandCounts)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 3);

  // 咖啡分类统计
  const categoryCounts: Record<string, number> = {};
  logs.forEach(log => {
    if (log.category && log.category.trim()) {
      categoryCounts[log.category.trim()] = (categoryCounts[log.category.trim()] || 0) + 1;
    }
  });

  const topCategories = Object.entries(categoryCounts)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 3);

  const cityCounts: Record<string, number> = {};
  logs.forEach(log => {
    if (log.city && log.city.trim()) {
      cityCounts[log.city.trim()] = (cityCounts[log.city.trim()] || 0) + 1;
    }
  });

  const cities = Object.entries(cityCounts)
    .sort((a, b) => b[1] - a[1]);

  return {
    totalCount,
    totalExpense: totalExpense.toFixed(2),
    visitedBrands,
    topBrands,
    topCategories,
    cities,
  };
};
