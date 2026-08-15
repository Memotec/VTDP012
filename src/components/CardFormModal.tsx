import React, { useState, useEffect } from 'react';
import { MegaplexCard } from '../types';
import { X, Save, PlusCircle, Check } from 'lucide-react';
import { categorizeCard } from '../services/sheetService';

interface CardFormModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (card: MegaplexCard) => void;
  cardToEdit?: MegaplexCard | null;
  existingCardsCount: number;
}

export const CardFormModal: React.FC<CardFormModalProps> = ({
  isOpen,
  onClose,
  onSave,
  cardToEdit,
  existingCardsCount,
}) => {
  const [formData, setFormData] = useState<Partial<MegaplexCard>>({
    stt: '',
    soPX: '',
    ngay: '',
    tenVatTu: '',
    kho: 'Kho: MN07.7',
    maKho: '',
    pn: '',
    sn: '',
    noiDung: '',
    donViSuDung: 'Đội TT',
    phieuXuatFiles: '',
    ghiChu: '',
    dongThietBi: 'MP4100',
    loaiCard: 'Nguồn AC',
    trangThai: 'Đang sử dụng',
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    if (cardToEdit) {
      setFormData(cardToEdit);
    } else {
      setFormData({
        stt: existingCardsCount + 1,
        soPX: '',
        ngay: new Date().toLocaleDateString('vi-VN'),
        tenVatTu: 'Card Nguồn AC',
        kho: 'Kho: MN07.7',
        maKho: 'MN-DHB-TBK-0922',
        pn: 'MP-4100M-PS/230',
        sn: '',
        noiDung: '',
        donViSuDung: 'Đội TT',
        phieuXuatFiles: '',
        ghiChu: '',
        dongThietBi: 'MP4100',
        loaiCard: 'Nguồn AC',
        trangThai: 'Đang sử dụng',
      });
    }
    setErrors({});
  }, [cardToEdit, isOpen, existingCardsCount]);

  if (!isOpen) return null;

  const handleInputChange = (field: keyof MegaplexCard, value: any) => {
    setFormData(prev => {
      const updated = { ...prev, [field]: value };
      // Auto-categorize if tenVatTu or pn changed
      if (field === 'tenVatTu' || field === 'pn') {
        const cat = categorizeCard(updated);
        if (!cardToEdit) {
          updated.dongThietBi = cat.dongThietBi;
          updated.loaiCard = cat.loaiCard;
        }
      }
      return updated;
    });

    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newErrors: Record<string, string> = {};

    if (!formData.tenVatTu?.trim()) {
      newErrors.tenVatTu = 'Vui lòng nhập tên vật tư / card';
    }
    if (!formData.sn?.trim()) {
      newErrors.sn = 'Vui lòng nhập Serial Number (S/N)';
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    const finalCard: MegaplexCard = {
      id: cardToEdit ? cardToEdit.id : `mp-custom-${Date.now()}`,
      stt: formData.stt || existingCardsCount + 1,
      soPX: formData.soPX || '',
      ngay: formData.ngay || '',
      tenVatTu: formData.tenVatTu || '',
      kho: formData.kho || '',
      maKho: formData.maKho || '',
      pn: formData.pn || '',
      sn: formData.sn || '',
      noiDung: formData.noiDung || '',
      donViSuDung: formData.donViSuDung || '',
      phieuXuatFiles: formData.phieuXuatFiles || '',
      ghiChu: formData.ghiChu || '',
      dongThietBi: formData.dongThietBi || 'MP4100',
      loaiCard: formData.loaiCard || 'Nguồn AC',
      trangThai: formData.trangThai || 'Đang sử dụng',
      updatedAt: new Date().toISOString(),
    };

    onSave(finalCard);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs animate-fadeIn">
      <div 
        className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 max-w-2xl w-full shadow-2xl overflow-hidden flex flex-col max-h-[92vh]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="p-4 border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/60 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="p-1.5 rounded-lg bg-blue-600 text-white">
              {cardToEdit ? <Save className="h-4 w-4" /> : <PlusCircle className="h-4 w-4" />}
            </div>
            <h3 className="font-bold text-slate-900 dark:text-slate-100 text-sm">
              {cardToEdit ? 'Chỉnh Sửa Thông Tin Card Megaplex' : 'Thêm Mới Card Ghép Kênh Megaplex'}
            </h3>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 rounded-lg"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="p-5 space-y-4 overflow-y-auto text-xs">
          {/* Row 1: STT, Dòng thiết bị, Loại Card */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div>
              <label className="block text-slate-600 dark:text-slate-300 font-medium mb-1">
                Số Thứ Tự (STT)
              </label>
              <input
                type="text"
                value={formData.stt || ''}
                onChange={(e) => handleInputChange('stt', e.target.value)}
                className="w-full px-3 py-1.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 focus:ring-1 focus:ring-blue-500"
                placeholder="VD: 1"
              />
            </div>

            <div>
              <label className="block text-slate-600 dark:text-slate-300 font-medium mb-1">
                Dòng Thiết Bị
              </label>
              <select
                value={formData.dongThietBi}
                onChange={(e) => handleInputChange('dongThietBi', e.target.value)}
                className="w-full px-3 py-1.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 font-medium focus:ring-1 focus:ring-blue-500"
              >
                <option value="MP4100">Megaplex MP4100</option>
                <option value="MP2100">Megaplex MP2100</option>
                <option value="Khác">Dòng khác</option>
              </select>
            </div>

            <div>
              <label className="block text-slate-600 dark:text-slate-300 font-medium mb-1">
                Loại Card
              </label>
              <select
                value={formData.loaiCard}
                onChange={(e) => handleInputChange('loaiCard', e.target.value)}
                className="w-full px-3 py-1.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 font-medium focus:ring-1 focus:ring-blue-500"
              >
                <option value="Nguồn AC">Card Nguồn AC</option>
                <option value="Nguồn DC">Card Nguồn DC 48V</option>
                <option value="Điều khiển CL.2">Card Điều khiển CL.2</option>
                <option value="FXS">Card Thoại FXS</option>
                <option value="FXO">Card Thoại FXO</option>
                <option value="E&M">Card 4W E&M</option>
                <option value="Số liệu LS6N">Card Số Liệu LS6N</option>
                <option value="Khác">Loại khác</option>
              </select>
            </div>
          </div>

          {/* Row 2: Tên Vật Tư */}
          <div>
            <label className="block text-slate-600 dark:text-slate-300 font-medium mb-1">
              Tên Vật Tư / Thiết Bị *
            </label>
            <input
              type="text"
              value={formData.tenVatTu || ''}
              onChange={(e) => handleInputChange('tenVatTu', e.target.value)}
              className={`w-full px-3 py-1.5 rounded-lg border ${
                errors.tenVatTu ? 'border-rose-500' : 'border-slate-300 dark:border-slate-700'
              } bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 font-medium focus:ring-1 focus:ring-blue-500`}
              placeholder="VD: Card Nguồn AC MP-4100M-PS/230"
            />
            {errors.tenVatTu && <span className="text-rose-500 text-[11px] mt-0.5">{errors.tenVatTu}</span>}
          </div>

          {/* Row 3: Part Number (P/N) & Serial Number (S/N) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-slate-600 dark:text-slate-300 font-medium mb-1">
                Part Number (P/N)
              </label>
              <input
                type="text"
                value={formData.pn || ''}
                onChange={(e) => handleInputChange('pn', e.target.value)}
                className="w-full px-3 py-1.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 font-mono text-slate-900 dark:text-slate-100 focus:ring-1 focus:ring-blue-500"
                placeholder="VD: MP-4100M-PS/230 hoặc MP-2100M-PS/230"
              />
            </div>

            <div>
              <label className="block text-slate-600 dark:text-slate-300 font-medium mb-1">
                Serial Number (S/N) *
              </label>
              <input
                type="text"
                value={formData.sn || ''}
                onChange={(e) => handleInputChange('sn', e.target.value)}
                className={`w-full px-3 py-1.5 rounded-lg border ${
                  errors.sn ? 'border-rose-500' : 'border-slate-300 dark:border-slate-700'
                } bg-white dark:bg-slate-800 font-mono text-slate-900 dark:text-slate-100 focus:ring-1 focus:ring-blue-500`}
                placeholder="VD: 2428000977"
              />
              {errors.sn && <span className="text-rose-500 text-[11px] mt-0.5">{errors.sn}</span>}
            </div>
          </div>

          {/* Row 4: Kho & Mã Kho */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-slate-600 dark:text-slate-300 font-medium mb-1">
                Kho Lưu Trữ
              </label>
              <input
                type="text"
                value={formData.kho || ''}
                onChange={(e) => handleInputChange('kho', e.target.value)}
                className="w-full px-3 py-1.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 focus:ring-1 focus:ring-blue-500"
                placeholder="VD: Kho: MN07.7 hoặc Kho: MN06"
              />
            </div>

            <div>
              <label className="block text-slate-600 dark:text-slate-300 font-medium mb-1">
                Mã Kho / Mã Định Danh
              </label>
              <input
                type="text"
                value={formData.maKho || ''}
                onChange={(e) => handleInputChange('maKho', e.target.value)}
                className="w-full px-3 py-1.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 font-mono text-slate-900 dark:text-slate-100 focus:ring-1 focus:ring-blue-500"
                placeholder="VD: MN-DHB-TBK-0922"
              />
            </div>
          </div>

          {/* Row 5: Đơn vị sử dụng & Trạng thái */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-slate-600 dark:text-slate-300 font-medium mb-1">
                Đơn Vị Sử Dụng / Đài Trạm
              </label>
              <input
                type="text"
                value={formData.donViSuDung || ''}
                onChange={(e) => handleInputChange('donViSuDung', e.target.value)}
                className="w-full px-3 py-1.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 focus:ring-1 focus:ring-blue-500"
                placeholder="VD: Đội Radar TSN, Đội TT, Đài KSKL CTH..."
              />
            </div>

            <div>
              <label className="block text-slate-600 dark:text-slate-300 font-medium mb-1">
                Trạng Thái Vận Hành
              </label>
              <select
                value={formData.trangThai}
                onChange={(e) => handleInputChange('trangThai', e.target.value)}
                className="w-full px-3 py-1.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 font-medium focus:ring-1 focus:ring-blue-500"
              >
                <option value="Đang sử dụng">Đang sử dụng (Tuyến hoạt động)</option>
                <option value="Dự phòng trong kho">Dự phòng trong kho / Tủ VTDP</option>
                <option value="Đã điều chuyển">Đã điều chuyển sang đơn vị khác</option>
                <option value="Chờ cập nhật PX">Chờ cập nhật Phiếu Xuất</option>
              </select>
            </div>
          </div>

          {/* Row 6: Số PX, Ngày, File đính kèm */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div>
              <label className="block text-slate-600 dark:text-slate-300 font-medium mb-1">
                Số Phiếu Xuất (PX)
              </label>
              <input
                type="text"
                value={formData.soPX || ''}
                onChange={(e) => handleInputChange('soPX', e.target.value)}
                className="w-full px-3 py-1.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 focus:ring-1 focus:ring-blue-500"
                placeholder="VD: PX25050039"
              />
            </div>

            <div>
              <label className="block text-slate-600 dark:text-slate-300 font-medium mb-1">
                Ngày Tháng
              </label>
              <input
                type="text"
                value={formData.ngay || ''}
                onChange={(e) => handleInputChange('ngay', e.target.value)}
                className="w-full px-3 py-1.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 focus:ring-1 focus:ring-blue-500"
                placeholder="DD/MM/YYYY"
              />
            </div>

            <div>
              <label className="block text-slate-600 dark:text-slate-300 font-medium mb-1">
                File PDF / Quyết Định
              </label>
              <input
                type="text"
                value={formData.phieuXuatFiles || ''}
                onChange={(e) => handleInputChange('phieuXuatFiles', e.target.value)}
                className="w-full px-3 py-1.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 focus:ring-1 focus:ring-blue-500"
                placeholder="VD: PX_Card_MP4100.pdf"
              />
            </div>
          </div>

          {/* Row 7: Nội dung mô tả chi tiết & Ghi chú */}
          <div>
            <label className="block text-slate-600 dark:text-slate-300 font-medium mb-1">
              Nội Dung Sử Dụng & Tuyến Truyền Dẫn
            </label>
            <textarea
              rows={2}
              value={formData.noiDung || ''}
              onChange={(e) => handleInputChange('noiDung', e.target.value)}
              className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 leading-relaxed focus:ring-1 focus:ring-blue-500"
              placeholder="VD: Đang sử dụng trên MUX MP2100 hướng ACC-DAN thay thế card hỏng..."
            />
          </div>

          <div>
            <label className="block text-slate-600 dark:text-slate-300 font-medium mb-1">
              Mã Tài Sản / Ghi Chú
            </label>
            <input
              type="text"
              value={formData.ghiChu || ''}
              onChange={(e) => handleInputChange('ghiChu', e.target.value)}
              className="w-full px-3 py-1.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 font-mono text-slate-900 dark:text-slate-100 focus:ring-1 focus:ring-blue-500"
              placeholder="VD: A0420080102070.6"
            />
          </div>

          {/* Footer actions */}
          <div className="pt-3 border-t border-slate-200 dark:border-slate-800 flex items-center justify-end gap-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-lg border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 font-medium transition"
            >
              Hủy
            </button>
            <button
              type="submit"
              className="px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-500 text-white font-medium shadow-xs transition flex items-center gap-1.5"
            >
              <Save className="h-4 w-4" />
              <span>{cardToEdit ? 'Lưu Thay Đổi' : 'Tạo Mới Card'}</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
