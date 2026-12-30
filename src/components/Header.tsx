import { Coffee, Plus } from 'lucide-react';
import { calculateStats } from '../utils/stats';
import type { LogItem } from '../types';

interface HeaderProps {
  logs: LogItem[];
  onAdd: () => void;
}

export const Header = ({ logs, onAdd }: HeaderProps) => {
  const stats = calculateStats(logs);

  return (
    <header className="bg-white/80 backdrop-blur-md sticky top-0 z-40 border-b border-blue-100">
      <div className="max-w-6xl mx-auto px-4 py-4">
        {/* 标题行：仅左上角 Coffee */}
        <div className="flex items-center gap-2 mb-4">
          <div className="w-10 h-10 bg-gradient-to-br from-sky-400 to-blue-600 rounded-xl flex items-center justify-center shrink-0">
            <Coffee className="w-6 h-6 text-white" />
          </div>
          <h1 className="text-2xl font-bold bg-gradient-to-r from-sky-500 to-blue-700 bg-clip-text text-transparent">
            Coffee
          </h1>
        </div>

        {/* 4 项汇总 */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          <div className="bg-gradient-to-br from-sky-50 to-blue-100 rounded-2xl p-3">
            <div className="text-xl font-bold text-sky-600">{stats.totalCount}</div>
            <div className="text-xs text-sky-700/70 mt-1">累计打卡</div>
          </div>
          <div className="bg-gradient-to-br from-blue-50 to-indigo-100 rounded-2xl p-3">
            <div className="text-xl font-bold text-blue-600">¥{stats.totalExpense}</div>
            <div className="text-xs text-blue-700/70 mt-1">本月开销</div>
          </div>
          <div className="bg-gradient-to-br from-indigo-50 to-sky-100 rounded-2xl p-3">
            <div className="text-xl font-bold text-indigo-600">{stats.monthlyCount}</div>
            <div className="text-xs text-indigo-700/70 mt-1">本月打卡</div>
          </div>
          <div className="bg-gradient-to-br from-cyan-50 to-sky-100 rounded-2xl p-3">
            <div className="text-xl font-bold text-cyan-600">{stats.visitedBrands}</div>
            <div className="text-xs text-cyan-700/70 mt-1">去过咖啡店</div>
          </div>
        </div>

        {/* 大按钮：记录一杯 */}
        <button
          onClick={onAdd}
          className="btn-primary w-full mt-4 py-4 text-base flex items-center justify-center gap-2"
        >
          <Plus className="w-5 h-5" />
          <span>记录一杯</span>
        </button>
      </div>
    </header>
  );
};
