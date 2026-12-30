import { useState, useMemo } from 'react';
import { MapPin, Trophy, Store } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { filterLogsByPeriod, getPeriodStats, type PeriodType } from '../utils/stats';
import type { LogItem } from '../types';

interface StatsViewProps {
  logs: LogItem[];
}

export const StatsView = ({ logs }: StatsViewProps) => {
  const [period, setPeriod] = useState<PeriodType>('all');

  const periodLogs = useMemo(() => filterLogsByPeriod(logs, period), [logs, period]);
  const stats = useMemo(() => getPeriodStats(periodLogs), [periodLogs]);

  const periodTabs: { key: PeriodType; label: string }[] = [
    { key: 'all', label: '全部' },
    { key: 'year', label: '本年' },
    { key: 'month', label: '本月' },
  ];

  const top3Medals = ['🥇', '🥈', '🥉'];

  return (
    <div className="space-y-6 pb-24">
      {/* 时间段切换 */}
      <div className="flex bg-white/60 backdrop-blur-sm rounded-full p-1 self-start">
        {periodTabs.map(tab => (
          <button
            key={tab.key}
            onClick={() => setPeriod(tab.key)}
            className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all ${
              period === tab.key
                ? 'bg-gradient-to-r from-sky-500 to-blue-600 text-white shadow-sm'
                : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* 核心数据卡片 */}
      <div className="grid grid-cols-3 gap-3">
        <div className="bg-gradient-to-br from-sky-50 to-blue-100 rounded-2xl p-4 text-center">
          <div className="text-2xl font-bold text-sky-600">{stats.totalCount}</div>
          <div className="text-xs text-sky-700/70 mt-1">记录数</div>
        </div>
        <div className="bg-gradient-to-br from-blue-50 to-indigo-100 rounded-2xl p-4 text-center">
          <div className="text-2xl font-bold text-blue-600">{stats.visitedBrands}</div>
          <div className="text-xs text-blue-700/70 mt-1">去过咖啡店</div>
        </div>
        <div className="bg-gradient-to-br from-indigo-50 to-cyan-100 rounded-2xl p-4 text-center">
          <div className="text-xl font-bold text-indigo-600">¥{stats.totalExpense}</div>
          <div className="text-xs text-indigo-700/70 mt-1">总花费</div>
        </div>
      </div>

      {/* 常去咖啡店 Top3 */}
      <div className="bg-white/80 backdrop-blur-md rounded-2xl p-5">
        <h3 className="text-base font-bold text-gray-800 mb-4 flex items-center gap-2">
          <Trophy className="w-5 h-5 text-amber-500" />
          常去咖啡店 Top 3
        </h3>
        {stats.topBrands.length === 0 ? (
          <p className="text-gray-400 text-sm text-center py-4">暂无数据</p>
        ) : (
          <div className="space-y-3">
            {stats.topBrands.map(([brand, count], index) => (
              <div
                key={brand}
                className="flex items-center gap-3 bg-sky-50/50 rounded-xl p-3"
              >
                <span className="text-xl w-7 text-center">{top3Medals[index]}</span>
                <BrandLogo brand={brand} size={32} />
                <div className="flex-1">
                  <div className="text-sm font-medium text-gray-800">{brand}</div>
                  <div className="mt-1 h-2 bg-blue-100 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-sky-400 to-blue-500 rounded-full"
                      style={{
                        width: `${Math.min(100, (count / stats.topBrands[0][1]) * 100)}%`,
                      }}
                    />
                  </div>
                </div>
                <div className="text-sm font-bold text-sky-600">{count} 次</div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* 去过的城市 */}
      <div className="bg-white/80 backdrop-blur-md rounded-2xl p-5">
        <h3 className="text-base font-bold text-gray-800 mb-4 flex items-center gap-2">
          <MapPin className="w-5 h-5 text-sky-500" />
          去过的城市
        </h3>
        {stats.cities.length === 0 ? (
          <p className="text-gray-400 text-sm text-center py-4">暂无城市记录</p>
        ) : (
          <div className="flex flex-wrap gap-2">
            {stats.cities.map(([city, count]) => (
              <span
                key={city}
                className="tag tag-param px-3 py-1.5 text-sm"
              >
                {city} · {count} 次
              </span>
            ))}
          </div>
        )}
      </div>

      {/* 咖啡店全览 */}
      <div className="bg-white/80 backdrop-blur-md rounded-2xl p-5">
        <h3 className="text-base font-bold text-gray-800 mb-4 flex items-center gap-2">
          <Store className="w-5 h-5 text-blue-500" />
          所有咖啡店
        </h3>
        {periodLogs.length === 0 ? (
          <p className="text-gray-400 text-sm text-center py-4">暂无数据</p>
        ) : (
          <div className="grid grid-cols-3 gap-2">
            {Object.entries(
              periodLogs.reduce((acc, log) => {
                acc[log.brand] = (acc[log.brand] || 0) + 1;
                return acc;
              }, {} as Record<string, number>)
            )
              .sort((a, b) => b[1] - a[1])
              .map(([brand, count]) => (
                <div
                  key={brand}
                  className="flex flex-col items-center gap-1 p-2 bg-sky-50/50 rounded-xl"
                >
                  <BrandLogo brand={brand} size={28} />
                  <span className="text-xs text-gray-600 text-center">{brand}</span>
                  <span className="text-xs font-bold text-sky-600">{count}</span>
                </div>
              ))}
          </div>
        )}
      </div>
    </div>
  );
};
