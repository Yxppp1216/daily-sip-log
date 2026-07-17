import { Coffee, Plus, LayoutGrid, Calendar } from 'lucide-react';
import { calculateStats } from '../utils/stats';
import type { LogItem } from '../types';

export type ViewType = 'feed' | 'calendar';

interface HeaderProps {
  logs: LogItem[];
  onAdd: () => void;
  currentView: ViewType;
  onViewChange: (view: ViewType) => void;
}

export const Header = ({ logs, onAdd, currentView, onViewChange }: HeaderProps) => {
  const stats = calculateStats(logs);
  
  return (
    <header className="bg-white/80 backdrop-blur-md sticky top-0 z-40 border-b border-gray-100">
      <div className="max-w-6xl mx-auto px-4 py-4">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-gradient-to-br from-amber-400 to-pink-500 rounded-xl flex items-center justify-center shrink-0">
              <Coffee className="w-6 h-6 text-white" />
            </div>
            <div className="min-w-0">
              <h1 className="text-xl font-bold bg-gradient-to-r from-amber-600 to-pink-600 bg-clip-text text-transparent whitespace-nowrap">
                Daily Sip
              </h1>
              <p className="text-xs text-gray-500 truncate">奶茶咖啡随手记</p>
            </div>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <div className="flex bg-gray-100 rounded-full p-1">
              <button
                onClick={() => onViewChange('feed')}
                className={`flex items-center gap-1 px-2.5 py-1 rounded-full transition-all text-xs font-medium ${
                  currentView === 'feed'
                    ? 'bg-white shadow-sm text-amber-600'
                    : 'text-gray-500 hover:text-gray-700'
                }`}
              >
                <LayoutGrid className="w-3.5 h-3.5" />
                <span>列表</span>
              </button>
              <button
                onClick={() => onViewChange('calendar')}
                className={`flex items-center gap-1 px-2.5 py-1 rounded-full transition-all text-xs font-medium ${
                  currentView === 'calendar'
                    ? 'bg-white shadow-sm text-amber-600'
                    : 'text-gray-500 hover:text-gray-700'
                }`}
              >
                <Calendar className="w-3.5 h-3.5" />
                <span>日历</span>
              </button>
            </div>
            <button
              onClick={onAdd}
              className="btn-primary flex items-center gap-1 px-3 py-1 text-xs font-medium"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>记一杯</span>
            </button>
          </div>
        </div>
        
        <div className="grid grid-cols-3 gap-3">
          <div className="bg-gradient-to-br from-amber-50 to-orange-50 rounded-2xl p-4">
            <div className="text-2xl font-bold text-amber-600">{stats.totalCount}</div>
            <div className="text-xs text-amber-700/70 mt-1">累计打卡</div>
          </div>
          <div className="bg-gradient-to-br from-pink-50 to-rose-50 rounded-2xl p-4">
            <div className="text-2xl font-bold text-pink-600">¥{stats.totalExpense}</div>
            <div className="text-xs text-pink-700/70 mt-1">本月开销</div>
          </div>
          <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-2xl p-4">
            <div className="text-lg font-bold text-blue-600 truncate">{stats.topBrand}</div>
            <div className="text-xs text-blue-700/70 mt-1">最佳品牌</div>
          </div>
        </div>
      </div>
    </header>
  );
};
