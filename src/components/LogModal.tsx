import { useState, useEffect, useRef } from 'react';
import { X, Star, Camera } from 'lucide-react';
import { BRANDS, SWEETNESS_OPTIONS, ICE_OPTIONS } from '../types';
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
    rating: 0,
    sweetness: '',
    ice: '',
    price: '',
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
        rating: editLog.rating,
        sweetness: editLog.sweetness || '',
        ice: editLog.ice || '',
        price: editLog.price?.toString() || '',
        comment: editLog.comment || '',
        imageUrl: editLog.imageUrl || '',
        createdAt: editLog.createdAt
      });
    } else {
      setFormData({
        brand: '',
        name: '',
        rating: 0,
        sweetness: '',
        ice: '',
        price: '',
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
    if (formData.rating === 0) {
      alert('请选择星级评分');
      return;
    }
    
    const log: LogItem = {
      id: editLog?.id || generateId(),
      brand: formData.brand,
      name: formData.name.trim(),
      rating: formData.rating,
      sweetness: formData.sweetness || undefined,
      ice: formData.ice || undefined,
      price: formData.price ? parseFloat(formData.price) : undefined,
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
      
      <div className="relative bg-white rounded-3xl w-full max-w-lg max-h-[90vh] flex flex-col">
        <div className="sticky top-0 bg-white border-b border-gray-100 rounded-t-3xl p-4 flex items-center justify-between z-10">
          <h2 className="text-xl font-bold text-gray-800">
            {editLog ? '编辑记录' : '记一杯'}
          </h2>
          <button
            onClick={onClose}
            className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center hover:bg-gray-200 transition-colors"
          >
            <X className="w-5 h-5 text-gray-500" />
          </button>
        </div>
        
        <form onSubmit={handleSubmit} className="p-6 space-y-5 overflow-y-auto flex-1">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              饮品照片
            </label>
            <div
              className="relative h-32 bg-gradient-to-br from-amber-50 to-pink-50 rounded-2xl border-2 border-dashed border-gray-200 flex flex-col items-center justify-center cursor-pointer hover:border-amber-400 transition-colors"
              onClick={() => fileInputRef.current?.click()}
            >
              {formData.imageUrl ? (
                <img
                  src={formData.imageUrl}
                  alt="Preview"
                  className="absolute inset-0 w-full h-full object-cover rounded-2xl"
                />
              ) : (
                <>
                  <Camera className="w-10 h-10 text-gray-400 mb-2" />
                  <span className="text-sm text-gray-500">点击上传或拍照</span>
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
            <label className="block text-sm font-medium text-gray-700 mb-2">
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
                      ? 'bg-gradient-to-r from-amber-400 to-pink-500 text-white'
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
              className="mt-2 w-full px-4 py-2.5 bg-gray-50 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-amber-400 focus:border-transparent"
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              饮品名称 <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              placeholder="例如：生椰拿铁"
              value={formData.name}
              onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
              className="w-full px-4 py-2.5 bg-gray-50 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-amber-400 focus:border-transparent"
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              星级评分
            </label>
            <div className="flex gap-2">
              {[1, 2, 3, 4, 5].map(star => (
                <button
                  key={star}
                  type="button"
                  onClick={() => handleRatingChange(star)}
                  aria-label={`评${star}星`}
                  className={`w-12 h-12 rounded-xl flex items-center justify-center transition-all ${
                    star <= formData.rating
                      ? 'bg-gradient-to-r from-amber-400 to-pink-500 text-white'
                      : 'bg-gray-100 text-gray-300 hover:bg-gray-200'
                  }`}
                >
                  <Star className={`w-6 h-6 ${star <= formData.rating ? 'fill-current' : ''}`} />
                </button>
              ))}
            </div>
          </div>
          
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                甜度
              </label>
              <div className="flex flex-wrap gap-2">
                {SWEETNESS_OPTIONS.map(option => (
                  <button
                    key={option}
                    type="button"
                    onClick={() => setFormData(prev => ({ ...prev, sweetness: option }))}
                    className={`tag ${
                      formData.sweetness === option
                        ? 'bg-gradient-to-r from-amber-400 to-pink-500 text-white'
                        : 'tag-param'
                    }`}
                  >
                    {option}
                  </button>
                ))}
              </div>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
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
                        ? 'bg-gradient-to-r from-amber-400 to-pink-500 text-white'
                        : 'tag-param'
                    }`}
                  >
                    {option}
                  </button>
                ))}
              </div>
            </div>
          </div>
          
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                价格
              </label>
              <input
                type="number"
                placeholder="0.00"
                value={formData.price}
                onChange={(e) => setFormData(prev => ({ ...prev, price: e.target.value }))}
                className="w-full px-4 py-2.5 bg-gray-50 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-amber-400 focus:border-transparent"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                日期
              </label>
              <input
                type="date"
                value={formData.createdAt}
                onChange={(e) => setFormData(prev => ({ ...prev, createdAt: e.target.value }))}
                className="w-full px-4 py-2.5 bg-gray-50 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-amber-400 focus:border-transparent"
              />
            </div>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              评价/心得
            </label>
            <textarea
              placeholder="记录一下口感和感受吧..."
              value={formData.comment}
              onChange={(e) => setFormData(prev => ({ ...prev, comment: e.target.value }))}
              rows={3}
              className="w-full px-4 py-2.5 bg-gray-50 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-amber-400 focus:border-transparent resize-none"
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
