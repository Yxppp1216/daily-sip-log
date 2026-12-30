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
    <header className="bg-white/80 backdrop-blur-md sticky top-0 z-40 border-b border-[#E5D9C9]">
      <div className="max-w-6xl mx-auto px-4 py-4">
        {/* 标题行：仅左上角 Coffee */}
        <div className="mb-4">
          <h1 className="text-2xl font-bold text-[#29231F]">
            Coffee
          </h1>
        </div>

        {/* 4 项汇总：只在首页显示 */}
        {showSummary && (
          <>
            <div className="grid grid-cols-4 gap-2">
              <div className="bg-[#F5F1E9] rounded-lg p-3">
                <div className="text-lg font-bold text-[#604536]">{stats.totalCount}</div>
                <div className="text-xs text-[#A68B72] mt-0.5">累计打卡</div>
              </div>
              <div className="bg-[#F5F1E9] rounded-lg p-3">
                <div className="text-lg font-bold text-[#604536]">{stats.monthlyCount}</div>
                <div className="text-xs text-[#A68B72] mt-0.5">本月打卡</div>
              </div>
              <div className="bg-[#F5F1E9] rounded-lg p-3">
                <div className="text-lg font-bold text-[#604536]">¥{stats.totalExpense}</div>
                <div className="text-xs text-[#A68B72] mt-0.5">本月开销</div>
              </div>
              <div className="bg-[#F5F1E9] rounded-lg p-3">
                <div className="text-lg font-bold text-[#604536]">{stats.visitedBrands}</div>
                <div className="text-xs text-[#A68B72] mt-0.5">去过咖啡店</div>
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
