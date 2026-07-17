import { LogCard } from './LogCard';
import { Coffee } from 'lucide-react';
import type { LogItem } from '../types';

interface LogListProps {
  logs: LogItem[];
  onEdit: (log: LogItem) => void;
  onDelete: (id: string) => void;
}

export const LogList = ({ logs, onEdit, onDelete }: LogListProps) => {
  if (logs.length === 0) {
    return (
      <div className="text-center py-16">
        <div className="w-24 h-24 bg-gradient-to-br from-amber-100 to-pink-100 rounded-full flex items-center justify-center mx-auto mb-4">
          <Coffee className="w-12 h-12 text-amber-400" />
        </div>
        <h3 className="text-xl font-medium text-gray-600 mb-2">还没有记录</h3>
        <p className="text-gray-400">点击右上角「记一杯」开始记录你的饮品之旅吧！</p>
      </div>
    );
  }
  
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      {logs.map(log => (
        <LogCard key={log.id} log={log} onEdit={onEdit} onDelete={onDelete} />
      ))}
    </div>
  );
};
