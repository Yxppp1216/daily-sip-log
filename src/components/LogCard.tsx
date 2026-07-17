import { Star, Edit2, Trash2, Coffee } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import type { LogItem } from '../types';
import { formatDate } from '../utils/storage';

interface LogCardProps {
  log: LogItem;
  onEdit: (log: LogItem) => void;
  onDelete: (id: string) => void;
}

export const LogCard = ({ log, onEdit, onDelete }: LogCardProps) => {
  return (
    <div className="bg-white rounded-2xl overflow-hidden card-shadow hover:card-shadow-hover transition-all duration-300 group">
      <div className="relative h-40 bg-gradient-to-br from-amber-100 via-pink-100 to-blue-100">
        {log.imageUrl ? (
          <img
            src={log.imageUrl}
            alt={log.name}
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center">
            <Coffee className="w-16 h-16 text-amber-300" />
          </div>
        )}
        <div className="absolute top-3 left-3 flex items-center gap-2">
          <BrandLogo brand={log.brand} size={28} />
          <span className="tag tag-brand">{log.brand}</span>
        </div>
        <div className="absolute top-3 right-3 flex gap-1.5 opacity-0 group-hover:opacity-100 transition-opacity [@media(hover:none)]:opacity-100">
          <button
            onClick={() => onEdit(log)}
            className="btn-edit text-sm"
            aria-label="编辑记录"
          >
            <Edit2 className="w-4 h-4" />
          </button>
          <button
            onClick={() => onDelete(log.id)}
            className="btn-danger text-sm"
            aria-label="删除记录"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
      </div>
      
      <div className="p-4">
        <div className="flex items-start justify-between mb-2">
          <h3 className="font-bold text-gray-800 text-lg">{log.name}</h3>
          <div className="flex gap-0.5">
            {[1, 2, 3, 4, 5].map(star => (
              <Star
                key={star}
                className={`w-4 h-4 ${
                  star <= log.rating ? 'fill-amber-400 text-amber-400' : 'text-gray-200'
                }`}
              />
            ))}
          </div>
        </div>
        
        <div className="flex flex-wrap gap-1.5 mb-3">
          {log.sweetness && <span className="tag tag-param">{log.sweetness}</span>}
          {log.ice && <span className="tag tag-param">{log.ice}</span>}
        </div>
        
        {log.comment && (
          <p className="text-gray-500 text-sm line-clamp-2 mb-3">{log.comment}</p>
        )}
        
        <div className="flex items-center justify-between text-sm">
          <div className="text-amber-600 font-bold">
            {log.price && <span>¥{log.price}</span>}
          </div>
          <div className="text-gray-400">{formatDate(log.createdAt)}</div>
        </div>
      </div>
    </div>
  );
};
