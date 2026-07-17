import type { LogItem } from '../types';

const STORAGE_KEY = 'daily-sip-log';
const SEARCH_HISTORY_KEY = 'daily-sip-log-search-history';

export const getLogs = (): LogItem[] => {
  try {
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : [];
  } catch {
    return [];
  }
};

export const saveLogs = (logs: LogItem[]): boolean => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(logs));
    return true;
  } catch (error) {
    console.error('保存失败:', error);
    return false;
  }
};

export const addLog = (log: LogItem): boolean => {
  const logs = getLogs();
  logs.unshift(log);
  return saveLogs(logs);
};

export const updateLog = (id: string, updatedLog: Partial<LogItem>): boolean => {
  const logs = getLogs();
  const index = logs.findIndex(log => log.id === id);
  if (index !== -1) {
    logs[index] = { ...logs[index], ...updatedLog };
    return saveLogs(logs);
  }
  return false;
};

export const deleteLog = (id: string): boolean => {
  const logs = getLogs();
  const filtered = logs.filter(log => log.id !== id);
  return saveLogs(filtered);
};

export const compressImage = async (file: File, maxWidth = 800, quality = 0.7): Promise<string> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = (event) => {
      const img = new Image();
      img.onload = () => {
        const canvas = document.createElement('canvas');
        let width = img.width;
        let height = img.height;
        
        if (width > maxWidth) {
          height = (height * maxWidth) / width;
          width = maxWidth;
        }
        
        canvas.width = width;
        canvas.height = height;
        
        const ctx = canvas.getContext('2d');
        if (ctx) {
          ctx.drawImage(img, 0, 0, width, height);
          const compressedDataUrl = canvas.toDataURL('image/jpeg', quality);
          resolve(compressedDataUrl);
        } else {
          reject(new Error('无法创建 Canvas 上下文'));
        }
      };
      img.onerror = () => reject(new Error('图片加载失败'));
      img.src = event.target?.result as string;
    };
    reader.onerror = () => reject(new Error('文件读取失败'));
    reader.readAsDataURL(file);
  });
};

export const generateId = (): string => {
  return Date.now().toString(36) + Math.random().toString(36).substr(2);
};

export const formatDate = (dateString: string): string => {
  const date = new Date(dateString);
  const month = date.getMonth() + 1;
  const day = date.getDate();
  const weekDays = ['日', '一', '二', '三', '四', '五', '六'];
  const weekDay = weekDays[date.getDay()];
  return `${month}月${day}日 周${weekDay}`;
};

export const getTodayString = (): string => {
  const today = new Date();
  const year = today.getFullYear();
  const month = String(today.getMonth() + 1).padStart(2, '0');
  const day = String(today.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
};

export const getYesterdayString = (): string => {
  const yesterday = new Date();
  yesterday.setDate(yesterday.getDate() - 1);
  const year = yesterday.getFullYear();
  const month = String(yesterday.getMonth() + 1).padStart(2, '0');
  const day = String(yesterday.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
};

export const getSearchHistory = (): string[] => {
  try {
    const data = localStorage.getItem(SEARCH_HISTORY_KEY);
    return data ? JSON.parse(data) : [];
  } catch {
    return [];
  }
};

export const addSearchHistory = (search: string): void => {
  try {
    const history = getSearchHistory();
    const filtered = history.filter(h => h !== search);
    filtered.unshift(search);
    const limited = filtered.slice(0, 10);
    localStorage.setItem(SEARCH_HISTORY_KEY, JSON.stringify(limited));
  } catch {
    console.error('保存搜索历史失败');
  }
};

export const clearSearchHistory = (): void => {
  try {
    localStorage.removeItem(SEARCH_HISTORY_KEY);
  } catch {
    console.error('清除搜索历史失败');
  }
};
