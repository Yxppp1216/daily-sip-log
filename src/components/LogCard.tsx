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
    <div className="bg-white rounded-xl overflow-hidden card-shadow hover:card-shadow-hover transition-all duration-300 group">
      {/* 顶部日期 */}
      <div className="px-3 pt-2 pb-1 text-xs text-[#A68B72] font-medium">
        {formatDate(log.createdAt)}
      </div>

      <div className="relative h-28 bg-gradient-to-br from-[#E5D9C9] to-[#F5F1E9]">
        {log.imageUrl ? (
          <img
            src={log.imageUrl}
            alt={log.name}
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center">
            <Coffee className="w-12 h-12 text-[#A68B72]" />
          </div>
        )}
        <div className="absolute top-2 left-2 flex items-center gap-1.5">
          <BrandLogo brand={log.brand} size={24} />
          <span className="tag tag-brand">{log.brand}</span>
        </div>
        <div className="absolute top-2 right-2 flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity [@media(hover:none)]:opacity-100">
          <button
            onClick={() => onEdit(log)}
            className="btn-edit text-xs"
            aria-label="编辑记录"
          >
            <Edit2 className="w-3 h-3" />
          </button>
          <button
            onClick={() => onDelete(log.id)}
            className="btn-danger text-xs"
            aria-label="删除记录"
          >
            <Trash2 className="w-3 h-3" />
          </button>
        </div>
      </div>

      <div className="p-3">
        {/* 饮品名称 */}
        <h3 className="font-bold text-[#29231F] text-base mb-1">{log.name}</h3>

        {/* 价格 + 城市 */}
        <div className="flex items-center justify-between text-xs mb-1.5">
          <div className="text-[#604536] font-bold">
            {log.price && <span>¥{log.price}</span>}
            {!log.price && <span className="text-[#A68B72]">—</span>}
          </div>
          <div className="text-[#A68B72] flex items-center gap-1">
            {log.city && (
              <span className="inline-flex items-center gap-0.5">
                <MapPin className="w-3 h-3" />
                {log.city}
              </span>
            )}
          </div>
        </div>

        {/* 星级评分 */}
        {log.rating > 0 && (
          <div className="flex gap-0.5 mb-2">
            {[1, 2, 3, 4, 5].map(star => (
              <Star
                key={star}
                className={`w-3 h-3 ${
                  star <= log.rating ? 'fill-[#A68B72] text-[#A68B72]' : 'text-[#E5D9C9]'
                }`}
              />
            ))}
          </div>
        )}

        {/* 分类 + 冰量 */}
        {(log.ice || log.category) && (
          <div className="flex flex-wrap gap-1 mb-2">
            {log.category && <span className="tag tag-param">{log.category}</span>}
            {log.ice && <span className="tag tag-param">{log.ice}</span>}
          </div>
        )}

        {log.comment && (
          <p className="text-[#A68B72] text-xs line-clamp-2">{log.comment}</p>
        )}
      </div>
    </div>
  );
};
