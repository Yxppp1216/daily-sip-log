import { useState, useMemo } from 'react';
import { MapPin, Trophy, Store, Heart } from 'lucide-react';
import { MapContainer, TileLayer, CircleMarker, Popup } from 'react-leaflet';
import { BrandLogo } from './BrandLogo';
import { filterLogsByPeriod, getPeriodStats, type PeriodType } from '../utils/stats';
import { getCityCoordinates } from '../utils/cityCoords';
import type { LogItem } from '../types';

interface StatsViewProps {
  logs: LogItem[];
}

const getCurrentMonth = () => {
  const now = new Date();
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}`;
};

export const StatsView = ({ logs }: StatsViewProps) => {
  const [period, setPeriod] = useState<PeriodType>('all');
  const [selectedMonth, setSelectedMonth] = useState<string>(getCurrentMonth());

  const periodLogs = useMemo(
    () => filterLogsByPeriod(logs, period, selectedMonth),
    [logs, period, selectedMonth]
  );
  const stats = useMemo(() => getPeriodStats(periodLogs), [periodLogs]);

  const periodTabs: { key: PeriodType; label: string }[] = [
    { key: 'all', label: '全部' },
    { key: 'year', label: '本年' },
    { key: 'customMonth', label: '本月' },
  ];

  const top3Medals = ['🥇', '🥈', '🥉'];

  // 计算地图中心与缩放：根据已匹配到坐标的城市
  const matchedCityPoints = stats.cities
    .map(([city, count]) => {
      const coord = getCityCoordinates(city);
      return coord ? { city, count, coord } : null;
    })
    .filter((x): x is { city: string; count: number; coord: [number, number] } => x !== null);

  const mapCenter: [number, number] =
    matchedCityPoints.length > 0
      ? [
          matchedCityPoints.reduce((s, p) => s + p.coord[0], 0) / matchedCityPoints.length,
          matchedCityPoints.reduce((s, p) => s + p.coord[1], 0) / matchedCityPoints.length,
        ]
      : [35, 104];

  const maxCount = matchedCityPoints.reduce((m, p) => Math.max(m, p.count), 1);

  return (
    <div className="space-y-4 pb-24">
      {/* 时间段切换：占满一排 */}
      <div className="grid grid-cols-3 gap-0 bg-white/70 backdrop-blur-sm overflow-hidden rounded-lg">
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

      {/* 月份选择器（仅"本月"模式下显示） */}
      {period === 'customMonth' && (
        <div className="flex items-center gap-2 bg-white/70 backdrop-blur-sm rounded-lg px-3 py-2">
          <span className="text-sm text-[#A68B72] whitespace-nowrap">选择月份</span>
          <input
            type="month"
            value={selectedMonth}
            onChange={e => setSelectedMonth(e.target.value)}
            className="flex-1 bg-transparent text-[#29231F] text-sm outline-none"
          />
        </div>
      )}

      {/* 核心数据卡片 — 简约大数字 */}
      <div className="grid grid-cols-3 gap-2">
        <div className="bg-white/80 backdrop-blur-md rounded-xl p-4 text-center">
          <div className="text-2xl font-bold text-[#604536] tracking-tight">{stats.totalCount}</div>
          <div className="text-xs text-[#A68B72] mt-1">记录数</div>
        </div>
        <div className="bg-white/80 backdrop-blur-md rounded-xl p-4 text-center">
          <div className="text-2xl font-bold text-[#604536] tracking-tight">{stats.visitedBrands}</div>
          <div className="text-xs text-[#A68B72] mt-1">去过咖啡店</div>
        </div>
        <div className="bg-white/80 backdrop-blur-md rounded-xl p-4 text-center">
          <div className="text-2xl font-bold text-[#604536] tracking-tight">¥{stats.totalExpense}</div>
          <div className="text-xs text-[#A68B72] mt-1">总花费</div>
        </div>
      </div>

      {/* 常去咖啡店 Top3 */}
      <div className="bg-white/80 backdrop-blur-md rounded-xl p-4">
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
      <div className="bg-white/80 backdrop-blur-md rounded-xl p-4">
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
      <div className="bg-white/80 backdrop-blur-md rounded-xl p-4">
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

      {/* 城市分布真实地图 */}
      {matchedCityPoints.length > 0 && (
        <div className="bg-white/80 backdrop-blur-md rounded-xl p-4">
          <h3 className="text-base font-bold text-[#29231F] mb-3">城市分布</h3>
          <div className="rounded-lg overflow-hidden h-64 z-0">
            <MapContainer
              center={mapCenter}
              zoom={matchedCityPoints.length > 1 ? 4 : 10}
              scrollWheelZoom={false}
              style={{ height: '100%', width: '100%' }}
            >
              <TileLayer
                attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
              />
              {matchedCityPoints.map(({ city, count, coord }) => {
                const radius = 8 + (count / maxCount) * 18;
                return (
                  <CircleMarker
                    key={city}
                    center={coord}
                    radius={radius}
                    pathOptions={{
                      color: '#604536',
                      fillColor: '#A68B72',
                      fillOpacity: 0.75,
                      weight: 2,
                    }}
                  >
                    <Popup>
                      <div className="text-sm">
                        <div className="font-bold text-[#29231F]">{city}</div>
                        <div className="text-[#A68B72]">{count} 杯</div>
                      </div>
                    </Popup>
                  </CircleMarker>
                );
              })}
            </MapContainer>
          </div>
          {stats.cities.length > matchedCityPoints.length && (
            <p className="text-xs text-[#A68B72] mt-2 text-center">
              部分城市未匹配到坐标，已在地图上省略
            </p>
          )}
        </div>
      )}

      {/* 咖啡店全览 */}
      <div className="bg-white/80 backdrop-blur-md rounded-xl p-4">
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
