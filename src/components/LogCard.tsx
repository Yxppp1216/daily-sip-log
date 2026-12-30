import { Star, Edit2, Trash2, Coffee, MapPin } from 'lucide-react';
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
      <div className="relative h-40 bg-gradient-to-br from-sky-100 via-blue-100 to-indigo-100">
        {log.imageUrl ? (
          <img
            src={log.imageUrl}
            alt={log.name}
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center">
            <Coffee className="w-16 h-16 text-sky-300" />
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
        {/* 饮品名称 */}
        <h3 className="font-bold text-gray-800 text-lg mb-1.5">{log.name}</h3>

        {/* 价格 + 日期：名称下面，星级上面 */}
        <div className="flex items-center justify-between text-sm mb-2">
          <div className="text-sky-600 font-bold">
            {log.price && <span>¥{log.price}</span>}
            {!log.price && <span className="text-gray-300">—</span>}
          </div>
          <div className="text-gray-400 flex items-center gap-1">
            {log.city && (
              <span className="inline-flex items-center gap-0.5 mr-1">
                <MapPin className="w-3 h-3" />
                {log.city}
              </span>
            )}
            {formatDate(log.createdAt)}
          </div>
        </div>

        {/* 星级评分 */}
        <div className="flex gap-0.5 mb-3">
          {[1, 2, 3, 4, 5].map(star => (
            <Star
              key={star}
              className={`w-4 h-4 ${
                star <= log.rating ? 'fill-sky-400 text-sky-400' : 'text-gray-200'
              }`}
            />
          ))}
        </div>

        {/* 冰量 + 分类 */}
        {(log.ice || log.category) && (
          <div className="flex flex-wrap gap-1.5 mb-3">
            {log.category && <span className="tag tag-param">{log.category}</span>}
            {log.ice && <span className="tag tag-param">{log.ice}</span>}
          </div>
        )}

        {log.comment && (
          <p className="text-gray-500 text-sm line-clamp-2">{log.comment}</p>
        )}
      </div>
    </div>
  );
};
