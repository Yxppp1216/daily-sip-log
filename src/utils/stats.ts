import type { LogItem } from '../types';

export const calculateStats = (logs: LogItem[]) => {
  const totalCount = logs.length;
  
  const currentMonth = new Date().getMonth();
  const currentYear = new Date().getFullYear();
  const monthlyLogs = logs.filter(log => {
    const date = new Date(log.createdAt);
    return date.getMonth() === currentMonth && date.getFullYear() === currentYear;
  });
  
  const totalExpense = monthlyLogs.reduce((sum, log) => sum + (log.price || 0), 0);
  
  const brandCounts: Record<string, number> = {};
  logs.forEach(log => {
    brandCounts[log.brand] = (brandCounts[log.brand] || 0) + 1;
  });
  
  let topBrand = '';
  let maxCount = 0;
  Object.entries(brandCounts).forEach(([brand, count]) => {
    if (count > maxCount) {
      maxCount = count;
      topBrand = brand;
    }
  });
  
  return {
    totalCount,
    totalExpense: totalExpense.toFixed(2),
    topBrand: topBrand || '暂无'
  };
};
