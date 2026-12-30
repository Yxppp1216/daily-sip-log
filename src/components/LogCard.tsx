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
    <div className="bg-white rounded-xl overflow-hidden card-shadow hover:card-shadow-hover transition-all duration-300 group flex flex-col">
      {/* 顶部日期 + 编辑/删除 */}
      <div className="flex items-center justify-between px-3 pt-2 pb-1">
        <div className="text-xs text-[#A68B72] font-medium">{formatDate(log.createdAt)}</div>
        <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity [@media(hover:none)]:opacity-100">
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

      <div className="flex gap-3 p-3 pt-1">
        {/* 左侧图片缩略图 */}
        <div className="relative w-24 h-24 flex-shrink-0 rounded-lg overflow-hidden bg-gradient-to-br from-[#E5D9C9] to-[#F5F1E9]">
          {log.imageUrl ? (
            <img
              src={log.imageUrl}
              alt={log.name}
              className="w-full h-full object-cover"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center">
              <Coffee className="w-8 h-8 text-[#A68B72]" />
            </div>
          )}
          <div className="absolute bottom-1 left-1 flex items-center gap-1">
            <BrandLogo brand={log.brand} size={18} />
          </div>
        </div>

        {/* 右侧信息 */}
        <div className="flex-1 min-w-0 flex flex-col">
          {/* 饮品名称 + 品牌 */}
          <div className="flex items-start justify-between gap-2">
            <h3 className="font-bold text-[#29231F] text-sm leading-snug truncate">{log.name}</h3>
            <span className="tag tag-brand flex-shrink-0">{log.brand}</span>
          </div>

          {/* 价格 + 城市 */}
          <div className="flex items-center gap-2 text-xs mt-1">
            <span className="text-[#604536] font-bold">
              {log.price ? `¥${log.price}` : <span className="text-[#A68B72]">—</span>}
            </span>
            {log.city && (
              <span className="text-[#A68B72] inline-flex items-center gap-0.5">
                <MapPin className="w-3 h-3" />
                {log.city}
              </span>
            )}
          </div>

          {/* 星级评分 */}
          {log.rating > 0 && (
            <div className="flex gap-0.5 mt-1.5">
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
            <div className="flex flex-wrap gap-1 mt-1.5">
              {log.category && <span className="tag tag-param">{log.category}</span>}
              {log.ice && <span className="tag tag-param">{log.ice}</span>}
            </div>
          )}

          {/* 评论 */}
          {log.comment && (
            <p className="text-[#A68B72] text-xs line-clamp-2 mt-1.5">{log.comment}</p>
          )}
        </div>
      </div>
    </div>
  );
};
