import { useState, useEffect, useRef } from 'react';
import { X, Star, Camera } from 'lucide-react';
import { BRANDS, ICE_OPTIONS, CATEGORIES } from '../types';
import type { LogItem } from '../types';
import { generateId, getTodayString, compressImage } from '../utils/storage';

interface LogModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (log: LogItem) => void;
  editLog?: LogItem | null;
}

export const LogModal = ({ isOpen, onClose, onSave, editLog }: LogModalProps) => {
  const [formData, setFormData] = useState({
    brand: '',
    name: '',
    category: '',
    rating: 0,
    ice: '',
    price: '',
    city: '',
    comment: '',
    imageUrl: '',
    createdAt: getTodayString()
  });

  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (editLog) {
      setFormData({
        brand: editLog.brand,
        name: editLog.name,
        category: editLog.category || '',
        rating: editLog.rating,
        ice: editLog.ice || '',
        price: editLog.price?.toString() || '',
        city: editLog.city || '',
        comment: editLog.comment || '',
        imageUrl: editLog.imageUrl || '',
        createdAt: editLog.createdAt
      });
    } else {
      setFormData({
        brand: '',
        name: '',
        category: '',
        rating: 0,
        ice: '',
        price: '',
        city: '',
        comment: '',
        imageUrl: '',
        createdAt: getTodayString()
      });
    }
  }, [isOpen, editLog]);

  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) {
      document.addEventListener('keydown', handleEscape);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      document.removeEventListener('keydown', handleEscape);
      document.body.style.overflow = '';
    };
  }, [isOpen, onClose]);

  const handleBrandSelect = (brand: string) => {
    setFormData(prev => ({ ...prev, brand }));
  };

  const handleRatingChange = (rating: number) => {
    setFormData(prev => ({ ...prev, rating }));
  };

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      try {
        const compressedUrl = await compressImage(file);
        setFormData(prev => ({ ...prev, imageUrl: compressedUrl }));
      } catch (error) {
        console.error('图片压缩失败:', error);
        const reader = new FileReader();
        reader.onload = (event) => {
          setFormData(prev => ({ ...prev, imageUrl: event.target?.result as string }));
        };
        reader.readAsDataURL(file);
      }
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim()) {
      alert('请填写饮品名称');
      return;
    }

    const log: LogItem = {
      id: editLog?.id || generateId(),
      brand: formData.brand || '其他',
      name: formData.name.trim(),
      category: formData.category.trim() || undefined,
      rating: formData.rating || 0,
      ice: formData.ice || undefined,
      price: formData.price ? parseFloat(formData.price) : undefined,
      city: formData.city.trim() || undefined,
      comment: formData.comment.trim() || undefined,
      imageUrl: formData.imageUrl || undefined,
      createdAt: formData.createdAt
    };

    onSave(log);
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div
        className="absolute inset-0 bg-black/50 backdrop-blur-sm"
        onClick={onClose}
      />

      <div className="relative bg-white rounded-2xl w-full max-w-lg max-h-[90vh] flex flex-col">
        <div className="sticky top-0 bg-white border-b border-[#E5D9C9] rounded-t-2xl p-4 flex items-center justify-between z-10">
          <h2 className="text-xl font-bold text-[#29231F]">
            {editLog ? '编辑记录' : '记录一杯'}
          </h2>
          <button
            onClick={onClose}
            className="w-10 h-10 rounded-full bg-[#F5F1E9] flex items-center justify-center hover:bg-[#E5D9C9] transition-colors"
          >
            <X className="w-5 h-5 text-[#604536]" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-5 overflow-y-auto flex-1">
          <div>
            <label className="block text-sm font-medium text-[#29231F] mb-2">
              饮品照片
            </label>
            <div
              className="relative h-32 bg-[#F5F1E9] rounded-xl border-2 border-dashed border-[#E5D9C9] flex flex-col items-center justify-center cursor-pointer hover:border-[#A68B72] transition-colors"
              onClick={() => fileInputRef.current?.click()}
            >
              {formData.imageUrl ? (
                <img
                  src={formData.imageUrl}
                  alt="Preview"
                  className="absolute inset-0 w-full h-full object-cover rounded-xl"
                />
              ) : (
                <>
                  <Camera className="w-10 h-10 text-[#A68B72] mb-2" />
                  <span className="text-sm text-[#A68B72]">点击上传或拍照</span>
                </>
              )}
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handleImageUpload}
                className="hidden"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-[#29231F] mb-2">
              品牌选择
            </label>
            <div className="flex flex-wrap gap-2">
              {BRANDS.filter(b => b !== '全部').map(brand => (
                <button
                  key={brand}
                  type="button"
                  onClick={() => handleBrandSelect(brand)}
                  className={`tag ${
                    formData.brand === brand
                      ? 'bg-gradient-to-r from-[#604536] to-[#29231F] text-white'
                      : 'tag-brand'
                  }`}
                >
                  {brand}
                </button>
              ))}
            </div>
            <input
              type="text"
              placeholder="或输入自定义品牌..."
              value={formData.brand}
              onChange={(e) => setFormData(prev => ({ ...prev, brand: e.target.value }))}
              className="mt-2 w-full px-4 py-2.5 bg-[#F5F1E9] rounded-xl border border-[#E5D9C9] focus:outline-none focus:ring-2 focus:ring-[#A68B72] focus:border-transparent"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-[#29231F] mb-2">
              饮品名称 <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              placeholder="例如：生椰拿铁"
              value={formData.name}
              onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
              className="w-full px-4 py-2.5 bg-[#F5F1E9] rounded-xl border border-[#E5D9C9] focus:outline-none focus:ring-2 focus:ring-[#A68B72] focus:border-transparent"
            />
          </div>

          {/* 价格 + 日期：名称下面、分类上面 */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-[#29231F] mb-2">
                价格
              </label>
              <input
                type="number"
                placeholder="0.00"
                value={formData.price}
                onChange={(e) => setFormData(prev => ({ ...prev, price: e.target.value }))}
                className="w-full px-4 py-2.5 bg-[#F5F1E9] rounded-xl border border-[#E5D9C9] focus:outline-none focus:ring-2 focus:ring-[#A68B72] focus:border-transparent"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-[#29231F] mb-2">
                日期
              </label>
              <input
                type="date"
                value={formData.createdAt}
                onChange={(e) => setFormData(prev => ({ ...prev, createdAt: e.target.value }))}
                className="w-full px-2 py-2 text-sm bg-[#F5F1E9] rounded-xl border border-[#E5D9C9] focus:outline-none focus:ring-2 focus:ring-[#A68B72] focus:border-transparent"
              />
            </div>
          </div>

          {/* 咖啡分类 */}
          <div>
            <label className="block text-sm font-medium text-[#29231F] mb-2">
              咖啡分类
            </label>
            <div className="flex flex-wrap gap-2">
              {CATEGORIES.map(cat => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setFormData(prev => ({ ...prev, category: cat }))}
                  className={`tag ${
                    formData.category === cat
                      ? 'bg-gradient-to-r from-[#604536] to-[#29231F] text-white'
                      : 'tag-param'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
            <input
              type="text"
              placeholder="或自定义分类..."
              value={formData.category}
              onChange={(e) => setFormData(prev => ({ ...prev, category: e.target.value }))}
              className="mt-2 w-full px-4 py-2.5 bg-[#F5F1E9] rounded-xl border border-[#E5D9C9] focus:outline-none focus:ring-2 focus:ring-[#A68B72] focus:border-transparent"
            />
          </div>

          {/* 星级评分：改小，非必填 */}
          <div>
            <label className="block text-sm font-medium text-[#29231F] mb-2">
              星级评分 <span className="text-xs text-[#A68B72]">(选填)</span>
            </label>
            <div className="flex gap-1.5">
              {[1, 2, 3, 4, 5].map(star => (
                <button
                  key={star}
                  type="button"
                  onClick={() => handleRatingChange(star)}
                  aria-label={`评${star}星`}
                  className={`w-9 h-9 rounded-lg flex items-center justify-center transition-all ${
                    star <= formData.rating
                      ? 'bg-gradient-to-r from-[#604536] to-[#29231F] text-white'
                      : 'bg-[#F5F1E9] text-[#A68B72] hover:bg-[#E5D9C9]'
                  }`}
                >
                  <Star className={`w-4 h-4 ${star <= formData.rating ? 'fill-current' : ''}`} />
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-[#29231F] mb-2">
                冰量
              </label>
              <div className="flex flex-wrap gap-2">
                {ICE_OPTIONS.map(option => (
                  <button
                    key={option}
                    type="button"
                    onClick={() => setFormData(prev => ({ ...prev, ice: option }))}
                    className={`tag ${
                      formData.ice === option
                        ? 'bg-gradient-to-r from-[#604536] to-[#29231F] text-white'
                        : 'tag-param'
                    }`}
                  >
                    {option}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-[#29231F] mb-2">
                城市
              </label>
              <input
                type="text"
                placeholder="例如：上海"
                value={formData.city}
                onChange={(e) => setFormData(prev => ({ ...prev, city: e.target.value }))}
                className="w-full px-4 py-2.5 bg-[#F5F1E9] rounded-xl border border-[#E5D9C9] focus:outline-none focus:ring-2 focus:ring-[#A68B72] focus:border-transparent"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-[#29231F] mb-2">
              评价/心得
            </label>
            <textarea
              placeholder="记录一下口感和感受吧..."
              value={formData.comment}
              onChange={(e) => setFormData(prev => ({ ...prev, comment: e.target.value }))}
              rows={3}
              className="w-full px-4 py-2.5 bg-[#F5F1E9] rounded-xl border border-[#E5D9C9] focus:outline-none focus:ring-2 focus:ring-[#A68B72] focus:border-transparent resize-none"
            />
          </div>

          <div className="flex gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 btn-secondary py-3"
            >
              取消
            </button>
            <button
              type="submit"
              className="flex-1 btn-primary py-3"
            >
              {editLog ? '保存修改' : '记录'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
