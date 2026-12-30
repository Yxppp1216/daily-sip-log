import { useState, useMemo } from 'react';
import { ChevronLeft, ChevronRight, Coffee, Calendar } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import type { LogItem } from '../types';

interface CalendarViewProps {
  logs: LogItem[];
  onSelectDate: (date: string) => void;
}

export const CalendarView = ({ logs, onSelectDate }: CalendarViewProps) => {
  const [currentDate, setCurrentDate] = useState(new Date());
  
  const { year, month } = useMemo(() => {
    return {
      year: currentDate.getFullYear(),
      month: currentDate.getMonth()
    };
  }, [currentDate]);
  
  const logsByDate = useMemo(() => {
    const grouped: Record<string, LogItem[]> = {};
    logs.forEach(log => {
      if (!grouped[log.createdAt]) {
        grouped[log.createdAt] = [];
      }
      grouped[log.createdAt].push(log);
    });
    return grouped;
  }, [logs]);
  
  const getDaysInMonth = (y: number, m: number): number => {
    return new Date(y, m + 1, 0).getDate();
  };
  
  const getFirstDayOfMonth = (y: number, m: number): number => {
    return new Date(y, m, 1).getDay();
  };
  
  const daysInMonth = getDaysInMonth(year, month);
  const firstDay = getFirstDayOfMonth(year, month);
  
  const days = useMemo(() => {
    const result: (number | null)[] = [];
    for (let i = 0; i < firstDay; i++) {
      result.push(null);
    }
    for (let i = 1; i <= daysInMonth; i++) {
      result.push(i);
    }
    return result;
  }, [daysInMonth, firstDay]);
  
  const formatDateKey = (day: number): string => {
    return `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
  };
  
  const handlePrevMonth = () => {
    setCurrentDate(prev => {
      const newDate = new Date(prev);
      newDate.setMonth(newDate.getMonth() - 1);
      return newDate;
    });
  };
  
  const handleNextMonth = () => {
    setCurrentDate(prev => {
      const newDate = new Date(prev);
      newDate.setMonth(newDate.getMonth() + 1);
      return newDate;
    });
  };
  
  const today = new Date();
  const isCurrentMonth = today.getFullYear() === year && today.getMonth() === month;
  
  return (
    <div className="bg-white/80 backdrop-blur-md rounded-xl p-4">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <Calendar className="w-5 h-5 text-[#604536]" />
          <h2 className="text-lg font-bold text-[#29231F]">
            {year}年{month + 1}月
          </h2>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={handlePrevMonth}
            className="w-8 h-8 rounded-full bg-[#F5F1E9] flex items-center justify-center hover:bg-[#E5D9C9] transition-colors"
          >
            <ChevronLeft className="w-4 h-4 text-[#604536]" />
          </button>
          <button
            onClick={handleNextMonth}
            className="w-8 h-8 rounded-full bg-[#F5F1E9] flex items-center justify-center hover:bg-[#E5D9C9] transition-colors"
          >
            <ChevronRight className="w-4 h-4 text-[#604536]" />
          </button>
        </div>
      </div>
      
      <div className="grid grid-cols-7 gap-1.5 mb-1.5">
        {['日', '一', '二', '三', '四', '五', '六'].map(day => (
          <div key={day} className="text-center text-xs font-medium text-[#A68B72] py-1.5">
            {day}
          </div>
        ))}
      </div>
      
      <div className="grid grid-cols-7 gap-1.5">
        {days.map((day, index) => {
          if (day === null) {
            return <div key={index} className="aspect-square" />;
          }
          
          const dateKey = formatDateKey(day);
          const dayLogs = logsByDate[dateKey] || [];
          const isToday = isCurrentMonth && day === today.getDate();
          
          return (
            <div
              key={index}
              onClick={() => onSelectDate(dateKey)}
              className={`relative aspect-square rounded-lg p-1.5 cursor-pointer transition-all ${
                dayLogs.length > 0
                  ? 'bg-[#E5D9C9]/50 hover:bg-[#E5D9C9]'
                  : 'bg-[#F5F1E9] hover:bg-[#E5D9C9]'
              } ${isToday ? 'ring-2 ring-[#604536]' : ''}`}
            >
              <div className="text-center text-xs font-medium text-[#29231F]">
                {day}
              </div>
              
              {dayLogs.length > 0 && (
                <div className="mt-0.5 flex flex-wrap gap-0.5 justify-center">
                  {dayLogs.slice(0, 3).map((log, idx) => (
                    <div key={idx} className="relative">
                      <BrandLogo brand={log.brand} size={14} />
                    </div>
                  ))}
                </div>
              )}
            </div>
          );
        })}
      </div>
      
      {Object.keys(logsByDate).length === 0 && (
        <div className="text-center py-12">
          <Coffee className="w-12 h-12 text-[#A68B72] mx-auto mb-3" />
          <p className="text-[#A68B72]">这个月还没有记录</p>
        </div>
      )}
    </div>
  );
};
