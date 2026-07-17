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
    <div className="bg-white/80 backdrop-blur-md rounded-2xl p-6">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-2">
          <Calendar className="w-6 h-6 text-amber-500" />
          <h2 className="text-xl font-bold text-gray-800">
            {year}年{month + 1}月
          </h2>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={handlePrevMonth}
            className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center hover:bg-gray-200 transition-colors"
          >
            <ChevronLeft className="w-5 h-5 text-gray-600" />
          </button>
          <button
            onClick={handleNextMonth}
            className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center hover:bg-gray-200 transition-colors"
          >
            <ChevronRight className="w-5 h-5 text-gray-600" />
          </button>
        </div>
      </div>
      
      <div className="grid grid-cols-7 gap-2 mb-2">
        {['日', '一', '二', '三', '四', '五', '六'].map(day => (
          <div key={day} className="text-center text-sm font-medium text-gray-500 py-2">
            {day}
          </div>
        ))}
      </div>
      
      <div className="grid grid-cols-7 gap-2">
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
              className={`relative aspect-square rounded-xl p-2 cursor-pointer transition-all ${
                dayLogs.length > 0
                  ? 'bg-gradient-to-br from-amber-50 to-pink-50 hover:from-amber-100 hover:to-pink-100'
                  : 'bg-gray-50 hover:bg-gray-100'
              } ${isToday ? 'ring-2 ring-amber-400' : ''}`}
            >
              <div className="text-center text-sm font-medium text-gray-700">
                {day}
              </div>
              
              {dayLogs.length > 0 && (
                <div className="mt-1 flex flex-wrap gap-1 justify-center">
                  {dayLogs.slice(0, 4).map((log, idx) => (
                    <div
                      key={idx}
                      className="relative group"
                    >
                      <BrandLogo brand={log.brand} size={20} />
                      {dayLogs.length > 4 && idx === 3 && (
                        <div className="absolute inset-0 bg-gray-800 rounded-full flex items-center justify-center text-white text-xs">
                          +{dayLogs.length - 4}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              )}
              
              {dayLogs.length > 0 && (
                <div className="absolute bottom-1 right-1 w-2 h-2 rounded-full bg-amber-400" />
              )}
            </div>
          );
        })}
      </div>
      
      {Object.keys(logsByDate).length === 0 && (
        <div className="text-center py-12">
          <Coffee className="w-16 h-16 text-gray-300 mx-auto mb-4" />
          <p className="text-gray-500">这个月还没有记录</p>
        </div>
      )}
    </div>
  );
};
