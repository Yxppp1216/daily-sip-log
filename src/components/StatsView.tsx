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
      {/* 时间段切换：占满一排 */}
      <div className="grid grid-cols-3 gap-0 bg-white/60 backdrop-blur-sm overflow-hidden rounded-lg">
        {periodTabs.map(tab => (
          <button
            key={tab.key}
            onClick={() => setPeriod(tab.key)}
            className={`py-2.5 text-sm font-medium transition-all ${
              period === tab.key
                ? 'bg-gradient-to-r from-[#604536] to-[#29231F] text-white'
                : 'text-[#A68B72] hover:text-[#604536] hover:bg-[#F5F1E9]'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* 核心数据卡片 */}
      <div className="grid grid-cols-3 gap-2">
        <div className="bg-[#F5F1E9] rounded-lg p-3 text-center">
          <div className="text-xl font-bold text-[#604536]">{stats.totalCount}</div>
          <div className="text-xs text-[#A68B72] mt-1">记录数</div>
        </div>
        <div className="bg-[#F5F1E9] rounded-lg p-3 text-center">
          <div className="text-xl font-bold text-[#604536]">{stats.visitedBrands}</div>
          <div className="text-xs text-[#A68B72] mt-1">去过咖啡店</div>
        </div>
        <div className="bg-[#F5F1E9] rounded-lg p-3 text-center">
          <div className="text-lg font-bold text-[#604536]">¥{stats.totalExpense}</div>
          <div className="text-xs text-[#A68B72] mt-1">总花费</div>
        </div>
      </div>

      {/* 常去咖啡店 Top3 */}
      <div className="bg-white/80 backdrop-blur-md rounded-lg p-4">
        <h3 className="text-base font-bold text-[#29231F] mb-3 flex items-center gap-2">
          <Trophy className="w-5 h-5 text-amber-500" />
          常去咖啡店 Top 3
        </h3>
        {stats.topBrands.length === 0 ? (
          <p className="text-[#A68B72] text-sm text-center py-4">暂无数据</p>
        ) : (
          <div className="space-y-2">
            {stats.topBrands.map(([brand, count], index) => (
              <div
                key={brand}
                className="flex items-center gap-3 bg-[#F5F1E9] rounded-lg p-2.5"
              >
                <span className="text-lg w-6 text-center">{top3Medals[index]}</span>
                <BrandLogo brand={brand} size={30} />
                <div className="flex-1">
                  <div className="text-sm font-medium text-[#29231F]">{brand}</div>
                  <div className="mt-1 h-1.5 bg-[#E5D9C9] rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-[#A68B72] to-[#604536] rounded-full"
                      style={{
                        width: `${Math.min(100, (count / stats.topBrands[0][1]) * 100)}%`,
                      }}
                    />
                  </div>
                </div>
                <div className="text-sm font-bold text-[#604536]">{count} 次</div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* 最受欢迎分类 Top3 */}
      <div className="bg-white/80 backdrop-blur-md rounded-lg p-4">
        <h3 className="text-base font-bold text-[#29231F] mb-3 flex items-center gap-2">
          <Heart className="w-5 h-5 text-rose-500" />
          最爱喝的分类 Top 3
        </h3>
        {stats.topCategories.length === 0 ? (
          <p className="text-[#A68B72] text-sm text-center py-4">暂无分类数据</p>
        ) : (
          <div className="space-y-2">
            {stats.topCategories.map(([cat, count], index) => (
              <div
                key={cat}
                className="flex items-center gap-3 bg-[#F5F1E9] rounded-lg p-2.5"
              >
                <span className="text-lg w-6 text-center">{top3Medals[index]}</span>
                <div className="flex-1">
                  <div className="text-sm font-medium text-[#29231F]">{cat}</div>
                  <div className="mt-1 h-1.5 bg-[#E5D9C9] rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-[#A68B72] to-[#604536] rounded-full"
                      style={{
                        width: `${Math.min(100, (count / stats.topCategories[0][1]) * 100)}%`,
                      }}
                    />
                  </div>
                </div>
                <div className="text-sm font-bold text-[#604536]">{count} 次</div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* 去过的城市：每个城市占一排 */}
      <div className="bg-white/80 backdrop-blur-md rounded-lg p-4">
        <h3 className="text-base font-bold text-[#29231F] mb-3 flex items-center gap-2">
          <MapPin className="w-5 h-5 text-[#604536]" />
          去过的城市
        </h3>
        {stats.cities.length === 0 ? (
          <p className="text-[#A68B72] text-sm text-center py-4">暂无城市记录</p>
        ) : (
          <div className="space-y-2">
            {stats.cities.map(([city, count]) => (
              <div
                key={city}
                className="flex items-center justify-between bg-[#F5F1E9] rounded-lg px-3 py-2.5"
              >
                <span className="text-sm font-medium text-[#29231F] flex items-center gap-1.5">
                  <MapPin className="w-4 h-4 text-[#604536]" />
                  {city}
                </span>
                <span className="text-sm font-bold text-[#604536]">{count} 杯</span>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* 城市分布地图 */}
      {stats.cities.length > 0 && (
        <div className="bg-white/80 backdrop-blur-md rounded-lg p-4">
          <h3 className="text-base font-bold text-[#29231F] mb-3">城市分布</h3>
          <div className="relative bg-gradient-to-br from-[#F5F1E9] to-[#E5D9C9] rounded-lg h-64 overflow-hidden">
            <div className="absolute inset-0 opacity-20">
              <div className="w-full h-full flex items-center justify-center">
                <span className="text-8xl text-[#A68B72]">🗺️</span>
              </div>
            </div>
            <div className="absolute inset-0">
              {stats.cities.map(([city, count], index) => {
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
                      className="rounded-full bg-gradient-to-br from-[#A68B72] to-[#604536] flex items-center justify-center text-white font-bold shadow-lg animate-pulse"
                      style={{ width: size, height: size, fontSize: Math.max(8, size * 0.3) }}
                    >
                      {count}
                    </div>
                    <span className="text-xs font-medium text-[#29231F] mt-1 bg-white/80 px-1.5 rounded">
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
        <h3 className="text-base font-bold text-[#29231F] mb-3 flex items-center gap-2">
          <Store className="w-5 h-5 text-[#604536]" />
          所有咖啡店
        </h3>
        {periodLogs.length === 0 ? (
          <p className="text-[#A68B72] text-sm text-center py-4">暂无数据</p>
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
                  className="flex flex-col items-center gap-1 p-2 bg-[#F5F1E9] rounded-lg"
                >
                  <BrandLogo brand={brand} size={28} />
                  <span className="text-xs text-[#29231F] text-center">{brand}</span>
                  <span className="text-xs font-bold text-[#604536]">{count}</span>
                </div>
              ))}
          </div>
        )}
      </div>
    </div>
  );
};
