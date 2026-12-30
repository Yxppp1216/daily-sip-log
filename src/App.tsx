import { useState, useMemo } from 'react';
import { ArrowLeft } from 'lucide-react';
import { Header } from './components/Header';
import { FilterBar } from './components/FilterBar';
import { LogList } from './components/LogList';
import { LogModal } from './components/LogModal';
import { CalendarView } from './components/CalendarView';
import { BottomNav, type BottomNavView } from './components/BottomNav';
import { StatsView } from './components/StatsView';
import { getLogs, addLog, updateLog, deleteLog } from './utils/storage';
import type { LogItem, FilterOptions } from './types';

function App() {
  const [logs, setLogs] = useState<LogItem[]>(() => getLogs());
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editLog, setEditLog] = useState<LogItem | null>(null);
  const [currentView, setCurrentView] = useState<BottomNavView>('home');

  const [filters, setFilters] = useState<FilterOptions>({
    search: '',
    brand: '全部',
    date: '',
    sort: 'latest'
  });

  const filteredLogs = useMemo(() => {
    let result = [...logs];

    if (filters.search) {
      const searchLower = filters.search.toLowerCase();
      result = result.filter(
        log =>
          log.name.toLowerCase().includes(searchLower) ||
          log.brand.toLowerCase().includes(searchLower)
      );
    }

    if (filters.brand !== '全部') {
      result = result.filter(log => log.brand === filters.brand);
    }

    if (filters.date) {
      result = result.filter(log => log.createdAt === filters.date);
    }

    if (filters.sort === 'latest') {
      result.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
    } else {
      result.sort((a, b) => b.rating - a.rating);
    }

    return result;
  }, [logs, filters]);

  // 搜索结果的统计：全部次数 + 本月次数
  const searchMonthCount = useMemo(() => {
    if (!filters.search) return 0;
    const now = new Date();
    return filteredLogs.filter(log => {
      const d = new Date(log.createdAt);
      return d.getFullYear() === now.getFullYear() && d.getMonth() === now.getMonth();
    }).length;
  }, [filteredLogs, filters.search]);

  const handleClearSearch = () => {
    setFilters(prev => ({ ...prev, search: '' }));
  };

  const handleAdd = () => {
    setEditLog(null);
    setIsModalOpen(true);
  };

  const handleEdit = (log: LogItem) => {
    setEditLog(log);
    setIsModalOpen(true);
  };

  const handleSave = (log: LogItem) => {
    let success = false;
    if (editLog) {
      success = updateLog(log.id, log);
      if (success) {
        setLogs(prev => prev.map(l => (l.id === log.id ? log : l)));
      }
    } else {
      success = addLog(log);
      if (success) {
        setLogs(prev => [log, ...prev]);
      }
    }
    if (!success) {
      alert('保存失败，存储空间可能已满，请尝试删除一些记录或移除图片');
    }
  };

  const handleDelete = (id: string) => {
    if (confirm('确定要删除这条记录吗？')) {
      const success = deleteLog(id);
      if (success) {
        setLogs(prev => prev.filter(log => log.id !== id));
      } else {
        alert('删除失败');
      }
    }
  };

  const handleSelectDate = (date: string) => {
    setFilters(prev => ({ ...prev, date }));
    setCurrentView('home');
  };

  return (
    <div className="min-h-screen pb-20">
      <Header
        logs={logs}
        onAdd={handleAdd}
        currentView={currentView}
      />

      <main className="max-w-6xl mx-auto px-4 py-6">
        {currentView === 'home' && (
          <>
            <FilterBar filters={filters} onFiltersChange={setFilters} logs={logs} />

            {filters.search && (
              <div className="bg-white/80 backdrop-blur-md rounded-xl p-4 mb-4">
                <div className="flex items-center justify-between mb-3">
                  <button
                    onClick={handleClearSearch}
                    className="flex items-center gap-1.5 text-sm font-medium text-[#A68B72] hover:text-[#604536] transition-colors"
                  >
                    <ArrowLeft className="w-4 h-4" />
                    返回全部
                  </button>
                  <span className="text-sm text-[#A68B72]">
                    搜索：<span className="font-semibold text-[#29231F]">{filters.search}</span>
                  </span>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div className="bg-[#F5F1E9] rounded-lg p-3 text-center">
                    <div className="text-2xl font-bold text-[#604536] tracking-tight">
                      {filteredLogs.length}
                    </div>
                    <div className="text-xs text-[#A68B72] mt-1">全部次数</div>
                  </div>
                  <div className="bg-[#F5F1E9] rounded-lg p-3 text-center">
                    <div className="text-2xl font-bold text-[#604536] tracking-tight">
                      {searchMonthCount}
                    </div>
                    <div className="text-xs text-[#A68B72] mt-1">本月次数</div>
                  </div>
                </div>
              </div>
            )}

            <LogList logs={filteredLogs} onEdit={handleEdit} onDelete={handleDelete} />
          </>
        )}
        {currentView === 'calendar' && (
          <CalendarView logs={logs} onSelectDate={handleSelectDate} />
        )}
        {currentView === 'stats' && (
          <StatsView logs={logs} />
        )}
      </main>

      <BottomNav
        currentView={currentView}
        onViewChange={setCurrentView}
      />

      <LogModal
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false);
          setEditLog(null);
        }}
        onSave={handleSave}
        editLog={editLog}
      />
    </div>
  );
}

export default App;
