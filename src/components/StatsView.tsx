import { useState, useMemo } from 'react';
import { MapPin, Trophy, Store, Heart } from 'lucide-react';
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
    <div className="space-y-4 pb-24">
      {/* 时间段切换：占满一排，无圆角 */}
      <div className="grid grid-cols-3 gap-0 bg-white/60 backdrop-blur-sm overflow-hidden rounded-lg">
        {periodTabs.map(tab => (
          <button
            key={tab.key}
            onClick={() => setPeriod(tab.key)}
            className={`py-2.5 text-sm font-medium transition-all ${
              period === tab.key
                ? 'bg-gradient-to-r from-sky-500 to-blue-600 text-white'
                : 'text-gray-500 hover:text-gray-700 hover:bg-blue-50'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* 核心数据卡片 */}
      <div className="grid grid-cols-3 gap-2">
        <div className="bg-gradient-to-br from-sky-50 to-blue-100 rounded-lg p-3 text-center">
          <div className="text-xl font-bold text-sky-600">{stats.totalCount}</div>
          <div className="text-xs text-sky-700/70 mt-1">记录数</div>
        </div>
        <div className="bg-gradient-to-br from-blue-50 to-indigo-100 rounded-lg p-3 text-center">
          <div className="text-xl font-bold text-blue-600">{stats.visitedBrands}</div>
          <div className="text-xs text-blue-700/70 mt-1">去过咖啡店</div>
        </div>
        <div className="bg-gradient-to-br from-indigo-50 to-cyan-100 rounded-lg p-3 text-center">
          <div className="text-lg font-bold text-indigo-600">¥{stats.totalExpense}</div>
          <div className="text-xs text-indigo-700/70 mt-1">总花费</div>
        </div>
      </div>

      {/* 常去咖啡店 Top3 */}
      <div className="bg-white/80 backdrop-blur-md rounded-lg p-4">
        <h3 className="text-base font-bold text-gray-800 mb-3 flex items-center gap-2">
          <Trophy className="w-5 h-5 text-amber-500" />
          常去咖啡店 Top 3
        </h3>
        {stats.topBrands.length === 0 ? (
          <p className="text-gray-400 text-sm text-center py-4">暂无数据</p>
        ) : (
          <div className="space-y-2">
            {stats.topBrands.map(([brand, count], index) => (
              <div
                key={brand}
                className="flex items-center gap-3 bg-sky-50/50 rounded-lg p-2.5"
              >
                <span className="text-lg w-6 text-center">{top3Medals[index]}</span>
                <BrandLogo brand={brand} size={30} />
                <div className="flex-1">
                  <div className="text-sm font-medium text-gray-800">{brand}</div>
                  <div className="mt-1 h-1.5 bg-blue-100 rounded-full overflow-hidden">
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

      {/* 最受欢迎分类 Top3 */}
      <div className="bg-white/80 backdrop-blur-md rounded-lg p-4">
        <h3 className="text-base font-bold text-gray-800 mb-3 flex items-center gap-2">
          <Heart className="w-5 h-5 text-rose-500" />
          最爱喝的分类 Top 3
        </h3>
        {stats.topCategories.length === 0 ? (
          <p className="text-gray-400 text-sm text-center py-4">暂无分类数据</p>
        ) : (
          <div className="space-y-2">
            {stats.topCategories.map(([cat, count], index) => (
              <div
                key={cat}
                className="flex items-center gap-3 bg-rose-50/50 rounded-lg p-2.5"
              >
                <span className="text-lg w-6 text-center">{top3Medals[index]}</span>
                <div className="flex-1">
                  <div className="text-sm font-medium text-gray-800">{cat}</div>
                  <div className="mt-1 h-1.5 bg-rose-100 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-rose-400 to-pink-500 rounded-full"
                      style={{
                        width: `${Math.min(100, (count / stats.topCategories[0][1]) * 100)}%`,
                      }}
                    />
                  </div>
                </div>
                <div className="text-sm font-bold text-rose-600">{count} 次</div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* 去过的城市：每个城市占一排 */}
      <div className="bg-white/80 backdrop-blur-md rounded-lg p-4">
        <h3 className="text-base font-bold text-gray-800 mb-3 flex items-center gap-2">
          <MapPin className="w-5 h-5 text-sky-500" />
          去过的城市
        </h3>
        {stats.cities.length === 0 ? (
          <p className="text-gray-400 text-sm text-center py-4">暂无城市记录</p>
        ) : (
          <div className="space-y-2">
            {stats.cities.map(([city, count]) => (
              <div
                key={city}
                className="flex items-center justify-between bg-sky-50/50 rounded-lg px-3 py-2.5"
              >
                <span className="text-sm font-medium text-gray-800 flex items-center gap-1.5">
                  <MapPin className="w-4 h-4 text-sky-500" />
                  {city}
                </span>
                <span className="text-sm font-bold text-sky-600">{count} 杯</span>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* 城市分布地图 */}
      {stats.cities.length > 0 && (
        <div className="bg-white/80 backdrop-blur-md rounded-lg p-4">
          <h3 className="text-base font-bold text-gray-800 mb-3">城市分布</h3>
          <div className="relative bg-gradient-to-br from-sky-50 to-blue-50 rounded-lg h-64 overflow-hidden">
            {/* 简化的中国地图轮廓背景 */}
            <div className="absolute inset-0 opacity-20">
              <div className="w-full h-full flex items-center justify-center">
                <span className="text-8xl text-sky-300">🗺️</span>
              </div>
            </div>
            {/* 城市标记点 */}
            <div className="absolute inset-0">
              {stats.cities.map(([city, count], index) => {
                // 根据城市数量按比例分布位置（模拟）
                const positions = [
                  { top: '20%', left: '30%' },
                  { top: '35%', left: '50%' },
                  { top: '25%', left: '70%' },
                  { top: '55%', left: '40%' },
                  { top: '60%', left: '65%' },
                  { top: '45%', left: '80%' },
                  { top: '70%', left: '55%' },
                ];
                const pos = positions[index % positions.length];
                const size = Math.max(16, Math.min(48, count * 8));
                return (
                  <div
                    key={city}
                    className="absolute transform -translate-x-1/2 -translate-y-1/2 flex flex-col items-center"
                    style={{ top: pos.top, left: pos.left }}
                  >
                    <div
                      className="rounded-full bg-gradient-to-br from-sky-400 to-blue-600 flex items-center justify-center text-white font-bold shadow-lg animate-pulse"
                      style={{ width: size, height: size, fontSize: Math.max(8, size * 0.3) }}
                    >
                      {count}
                    </div>
                    <span className="text-xs font-medium text-gray-700 mt-1 bg-white/80 px-1.5 rounded">
                      {city}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* 咖啡店全览 */}
      <div className="bg-white/80 backdrop-blur-md rounded-lg p-4">
        <h3 className="text-base font-bold text-gray-800 mb-3 flex items-center gap-2">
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
                  className="flex flex-col items-center gap-1 p-2 bg-sky-50/50 rounded-lg"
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
