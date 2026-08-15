import React from 'react';
import { MegaplexCard } from '../types';
import { 
  Layers, 
  Zap, 
  Activity, 
  ArrowRightLeft, 
  Archive, 
  FileText,
  Radio,
  Cpu
} from 'lucide-react';

interface StatsOverviewProps {
  cards: MegaplexCard[];
  onFilterStatus?: (status: string) => void;
  onFilterModel?: (model: string) => void;
  onFilterCategory?: (cat: string) => void;
}

export const StatsOverview: React.FC<StatsOverviewProps> = ({
  cards,
  onFilterStatus,
  onFilterModel,
  onFilterCategory,
}) => {
  const total = cards.length;
  const inUse = cards.filter(c => c.trangThai === 'Đang sử dụng').length;
  const transferred = cards.filter(c => c.trangThai === 'Đã điều chuyển').length;
  const inStock = cards.filter(c => c.trangThai === 'Dự phòng trong kho').length;
  const pendingPX = cards.filter(c => 
    c.trangThai === 'Chờ cập nhật PX' || 
    (c.soPX && (c.soPX.toLowerCase().includes('chưa') || c.soPX.toLowerCase().includes('chờ')))
  ).length;

  const mp4100Count = cards.filter(c => c.dongThietBi === 'MP4100').length;
  const mp2100Count = cards.filter(c => c.dongThietBi === 'MP2100').length;

  const powerAC = cards.filter(c => c.loaiCard === 'Nguồn AC').length;
  const powerDC = cards.filter(c => c.loaiCard === 'Nguồn DC').length;
  const interfaceCards = cards.filter(c => 
    ['FXS', 'FXO', 'E&M', 'Điều khiển CL.2', 'Số liệu LS6N'].includes(c.loaiCard || '')
  ).length;

  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 mb-6">
      {/* 1. Tổng số card */}
      <div 
        onClick={() => onFilterStatus?.('all')}
        className="bg-white dark:bg-slate-900 p-3.5 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm hover:border-blue-400 dark:hover:border-blue-500 cursor-pointer transition flex flex-col justify-between"
      >
        <div className="flex items-center justify-between">
          <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">Tổng Card</span>
          <div className="p-1.5 rounded-lg bg-blue-50 dark:bg-blue-950/60 text-blue-600 dark:text-blue-400">
            <Layers className="h-4 w-4" />
          </div>
        </div>
        <div className="mt-2">
          <div className="text-2xl font-bold text-slate-900 dark:text-slate-100">{total}</div>
          <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5 flex gap-1.5">
            <span className="text-blue-600 font-medium">MP4100: {mp4100Count}</span>
            <span>•</span>
            <span className="text-indigo-600 font-medium">MP2100: {mp2100Count}</span>
          </div>
        </div>
      </div>

      {/* 2. Card Đang Hoạt Động / Sử Dụng */}
      <div 
        onClick={() => onFilterStatus?.('Đang sử dụng')}
        className="bg-white dark:bg-slate-900 p-3.5 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm hover:border-emerald-400 dark:hover:border-emerald-500 cursor-pointer transition flex flex-col justify-between"
      >
        <div className="flex items-center justify-between">
          <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">Đang Sử Dụng</span>
          <div className="p-1.5 rounded-lg bg-emerald-50 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400">
            <Activity className="h-4 w-4" />
          </div>
        </div>
        <div className="mt-2">
          <div className="text-2xl font-bold text-emerald-600 dark:text-emerald-400">{inUse}</div>
          <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
            Tại các tuyến & trạm
          </div>
        </div>
      </div>

      {/* 3. Đã Điều Chuyển */}
      <div 
        onClick={() => onFilterStatus?.('Đã điều chuyển')}
        className="bg-white dark:bg-slate-900 p-3.5 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm hover:border-amber-400 dark:hover:border-amber-500 cursor-pointer transition flex flex-col justify-between"
      >
        <div className="flex items-center justify-between">
          <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">Đã Điều Chuyển</span>
          <div className="p-1.5 rounded-lg bg-amber-50 dark:bg-amber-950/60 text-amber-600 dark:text-amber-400">
            <ArrowRightLeft className="h-4 w-4" />
          </div>
        </div>
        <div className="mt-2">
          <div className="text-2xl font-bold text-amber-600 dark:text-amber-400">{transferred}</div>
          <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
            Radar TSN, CTH, CSN, TWR
          </div>
        </div>
      </div>

      {/* 4. Dự Phòng / Trong Kho */}
      <div 
        onClick={() => onFilterStatus?.('Dự phòng trong kho')}
        className="bg-white dark:bg-slate-900 p-3.5 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm hover:border-indigo-400 dark:hover:border-indigo-500 cursor-pointer transition flex flex-col justify-between"
      >
        <div className="flex items-center justify-between">
          <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">Dự Phòng Kho</span>
          <div className="p-1.5 rounded-lg bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400">
            <Archive className="h-4 w-4" />
          </div>
        </div>
        <div className="mt-2">
          <div className="text-2xl font-bold text-indigo-600 dark:text-indigo-400">{inStock}</div>
          <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
            Sẵn sàng thay thế
          </div>
        </div>
      </div>

      {/* 5. Card Nguồn AC/DC */}
      <div 
        onClick={() => onFilterCategory?.('Nguồn AC')}
        className="bg-white dark:bg-slate-900 p-3.5 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm hover:border-cyan-400 dark:hover:border-cyan-500 cursor-pointer transition flex flex-col justify-between"
      >
        <div className="flex items-center justify-between">
          <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">Card Nguồn</span>
          <div className="p-1.5 rounded-lg bg-cyan-50 dark:bg-cyan-950/60 text-cyan-600 dark:text-cyan-400">
            <Zap className="h-4 w-4" />
          </div>
        </div>
        <div className="mt-2">
          <div className="text-2xl font-bold text-cyan-600 dark:text-cyan-400">{powerAC + powerDC}</div>
          <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5 flex gap-1.5">
            <span>AC 230V: {powerAC}</span>
            <span>•</span>
            <span>DC 48V: {powerDC}</span>
          </div>
        </div>
      </div>

      {/* 6. Card Kênh / Giao diện & Hồ sơ */}
      <div 
        onClick={() => onFilterCategory?.('FXS')}
        className="bg-white dark:bg-slate-900 p-3.5 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm hover:border-purple-400 dark:hover:border-purple-500 cursor-pointer transition flex flex-col justify-between"
      >
        <div className="flex items-center justify-between">
          <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">Card Kênh / Data</span>
          <div className="p-1.5 rounded-lg bg-purple-50 dark:bg-purple-950/60 text-purple-600 dark:text-purple-400">
            <Cpu className="h-4 w-4" />
          </div>
        </div>
        <div className="mt-2">
          <div className="text-2xl font-bold text-purple-600 dark:text-purple-400">{interfaceCards}</div>
          <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
            FXS, FXO, E&M, CL.2, LS6N
          </div>
        </div>
      </div>
    </div>
  );
};
