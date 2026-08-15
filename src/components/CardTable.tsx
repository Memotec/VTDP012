import React, { useState } from 'react';
import { MegaplexCard } from '../types';
import { 
  Copy, 
  Check, 
  FileText, 
  ExternalLink, 
  Edit3, 
  Trash2, 
  Eye, 
  Zap, 
  Cpu, 
  Radio, 
  Layers,
  ArrowUpDown,
  FileCheck,
  FileClock
} from 'lucide-react';

interface CardTableProps {
  cards: MegaplexCard[];
  onSelectCard: (card: MegaplexCard) => void;
  onEditCard: (card: MegaplexCard) => void;
  onDeleteCard: (cardId: string) => void;
}

export const CardTable: React.FC<CardTableProps> = ({
  cards,
  onSelectCard,
  onEditCard,
  onDeleteCard,
}) => {
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [sortField, setSortField] = useState<keyof MegaplexCard>('stt');
  const [sortAsc, setSortAsc] = useState<boolean>(true);

  const copyToClipboard = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const handleSort = (field: keyof MegaplexCard) => {
    if (sortField === field) {
      setSortAsc(!sortAsc);
    } else {
      setSortField(field);
      setSortAsc(true);
    }
  };

  const sortedCards = [...cards].sort((a, b) => {
    let valA = a[sortField] || '';
    let valB = b[sortField] || '';

    // Numeric sort for STT if possible
    if (sortField === 'stt') {
      const numA = typeof valA === 'number' ? valA : parseInt(String(valA), 10) || 9999;
      const numB = typeof valB === 'number' ? valB : parseInt(String(valB), 10) || 9999;
      return sortAsc ? numA - numB : numB - numA;
    }

    const strA = String(valA).toLowerCase();
    const strB = String(valB).toLowerCase();
    return sortAsc ? strA.localeCompare(strB) : strB.localeCompare(strA);
  });

  const getStatusBadge = (status?: string) => {
    switch (status) {
      case 'Đang sử dụng':
        return (
          <span className="inline-flex items-center px-2 py-0.5 rounded-md text-[11px] font-medium bg-emerald-100 dark:bg-emerald-950/80 text-emerald-800 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 mr-1 animate-pulse"></span>
            Đang sử dụng
          </span>
        );
      case 'Dự phòng trong kho':
        return (
          <span className="inline-flex items-center px-2 py-0.5 rounded-md text-[11px] font-medium bg-blue-100 dark:bg-blue-950/80 text-blue-800 dark:text-blue-300 border border-blue-200 dark:border-blue-800">
            <span className="w-1.5 h-1.5 rounded-full bg-blue-500 mr-1"></span>
            Dự phòng kho
          </span>
        );
      case 'Đã điều chuyển':
        return (
          <span className="inline-flex items-center px-2 py-0.5 rounded-md text-[11px] font-medium bg-amber-100 dark:bg-amber-950/80 text-amber-800 dark:text-amber-300 border border-amber-200 dark:border-amber-800">
            <span className="w-1.5 h-1.5 rounded-full bg-amber-500 mr-1"></span>
            Đã điều chuyển
          </span>
        );
      default:
        return (
          <span className="inline-flex items-center px-2 py-0.5 rounded-md text-[11px] font-medium bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700">
            <span className="w-1.5 h-1.5 rounded-full bg-slate-400 mr-1"></span>
            Chờ cập nhật PX
          </span>
        );
    }
  };

  const getModelBadge = (model?: string) => {
    if (model === 'MP4100') {
      return (
        <span className="px-1.5 py-0.5 rounded text-[10px] font-bold bg-blue-600 text-white tracking-wider">
          MP4100
        </span>
      );
    }
    if (model === 'MP2100') {
      return (
        <span className="px-1.5 py-0.5 rounded text-[10px] font-bold bg-indigo-600 text-white tracking-wider">
          MP2100
        </span>
      );
    }
    return null;
  };

  const getCardTypeIcon = (loai?: string) => {
    if (loai?.includes('Nguồn')) return <Zap className="h-3.5 w-3.5 text-amber-500 inline mr-1" />;
    if (loai?.includes('FXS') || loai?.includes('FXO') || loai?.includes('E&M')) {
      return <Radio className="h-3.5 w-3.5 text-sky-500 inline mr-1" />;
    }
    return <Cpu className="h-3.5 w-3.5 text-purple-500 inline mr-1" />;
  };

  return (
    <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full text-left text-xs border-collapse">
          <thead>
            <tr className="bg-slate-100/80 dark:bg-slate-800/80 text-slate-600 dark:text-slate-300 border-b border-slate-200 dark:border-slate-700 font-semibold select-none">
              <th 
                className="py-3 px-3 w-12 text-center cursor-pointer hover:bg-slate-200 dark:hover:bg-slate-700/50"
                onClick={() => handleSort('stt')}
              >
                <div className="flex items-center justify-center gap-1">
                  <span>STT</span>
                  <ArrowUpDown className="h-3 w-3 opacity-60" />
                </div>
              </th>

              <th 
                className="py-3 px-3 cursor-pointer hover:bg-slate-200 dark:hover:bg-slate-700/50"
                onClick={() => handleSort('tenVatTu')}
              >
                <div className="flex items-center gap-1">
                  <span>Tên Vật Tư / Thiết Bị</span>
                  <ArrowUpDown className="h-3 w-3 opacity-60" />
                </div>
              </th>

              <th 
                className="py-3 px-3 cursor-pointer hover:bg-slate-200 dark:hover:bg-slate-700/50"
                onClick={() => handleSort('pn')}
              >
                <div className="flex items-center gap-1">
                  <span>Part Number (P/N)</span>
                  <ArrowUpDown className="h-3 w-3 opacity-60" />
                </div>
              </th>

              <th 
                className="py-3 px-3 cursor-pointer hover:bg-slate-200 dark:hover:bg-slate-700/50"
                onClick={() => handleSort('sn')}
              >
                <div className="flex items-center gap-1">
                  <span>Serial (S/N)</span>
                  <ArrowUpDown className="h-3 w-3 opacity-60" />
                </div>
              </th>

              <th 
                className="py-3 px-3 cursor-pointer hover:bg-slate-200 dark:hover:bg-slate-700/50"
                onClick={() => handleSort('maKho')}
              >
                <div className="flex items-center gap-1">
                  <span>Kho / Mã Kho</span>
                  <ArrowUpDown className="h-3 w-3 opacity-60" />
                </div>
              </th>

              <th 
                className="py-3 px-3 cursor-pointer hover:bg-slate-200 dark:hover:bg-slate-700/50"
                onClick={() => handleSort('donViSuDung')}
              >
                <div className="flex items-center gap-1">
                  <span>Đơn Vị Sử Dụng</span>
                  <ArrowUpDown className="h-3 w-3 opacity-60" />
                </div>
              </th>

              <th className="py-3 px-3">Tình Trạng & Tuyến Sử Dụng</th>

              <th 
                className="py-3 px-3 cursor-pointer hover:bg-slate-200 dark:hover:bg-slate-700/50"
                onClick={() => handleSort('trangThai')}
              >
                <div className="flex items-center gap-1">
                  <span>Trạng Thái</span>
                  <ArrowUpDown className="h-3 w-3 opacity-60" />
                </div>
              </th>

              <th className="py-3 px-3">Phiếu Xuất / Hồ Sơ</th>

              <th className="py-3 px-3 text-right">Thao Tác</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200 dark:divide-slate-800/60">
            {sortedCards.length === 0 ? (
              <tr>
                <td colSpan={10} className="py-12 text-center text-slate-400">
                  <Layers className="h-8 w-8 mx-auto mb-2 opacity-40" />
                  Không tìm thấy card nào phù hợp với bộ lọc.
                </td>
              </tr>
            ) : (
              sortedCards.map((card) => {
                const hasPdf = Boolean(card.phieuXuatFiles && !card.phieuXuatFiles.toLowerCase().includes('đang cập nhật') && card.phieuXuatFiles.trim() !== '');

                return (
                  <tr 
                    key={card.id}
                    className="hover:bg-slate-50/80 dark:hover:bg-slate-800/40 transition group"
                  >
                    {/* STT */}
                    <td className="py-2.5 px-3 text-center text-slate-500 dark:text-slate-400 font-mono font-semibold">
                      {card.stt || '—'}
                    </td>

                    {/* Tên Vật Tư */}
                    <td className="py-2.5 px-3 font-medium text-slate-900 dark:text-slate-100">
                      <div className="flex items-center gap-1.5">
                        {getModelBadge(card.dongThietBi)}
                        <span className="font-semibold">{card.tenVatTu}</span>
                      </div>
                      {card.loaiCard && (
                        <div className="text-[11px] text-slate-500 dark:text-slate-400 flex items-center mt-0.5">
                          {getCardTypeIcon(card.loaiCard)}
                          <span>{card.loaiCard}</span>
                        </div>
                      )}
                    </td>

                    {/* P/N */}
                    <td className="py-2.5 px-3 font-mono font-medium text-slate-700 dark:text-slate-300">
                      <div className="flex items-center gap-1">
                        <span className="bg-slate-100 dark:bg-slate-800 px-1.5 py-0.5 rounded border border-slate-200 dark:border-slate-700">
                          {card.pn || '—'}
                        </span>
                        {card.pn && (
                          <button
                            onClick={() => copyToClipboard(card.pn, `pn-${card.id}`)}
                            className="text-slate-400 hover:text-blue-500 opacity-0 group-hover:opacity-100 transition p-1"
                            title="Sao chép P/N"
                          >
                            {copiedId === `pn-${card.id}` ? <Check className="h-3 w-3 text-emerald-500" /> : <Copy className="h-3 w-3" />}
                          </button>
                        )}
                      </div>
                    </td>

                    {/* S/N */}
                    <td className="py-2.5 px-3 font-mono font-semibold text-blue-700 dark:text-blue-400">
                      <div className="flex items-center gap-1">
                        <span className="bg-blue-50 dark:bg-blue-950/60 text-blue-800 dark:text-blue-300 px-1.5 py-0.5 rounded border border-blue-200 dark:border-blue-900/50">
                          {card.sn || '—'}
                        </span>
                        {card.sn && (
                          <button
                            onClick={() => copyToClipboard(card.sn, `sn-${card.id}`)}
                            className="text-slate-400 hover:text-blue-500 opacity-0 group-hover:opacity-100 transition p-1"
                            title="Sao chép S/N"
                          >
                            {copiedId === `sn-${card.id}` ? <Check className="h-3 w-3 text-emerald-500" /> : <Copy className="h-3 w-3" />}
                          </button>
                        )}
                      </div>
                    </td>

                    {/* Kho / Mã Kho */}
                    <td className="py-2.5 px-3 text-slate-700 dark:text-slate-300">
                      <div className="font-medium text-[11px] text-slate-800 dark:text-slate-200">{card.kho || '—'}</div>
                      <div className="font-mono text-[10px] text-slate-500 dark:text-slate-400">{card.maKho || '—'}</div>
                    </td>

                    {/* Đơn vị sử dụng */}
                    <td className="py-2.5 px-3">
                      <span className="inline-flex items-center px-2 py-0.5 rounded font-medium bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200 border border-slate-200 dark:border-slate-700 text-[11px]">
                        {card.donViSuDung || 'Đang cập nhật'}
                      </span>
                    </td>

                    {/* Nội dung chi tiết */}
                    <td className="py-2.5 px-3 max-w-xs text-slate-600 dark:text-slate-300 text-[11px] leading-relaxed">
                      <p className="line-clamp-2" title={card.noiDung}>
                        {card.noiDung || '—'}
                      </p>
                      {card.ghiChu && (
                        <span className="inline-block mt-0.5 text-[10px] text-slate-400 font-mono">
                          Mã TS: {card.ghiChu}
                        </span>
                      )}
                    </td>

                    {/* Trạng thái */}
                    <td className="py-2.5 px-3 whitespace-nowrap">
                      {getStatusBadge(card.trangThai)}
                    </td>

                    {/* Hồ sơ PX */}
                    <td className="py-2.5 px-3 text-[11px] text-slate-600 dark:text-slate-400 max-w-[150px]">
                      {hasPdf ? (
                        <div className="flex items-center gap-1 text-emerald-700 dark:text-emerald-400 font-medium" title={card.phieuXuatFiles}>
                          <FileCheck className="h-3.5 w-3.5 flex-shrink-0" />
                          <span className="truncate">{card.soPX || 'Có file PDF'}</span>
                        </div>
                      ) : (
                        <div className="flex items-center gap-1 text-slate-400 italic">
                          <FileClock className="h-3.5 w-3.5 flex-shrink-0" />
                          <span className="truncate">{card.soPX || 'Chưa PX'}</span>
                        </div>
                      )}
                    </td>

                    {/* Action buttons */}
                    <td className="py-2.5 px-3 text-right whitespace-nowrap">
                      <div className="flex items-center justify-end gap-1">
                        <button
                          onClick={() => onSelectCard(card)}
                          className="p-1.5 rounded-md text-slate-500 hover:text-blue-600 hover:bg-blue-50 dark:hover:bg-slate-800 transition"
                          title="Xem chi tiết"
                        >
                          <Eye className="h-3.5 w-3.5" />
                        </button>

                        <button
                          onClick={() => onEditCard(card)}
                          className="p-1.5 rounded-md text-slate-500 hover:text-amber-600 hover:bg-amber-50 dark:hover:bg-slate-800 transition"
                          title="Chỉnh sửa thông tin"
                        >
                          <Edit3 className="h-3.5 w-3.5" />
                        </button>

                        <button
                          onClick={() => onDeleteCard(card.id)}
                          className="p-1.5 rounded-md text-slate-400 hover:text-rose-600 hover:bg-rose-50 dark:hover:bg-slate-800 transition"
                          title="Xóa card"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};
