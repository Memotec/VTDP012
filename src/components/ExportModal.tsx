import React, { useState } from 'react';
import Papa from 'papaparse';
import { MegaplexCard } from '../types';
import { 
  Download, 
  X, 
  FileSpreadsheet, 
  FileText, 
  Copy, 
  Check, 
  Printer,
  ExternalLink
} from 'lucide-react';
import { SHEET_URL } from '../data/initialData';

interface ExportModalProps {
  isOpen: boolean;
  onClose: () => void;
  cards: MegaplexCard[];
}

export const ExportModal: React.FC<ExportModalProps> = ({
  isOpen,
  onClose,
  cards,
}) => {
  const [copied, setCopied] = useState(false);

  if (!isOpen) return null;

  const exportCSV = () => {
    const exportData = cards.map(c => ({
      'Số TT': c.stt,
      'Số PX/ Ngày': c.soPX,
      'Ngày': c.ngay,
      'Tên Vật Tư': c.tenVatTu,
      'Kho/Mã Kho': c.kho,
      'Mã Kho': c.maKho,
      'P/N': c.pn,
      'S/N': c.sn,
      'Nội Dung': c.noiDung,
      'Mục đích/ Đơn vị sử dụng': c.donViSuDung,
      'Phiếu Xuất': c.phieuXuatFiles,
      'Ghi chú': c.ghiChu,
      'Dòng Thiết Bị': c.dongThietBi,
      'Loại Card': c.loaiCard,
      'Trạng Thái': c.trangThai,
    }));

    const csv = Papa.unparse(exportData);
    const blob = new Blob(['\uFEFF' + csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.setAttribute('href', url);
    link.setAttribute('download', `Thong_Ke_Card_Megaplex_${new Date().toISOString().slice(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const copyJSON = () => {
    navigator.clipboard.writeText(JSON.stringify(cards, null, 2));
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs animate-fadeIn">
      <div 
        className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 max-w-lg w-full shadow-2xl overflow-hidden flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="p-4 border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/60 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="p-1.5 rounded-lg bg-amber-500 text-white">
              <Download className="h-4 w-4" />
            </div>
            <h3 className="font-bold text-slate-900 dark:text-slate-100 text-sm">
              Xuất Báo Cáo & Dữ Liệu Megaplex
            </h3>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 rounded-lg"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Body Options */}
        <div className="p-5 space-y-3 text-xs">
          <p className="text-slate-600 dark:text-slate-300">
            Bạn có thể xuất toàn bộ {cards.length} bản ghi card ghép kênh sang các định dạng tệp hoặc in bảng kiểm kê:
          </p>

          {/* Option 1: CSV / Excel */}
          <button
            onClick={exportCSV}
            className="w-full p-3.5 rounded-xl border border-slate-200 dark:border-slate-800 hover:border-emerald-500 dark:hover:border-emerald-500 bg-slate-50/50 dark:bg-slate-800/40 hover:bg-emerald-50/30 dark:hover:bg-emerald-950/20 text-left transition flex items-center justify-between group"
          >
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-emerald-100 dark:bg-emerald-950 text-emerald-600 dark:text-emerald-400">
                <FileSpreadsheet className="h-5 w-5" />
              </div>
              <div>
                <div className="font-bold text-slate-900 dark:text-slate-100 text-sm">
                  Xuất File CSV (Tương thích Excel)
                </div>
                <div className="text-slate-500 text-[11px] mt-0.5">
                  Định dạng chuẩn UTF-8 có dấu, bao gồm đầy đủ các cột và tình trạng
                </div>
              </div>
            </div>
            <Download className="h-4 w-4 text-slate-400 group-hover:text-emerald-600 transition" />
          </button>

          {/* Option 2: Copy JSON */}
          <button
            onClick={copyJSON}
            className="w-full p-3.5 rounded-xl border border-slate-200 dark:border-slate-800 hover:border-blue-500 dark:hover:border-blue-500 bg-slate-50/50 dark:bg-slate-800/40 hover:bg-blue-50/30 dark:hover:bg-blue-950/20 text-left transition flex items-center justify-between group"
          >
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-blue-100 dark:bg-blue-950 text-blue-600 dark:text-blue-400">
                <Copy className="h-5 w-5" />
              </div>
              <div>
                <div className="font-bold text-slate-900 dark:text-slate-100 text-sm">
                  Sao Chép Dữ Liệu JSON
                </div>
                <div className="text-slate-500 text-[11px] mt-0.5">
                  Dành cho lập trình viên hoặc tích hợp hệ thống phần mềm
                </div>
              </div>
            </div>
            {copied ? (
              <Check className="h-4 w-4 text-emerald-500" />
            ) : (
              <Copy className="h-4 w-4 text-slate-400 group-hover:text-blue-600 transition" />
            )}
          </button>

          {/* Option 3: Print */}
          <button
            onClick={handlePrint}
            className="w-full p-3.5 rounded-xl border border-slate-200 dark:border-slate-800 hover:border-purple-500 dark:hover:border-purple-500 bg-slate-50/50 dark:bg-slate-800/40 hover:bg-purple-50/30 dark:hover:bg-purple-950/20 text-left transition flex items-center justify-between group"
          >
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-purple-100 dark:bg-purple-950 text-purple-600 dark:text-purple-400">
                <Printer className="h-5 w-5" />
              </div>
              <div>
                <div className="font-bold text-slate-900 dark:text-slate-100 text-sm">
                  In Bảng Kiểm Kê & Báo Cáo
                </div>
                <div className="text-slate-500 text-[11px] mt-0.5">
                  Mở hộp thoại in ấn hoặc lưu PDF bản trình bày
                </div>
              </div>
            </div>
            <Printer className="h-4 w-4 text-slate-400 group-hover:text-purple-600 transition" />
          </button>
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/50 flex items-center justify-between text-xs">
          <a
            href={SHEET_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-600 hover:underline flex items-center gap-1"
          >
            <span>Mở Google Sheet gốc</span>
            <ExternalLink className="h-3 w-3" />
          </a>

          <button
            onClick={onClose}
            className="px-4 py-2 rounded-lg bg-slate-900 hover:bg-slate-800 text-white font-medium transition"
          >
            Đóng
          </button>
        </div>
      </div>
    </div>
  );
};
