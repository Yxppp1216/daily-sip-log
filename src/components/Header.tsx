import { Plus } from 'lucide-react';
import { calculateStats } from '../utils/stats';
import type { LogItem } from '../types';

interface HeaderProps {
  logs: LogItem[];
  onAdd: () => void;
  currentView: string;
}

export const Header = ({ logs, onAdd, currentView }: HeaderProps) => {
  const stats = calculateStats(logs);
  const showSummary = currentView === 'home';

  return (
    <header className="bg-white/80 backdrop-blur-md sticky top-0 z-40 border-b border-blue-100">
      <div className="max-w-6xl mx-auto px-4 py-4">
        {/* 标题行：仅左上角 Coffee（无图标） */}
        <div className="flex items-center justify-between mb-4">
          <h1 className="text-2xl font-bold bg-gradient-to-r from-sky-500 to-blue-700 bg-clip-text text-transparent">
            Coffee
          </h1>
          {showSummary && (
            <button
              onClick={onAdd}
              className="btn-primary flex items-center gap-1.5 px-4 py-2 text-sm"
            >
              <Plus className="w-4 h-4" />
              <span>记录一杯</span>
            </button>
          )}
        </div>

        {/* 4 项汇总：只在首页显示 */}
        {showSummary && (
          <>
            <div className="grid grid-cols-4 gap-2">
              <div className="bg-gradient-to-br from-sky-50 to-blue-100 rounded-xl p-3">
                <div className="text-lg font-bold text-sky-600">{stats.totalCount}</div>
                <div className="text-xs text-sky-700/70 mt-0.5">累计打卡</div>
              </div>
              <div className="bg-gradient-to-br from-blue-50 to-indigo-100 rounded-xl p-3">
                <div className="text-lg font-bold text-indigo-600">{stats.monthlyCount}</div>
                <div className="text-xs text-indigo-700/70 mt-0.5">本月打卡</div>
              </div>
              <div className="bg-gradient-to-br from-indigo-50 to-cyan-100 rounded-xl p-3">
                <div className="text-lg font-bold text-blue-600">¥{stats.totalExpense}</div>
                <div className="text-xs text-blue-700/70 mt-0.5">本月开销</div>
              </div>
              <div className="bg-gradient-to-br from-cyan-50 to-sky-100 rounded-xl p-3">
                <div className="text-lg font-bold text-cyan-600">{stats.visitedBrands}</div>
                <div className="text-xs text-cyan-700/70 mt-0.5">去过咖啡店</div>
              </div>
            </div>

            {/* 大按钮：记录一杯 */}
            <button
              onClick={onAdd}
              className="btn-primary w-full mt-3 py-3.5 text-base flex items-center justify-center gap-2"
            >
              <Plus className="w-5 h-5" />
              <span>记录一杯</span>
            </button>
          </>
        )}
      </div>
    </header>
  );
};
