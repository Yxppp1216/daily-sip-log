import { Search, Calendar } from 'lucide-react';
import { BRANDS } from '../types';
import type { FilterOptions, SortType, LogItem } from '../types';
import { getTodayString, getYesterdayString, getSearchHistory, addSearchHistory } from '../utils/storage';

interface FilterBarProps {
  filters: FilterOptions;
  onFiltersChange: (filters: FilterOptions) => void;
  logs: LogItem[];
}

export const FilterBar = ({ filters, onFiltersChange, logs }: FilterBarProps) => {
  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    onFiltersChange({ ...filters, search: value });
    if (value.trim()) {
      addSearchHistory(value.trim());
    }
  };

  const handleBrandChange = (brand: string) => {
    onFiltersChange({ ...filters, brand });
    if (brand !== '全部') {
      addSearchHistory(brand);
    }
  };

  const handleDateChange = (date: string) => {
    onFiltersChange({ ...filters, date });
  };

  const handleDatePickerChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    onFiltersChange({ ...filters, date: e.target.value });
  };

  const handleSortChange = (sort: SortType) => {
    onFiltersChange({ ...filters, sort });
  };

  const frequentBrands = logs.reduce((acc, log) => {
    acc[log.brand] = (acc[log.brand] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  const searchHistory = getSearchHistory().slice(0, 10);
  const searchHistoryMap = new Map(searchHistory.map((item, index) => [item, searchHistory.length - index]));

  const sortedBrands = Object.entries(frequentBrands)
    .map(([brand, count]) => {
      const searchScore = searchHistoryMap.has(brand) ? searchHistoryMap.get(brand)! * 0.5 : 0;
      return { brand, score: count + searchScore };
    })
    .sort((a, b) => b.score - a.score)
    .map(item => item.brand)
    .slice(0, 6);

  const displayTags = sortedBrands.length > 0
    ? sortedBrands
    : BRANDS.filter(b => b !== '全部').slice(0, 6);

  return (
    <div className="bg-white/60 backdrop-blur-sm rounded-2xl p-3 mb-6">
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1 w-full min-w-[200px] sm:min-w-[250px] h-9">
          <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
          <input
            type="text"
            placeholder="搜索饮品名称或品牌..."
            value={filters.search}
            onChange={handleSearchChange}
            className="w-full h-full pl-9 pr-3 bg-white rounded-xl border border-[#E5D9C9] focus:outline-none focus:ring-2 focus:ring-[#A68B72] focus:border-transparent transition-all text-[#29231F] text-sm"
          />
        </div>

        <div className="flex items-center gap-2 flex-wrap">
          {displayTags.map(brand => (
            <button
              key={brand}
              onClick={() => handleBrandChange(brand)}
              className={`px-2.5 py-1 rounded-full text-xs font-medium transition-all ${
                filters.brand === brand
                  ? 'bg-gradient-to-r from-[#604536] to-[#29231F] text-white'
                  : 'bg-[#F5F1E9] hover:bg-[#E5D9C9] text-[#604536]'
              }`}
            >
              {brand}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2 flex-wrap">
          <div className="flex gap-1">
            <button
              onClick={() => handleDateChange('')}
              className={`px-2.5 py-1 rounded-lg text-xs font-medium transition-all ${
                filters.date === ''
                  ? 'bg-[#604536] text-white'
                  : 'bg-[#F5F1E9] text-[#604536] hover:bg-[#E5D9C9]'
              }`}
            >
              全部
            </button>
            <button
              onClick={() => handleDateChange(getTodayString())}
              className={`px-2.5 py-1 rounded-lg text-xs font-medium transition-all ${
                filters.date === getTodayString()
                  ? 'bg-[#604536] text-white'
                  : 'bg-[#F5F1E9] text-[#604536] hover:bg-[#E5D9C9]'
              }`}
            >
              今天
            </button>
            <button
              onClick={() => handleDateChange(getYesterdayString())}
              className={`px-2.5 py-1 rounded-lg text-xs font-medium transition-all ${
                filters.date === getYesterdayString()
                  ? 'bg-[#604536] text-white'
                  : 'bg-[#F5F1E9] text-[#604536] hover:bg-[#E5D9C9]'
              }`}
            >
              昨天
            </button>
          </div>

          <div className="relative">
            <Calendar className="absolute left-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-gray-400" />
            <input
              type="date"
              value={filters.date}
              onChange={handleDatePickerChange}
              className="pl-8 pr-2 py-1 bg-white rounded-lg border border-[#E5D9C9] text-xs focus:outline-none focus:ring-2 focus:ring-[#A68B72]"
            />
          </div>

          <select
            value={filters.sort}
            onChange={(e) => handleSortChange(e.target.value as SortType)}
            className="px-2.5 py-1 bg-white rounded-lg border border-[#E5D9C9] text-xs font-medium focus:outline-none focus:ring-2 focus:ring-[#A68B72] cursor-pointer h-7"
          >
            <option value="latest">按时间最新</option>
            <option value="highest">按评分最高</option>
          </select>
        </div>
      </div>
    </div>
  );
};
