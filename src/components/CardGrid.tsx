import React, { useState } from 'react';
import { MegaplexCard } from '../types';
import { 
  Copy, 
  Check, 
  Eye, 
  Edit3, 
  Trash2, 
  Zap, 
  Radio, 
  Cpu, 
  FileText, 
  MapPin, 
  Box,
  Layers,
  ArrowRight
} from 'lucide-react';

interface CardGridProps {
  cards: MegaplexCard[];
  onSelectCard: (card: MegaplexCard) => void;
  onEditCard: (card: MegaplexCard) => void;
  onDeleteCard: (cardId: string) => void;
}

export const CardGrid: React.FC<CardGridProps> = ({
  cards,
  onSelectCard,
  onEditCard,
  onDeleteCard,
}) => {
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const copyToClipboard = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const getStatusBadge = (status?: string) => {
    switch (status) {
      case 'Đang sử dụng':
        return (
          <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800 flex items-center gap-1">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
            Đang dùng
          </span>
        );
      case 'Dự phòng trong kho':
        return (
          <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-blue-100 dark:bg-blue-950 text-blue-700 dark:text-blue-300 border border-blue-200 dark:border-blue-800 flex items-center gap-1">
            <span className="w-1.5 h-1.5 rounded-full bg-blue-500"></span>
            Dự phòng
          </span>
        );
      case 'Đã điều chuyển':
        return (
          <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-amber-100 dark:bg-amber-950 text-amber-700 dark:text-amber-300 border border-amber-200 dark:border-amber-800 flex items-center gap-1">
            <span className="w-1.5 h-1.5 rounded-full bg-amber-500"></span>
            Đã điều chuyển
          </span>
        );
      default:
        return (
          <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 border border-slate-200 dark:border-slate-700">
            Chờ cập nhật PX
          </span>
        );
    }
  };

  if (cards.length === 0) {
    return (
      <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 p-12 text-center text-slate-400">
        <Layers className="h-10 w-10 mx-auto mb-2 opacity-40" />
        Không tìm thấy card nào phù hợp với bộ lọc.
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
      {cards.map((card) => {
        const isMp4100 = card.dongThietBi === 'MP4100';

        return (
          <div
            key={card.id}
            className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 hover:border-blue-400 dark:hover:border-blue-500 shadow-sm hover:shadow-md transition flex flex-col justify-between overflow-hidden group"
          >
            {/* Card Header */}
            <div className="p-4 border-b border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/30">
              <div className="flex items-start justify-between gap-2 mb-2">
                <div className="flex items-center gap-1.5">
                  <span className={`px-2 py-0.5 rounded text-[10px] font-bold tracking-wider text-white ${
                    isMp4100 ? 'bg-blue-600' : 'bg-indigo-600'
                  }`}>
                    {card.dongThietBi || 'MEGAPLEX'}
                  </span>
                  <span className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                    {card.loaiCard || 'Card MUX'}
                  </span>
                </div>
                {getStatusBadge(card.trangThai)}
              </div>

              <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100 line-clamp-1" title={card.tenVatTu}>
                {card.tenVatTu}
              </h3>
            </div>

            {/* Card Body */}
            <div className="p-4 space-y-3 flex-1 text-xs">
              {/* S/N & P/N Box */}
              <div className="bg-slate-50 dark:bg-slate-800/60 p-2.5 rounded-lg border border-slate-200 dark:border-slate-700/80 space-y-1.5">
                <div className="flex items-center justify-between">
                  <span className="text-slate-500 dark:text-slate-400 font-medium">Serial (S/N):</span>
                  <div className="flex items-center gap-1">
                    <span className="font-mono font-bold text-blue-700 dark:text-blue-300">
                      {card.sn || '—'}
                    </span>
                    {card.sn && (
                      <button
                        onClick={() => copyToClipboard(card.sn, `sn-${card.id}`)}
                        className="text-slate-400 hover:text-blue-500 p-0.5"
                        title="Sao chép S/N"
                      >
                        {copiedId === `sn-${card.id}` ? <Check className="h-3 w-3 text-emerald-500" /> : <Copy className="h-3 w-3" />}
                      </button>
                    )}
                  </div>
                </div>

                <div className="flex items-center justify-between border-t border-slate-200/60 dark:border-slate-700/50 pt-1.5">
                  <span className="text-slate-500 dark:text-slate-400 font-medium">Part Number:</span>
                  <span className="font-mono text-slate-700 dark:text-slate-300 font-medium">
                    {card.pn || '—'}
                  </span>
                </div>
              </div>

              {/* Warehouse & Station info */}
              <div className="grid grid-cols-2 gap-2 text-[11px]">
                <div className="flex items-start gap-1.5 text-slate-600 dark:text-slate-300">
                  <Box className="h-3.5 w-3.5 text-slate-400 flex-shrink-0 mt-0.5" />
                  <div>
                    <div className="font-semibold text-slate-700 dark:text-slate-200">{card.kho || 'Kho: Chưa rõ'}</div>
                    <div className="font-mono text-[10px] text-slate-400">{card.maKho || '—'}</div>
                  </div>
                </div>

                <div className="flex items-start gap-1.5 text-slate-600 dark:text-slate-300">
                  <MapPin className="h-3.5 w-3.5 text-rose-500 flex-shrink-0 mt-0.5" />
                  <div>
                    <div className="font-semibold text-slate-700 dark:text-slate-200">{card.donViSuDung || 'Đang cập nhật'}</div>
                    <div className="text-[10px] text-slate-400">{card.ngay || '—'}</div>
                  </div>
                </div>
              </div>

              {/* Description / Content */}
              <div className="bg-slate-100/50 dark:bg-slate-800/30 p-2 rounded text-slate-600 dark:text-slate-300 text-[11px] leading-relaxed line-clamp-2" title={card.noiDung}>
                {card.noiDung || 'Không có mô tả chi tiết'}
              </div>

              {/* Attached file info */}
              {card.phieuXuatFiles && (
                <div className="flex items-center gap-1.5 text-[11px] text-slate-500 dark:text-slate-400 truncate">
                  <FileText className="h-3.5 w-3.5 text-emerald-500 flex-shrink-0" />
                  <span className="truncate">{card.phieuXuatFiles}</span>
                </div>
              )}
            </div>

            {/* Card Footer Actions */}
            <div className="px-4 py-2.5 bg-slate-50 dark:bg-slate-800/40 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs">
              <span className="text-[10px] text-slate-400 font-mono">
                STT: {card.stt || '—'}
              </span>

              <div className="flex items-center gap-1">
                <button
                  onClick={() => onSelectCard(card)}
                  className="inline-flex items-center gap-1 px-2 py-1 rounded bg-blue-50 dark:bg-blue-950/60 text-blue-700 dark:text-blue-300 hover:bg-blue-100 font-medium transition"
                >
                  <Eye className="h-3 w-3" />
                  <span>Chi tiết</span>
                </button>

                <button
                  onClick={() => onEditCard(card)}
                  className="p-1 rounded text-slate-500 hover:text-amber-600 hover:bg-slate-200 dark:hover:bg-slate-700 transition"
                  title="Chỉnh sửa"
                >
                  <Edit3 className="h-3.5 w-3.5" />
                </button>

                <button
                  onClick={() => onDeleteCard(card.id)}
                  className="p-1 rounded text-slate-400 hover:text-rose-600 hover:bg-rose-50 dark:hover:bg-slate-700 transition"
                  title="Xóa"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};
