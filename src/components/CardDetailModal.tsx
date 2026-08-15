import React, { useState } from 'react';
import { MegaplexCard } from '../types';
import { 
  X, 
  Copy, 
  Check, 
  Printer, 
  ExternalLink, 
  FileText, 
  Edit3, 
  ShieldCheck,
  Zap,
  MapPin,
  Box,
  Calendar,
  Layers,
  Cpu,
  Radio
} from 'lucide-react';
import { SHEET_URL } from '../data/initialData';

interface CardDetailModalProps {
  card: MegaplexCard | null;
  onClose: () => void;
  onEdit: (card: MegaplexCard) => void;
}

export const CardDetailModal: React.FC<CardDetailModalProps> = ({
  card,
  onClose,
  onEdit,
}) => {
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  if (!card) return null;

  const copyField = (text: string, key: string) => {
    navigator.clipboard.writeText(text);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 2000);
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs animate-fadeIn">
      <div 
        className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 max-w-2xl w-full shadow-2xl overflow-hidden flex flex-col max-h-[90vh]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="p-5 border-b border-slate-200 dark:border-slate-800 bg-slate-50/80 dark:bg-slate-800/50 flex items-start justify-between">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <span className="px-2 py-0.5 rounded text-xs font-bold bg-blue-600 text-white">
                {card.dongThietBi || 'MEGAPLEX'}
              </span>
              <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                STT #{card.stt || 'N/A'}
              </span>
              <span className="px-2 py-0.5 rounded-full text-[11px] font-medium bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300">
                {card.trangThai || 'Đang sử dụng'}
              </span>
            </div>
            <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100">
              {card.tenVatTu}
            </h3>
          </div>

          <div className="flex items-center gap-1.5">
            <button
              onClick={handlePrint}
              className="p-2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 hover:bg-slate-200/50 dark:hover:bg-slate-800 rounded-lg transition"
              title="In thông tin thẻ"
            >
              <Printer className="h-4 w-4" />
            </button>
            <button
              onClick={() => onEdit(card)}
              className="p-2 text-slate-400 hover:text-amber-600 hover:bg-amber-50 dark:hover:bg-slate-800 rounded-lg transition"
              title="Chỉnh sửa"
            >
              <Edit3 className="h-4 w-4" />
            </button>
            <button
              onClick={onClose}
              className="p-2 text-slate-400 hover:text-rose-600 hover:bg-rose-50 dark:hover:bg-slate-800 rounded-lg transition"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Modal Body */}
        <div className="p-6 space-y-5 overflow-y-auto text-sm">
          {/* Hardware Identifier Box */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {/* Serial Number */}
            <div className="bg-blue-50/70 dark:bg-blue-950/40 p-3.5 rounded-xl border border-blue-200 dark:border-blue-900/50 flex items-center justify-between">
              <div>
                <div className="text-xs text-blue-600 dark:text-blue-400 font-medium">Serial Number (S/N)</div>
                <div className="font-mono text-base font-bold text-slate-900 dark:text-slate-100 mt-0.5">
                  {card.sn || 'Chưa có S/N'}
                </div>
              </div>
              {card.sn && (
                <button
                  onClick={() => copyField(card.sn, 'sn')}
                  className="p-2 rounded-lg bg-white dark:bg-slate-800 border border-blue-200 dark:border-blue-800 text-slate-600 hover:text-blue-600 shadow-2xs transition"
                  title="Sao chép S/N"
                >
                  {copiedKey === 'sn' ? <Check className="h-4 w-4 text-emerald-500" /> : <Copy className="h-4 w-4" />}
                </button>
              )}
            </div>

            {/* Part Number */}
            <div className="bg-slate-50 dark:bg-slate-800/60 p-3.5 rounded-xl border border-slate-200 dark:border-slate-700 flex items-center justify-between">
              <div>
                <div className="text-xs text-slate-500 dark:text-slate-400 font-medium">Part Number (P/N)</div>
                <div className="font-mono text-base font-bold text-slate-900 dark:text-slate-100 mt-0.5">
                  {card.pn || 'Chưa có P/N'}
                </div>
              </div>
              {card.pn && (
                <button
                  onClick={() => copyField(card.pn, 'pn')}
                  className="p-2 rounded-lg bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-600 hover:text-blue-600 shadow-2xs transition"
                  title="Sao chép P/N"
                >
                  {copiedKey === 'pn' ? <Check className="h-4 w-4 text-emerald-500" /> : <Copy className="h-4 w-4" />}
                </button>
              )}
            </div>
          </div>

          {/* Warehouse & Asset Code */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
            <div className="p-3 rounded-lg border border-slate-200 dark:border-slate-800 space-y-1">
              <span className="text-slate-500 dark:text-slate-400 font-medium flex items-center gap-1">
                <Box className="h-3.5 w-3.5 text-blue-500" />
                <span>Kho lưu trữ & Mã kho:</span>
              </span>
              <div className="font-semibold text-slate-800 dark:text-slate-200">{card.kho || '—'}</div>
              <div className="font-mono text-slate-500">{card.maKho || 'Chưa gắn mã kho'}</div>
            </div>

            <div className="p-3 rounded-lg border border-slate-200 dark:border-slate-800 space-y-1">
              <span className="text-slate-500 dark:text-slate-400 font-medium flex items-center gap-1">
                <MapPin className="h-3.5 w-3.5 text-rose-500" />
                <span>Đơn vị & Địa bàn sử dụng:</span>
              </span>
              <div className="font-semibold text-slate-800 dark:text-slate-200">{card.donViSuDung || 'Đang cập nhật'}</div>
              <div className="text-slate-500">Ngày ghi nhận: {card.ngay || 'Chưa ghi nhận'}</div>
            </div>
          </div>

          {/* Operation & Replacement Details */}
          <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/40 border border-slate-200 dark:border-slate-800 space-y-1.5">
            <h4 className="text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider flex items-center gap-1.5">
              <Zap className="h-3.5 w-3.5 text-amber-500" />
              <span>Nội Dung Hoạt Động & Lịch Sử Thay Thế / Điều Chuyển</span>
            </h4>
            <p className="text-slate-700 dark:text-slate-300 text-xs leading-relaxed">
              {card.noiDung || 'Không có mô tả chi tiết'}
            </p>
            {card.ghiChu && (
              <div className="pt-2 border-t border-slate-200 dark:border-slate-700/60 flex items-center justify-between text-xs text-slate-500">
                <span>Mã Tài Sản / Ghi chú:</span>
                <span className="font-mono font-medium text-slate-700 dark:text-slate-300">{card.ghiChu}</span>
              </div>
            )}
          </div>

          {/* Dispatch / Document PDF Attachments */}
          <div className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 space-y-2">
            <h4 className="text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider flex items-center gap-1.5">
              <FileText className="h-3.5 w-3.5 text-emerald-500" />
              <span>Hồ Sơ Phiếu Xuất & Quyết Định Điều Chuyển</span>
            </h4>

            <div className="flex flex-col gap-1.5 text-xs">
              <div className="flex items-center justify-between text-slate-600 dark:text-slate-400">
                <span>Số Phiếu Xuất (PX):</span>
                <span className="font-mono font-bold text-slate-800 dark:text-slate-200">{card.soPX || 'Chưa xác định'}</span>
              </div>

              {card.phieuXuatFiles ? (
                <div className="mt-1 p-2.5 rounded-lg bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-900/50 text-emerald-800 dark:text-emerald-300 flex items-center justify-between">
                  <div className="flex items-center gap-2 truncate">
                    <FileText className="h-4 w-4 text-emerald-600 flex-shrink-0" />
                    <span className="font-medium truncate">{card.phieuXuatFiles}</span>
                  </div>
                  <span className="text-[10px] px-2 py-0.5 rounded bg-emerald-200 dark:bg-emerald-900 font-semibold flex-shrink-0 ml-2">
                    PDF Đính Kèm
                  </span>
                </div>
              ) : (
                <div className="mt-1 p-2 rounded bg-slate-100 dark:bg-slate-800 text-slate-500 italic text-xs">
                  Chưa có file scan hoặc đang trong quá trình lập phiếu điều chuyển.
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Modal Footer */}
        <div className="p-4 border-t border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/50 flex items-center justify-between text-xs">
          <a
            href={SHEET_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-600 hover:underline flex items-center gap-1"
          >
            <span>Xem trên Google Sheet</span>
            <ExternalLink className="h-3 w-3" />
          </a>

          <button
            onClick={onClose}
            className="px-4 py-2 rounded-lg bg-slate-900 hover:bg-slate-800 dark:bg-slate-100 dark:hover:bg-white text-white dark:text-slate-900 font-medium transition"
          >
            Đóng
          </button>
        </div>
      </div>
    </div>
  );
};
