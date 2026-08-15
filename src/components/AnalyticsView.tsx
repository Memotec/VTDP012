import React from 'react';
import { MegaplexCard } from '../types';
import { 
  BarChart3, 
  PieChart, 
  Layers, 
  Zap, 
  AlertTriangle, 
  ShieldAlert, 
  CheckCircle2,
  TrendingUp,
  Cpu,
  Radio
} from 'lucide-react';

interface AnalyticsViewProps {
  cards: MegaplexCard[];
}

export const AnalyticsView: React.FC<AnalyticsViewProps> = ({ cards }) => {
  const total = cards.length;

  // By Model
  const mp4100 = cards.filter(c => c.dongThietBi === 'MP4100').length;
  const mp2100 = cards.filter(c => c.dongThietBi === 'MP2100').length;
  const otherModel = total - mp4100 - mp2100;

  // By Type
  const typeCounts: Record<string, number> = {};
  cards.forEach(c => {
    const type = c.loaiCard || 'Khác';
    typeCounts[type] = (typeCounts[type] || 0) + 1;
  });

  // By Warehouse
  const warehouseCounts: Record<string, number> = {};
  cards.forEach(c => {
    const w = c.kho || 'Kho khác';
    warehouseCounts[w] = (warehouseCounts[w] || 0) + 1;
  });

  // By Status
  const statusCounts: Record<string, number> = {};
  cards.forEach(c => {
    const s = c.trangThai || 'Khác';
    statusCounts[s] = (statusCounts[s] || 0) + 1;
  });

  // By Unit
  const unitCounts: Record<string, number> = {};
  cards.forEach(c => {
    const u = c.donViSuDung || 'Chưa phân loại';
    unitCounts[u] = (unitCounts[u] || 0) + 1;
  });

  return (
    <div className="space-y-6">
      {/* Top Banner Analysis */}
      <div className="bg-gradient-to-r from-blue-900 to-slate-900 text-white rounded-xl p-5 shadow-sm">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="p-1.5 rounded-lg bg-blue-500/30 text-blue-300">
                <BarChart3 className="h-5 w-5" />
              </span>
              <h3 className="text-base font-bold">Thống Kê Cơ Cấu Vật Tư & Thiết Bị Megaplex</h3>
            </div>
            <p className="text-xs text-blue-200/80">
              Tổng số lượng quản lý: <strong className="text-white">{total} Card vật tư</strong> thuộc hệ thống ghép kênh MP2100 và MP4100.
            </p>
          </div>

          <div className="flex items-center gap-3 bg-white/10 px-3.5 py-2 rounded-lg border border-white/10 text-xs">
            <div className="text-center px-2">
              <div className="text-lg font-bold text-white">{mp4100}</div>
              <div className="text-[10px] text-blue-200">MP-4100</div>
            </div>
            <div className="w-px h-8 bg-white/20"></div>
            <div className="text-center px-2">
              <div className="text-lg font-bold text-white">{mp2100}</div>
              <div className="text-[10px] text-blue-200">MP-2100</div>
            </div>
          </div>
        </div>
      </div>

      {/* Grid 4 columns for metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {/* 1. Phân loại theo Chủng Loại Card */}
        <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 p-4 shadow-sm">
          <h4 className="text-xs font-bold text-slate-700 dark:text-slate-200 uppercase tracking-wider mb-3 flex items-center gap-1.5">
            <Cpu className="h-4 w-4 text-blue-500" />
            <span>Phân Loại Theo Chức Năng Card</span>
          </h4>

          <div className="space-y-2.5 text-xs">
            {Object.entries(typeCounts)
              .sort((a, b) => b[1] - a[1])
              .map(([type, count]) => {
                const percent = Math.round((count / total) * 100);
                return (
                  <div key={type} className="space-y-1">
                    <div className="flex justify-between font-medium">
                      <span className="text-slate-700 dark:text-slate-300">{type}</span>
                      <span className="text-slate-500 font-semibold">{count} ({percent}%)</span>
                    </div>
                    <div className="w-full h-2 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-blue-500 rounded-full transition-all duration-500"
                        style={{ width: `${percent}%` }}
                      ></div>
                    </div>
                  </div>
                );
              })}
          </div>
        </div>

        {/* 2. Phân bố theo Trạng Thái & Tình Trạng */}
        <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 p-4 shadow-sm">
          <h4 className="text-xs font-bold text-slate-700 dark:text-slate-200 uppercase tracking-wider mb-3 flex items-center gap-1.5">
            <Layers className="h-4 w-4 text-emerald-500" />
            <span>Tình Trạng Vận Hành & Điều Chuyển</span>
          </h4>

          <div className="space-y-3 text-xs">
            {Object.entries(statusCounts)
              .sort((a, b) => b[1] - a[1])
              .map(([status, count]) => {
                const percent = Math.round((count / total) * 100);
                const color = 
                  status === 'Đang sử dụng' ? 'bg-emerald-500' :
                  status === 'Đã điều chuyển' ? 'bg-amber-500' :
                  status === 'Dự phòng trong kho' ? 'bg-blue-500' : 'bg-slate-400';

                return (
                  <div key={status} className="space-y-1">
                    <div className="flex justify-between font-medium">
                      <span className="text-slate-700 dark:text-slate-300">{status}</span>
                      <span className="text-slate-500 font-semibold">{count} ({percent}%)</span>
                    </div>
                    <div className="w-full h-2 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                      <div
                        className={`h-full ${color} rounded-full transition-all duration-500`}
                        style={{ width: `${percent}%` }}
                      ></div>
                    </div>
                  </div>
                );
              })}
          </div>
        </div>

        {/* 3. Phân bố theo Kho Quản Lý */}
        <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 p-4 shadow-sm">
          <h4 className="text-xs font-bold text-slate-700 dark:text-slate-200 uppercase tracking-wider mb-3 flex items-center gap-1.5">
            <Radio className="h-4 w-4 text-purple-500" />
            <span>Nguồn Kho Lưu Trữ / Cung Cấp</span>
          </h4>

          <div className="space-y-2.5 text-xs">
            {Object.entries(warehouseCounts)
              .sort((a, b) => b[1] - a[1])
              .map(([wh, count]) => {
                const percent = Math.round((count / total) * 100);
                return (
                  <div key={wh} className="space-y-1">
                    <div className="flex justify-between font-medium">
                      <span className="text-slate-700 dark:text-slate-300">{wh}</span>
                      <span className="text-slate-500 font-semibold">{count} ({percent}%)</span>
                    </div>
                    <div className="w-full h-2 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-purple-500 rounded-full transition-all duration-500"
                        style={{ width: `${percent}%` }}
                      ></div>
                    </div>
                  </div>
                );
              })}
          </div>
        </div>
      </div>

      {/* Đơn vị sử dụng bảng phân tích chi tiết */}
      <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 p-4 shadow-sm">
        <h4 className="text-xs font-bold text-slate-700 dark:text-slate-200 uppercase tracking-wider mb-3">
          Tỷ Trọng Trang Bị Cho Các Đài / Trạm Độc Lập
        </h4>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
          {Object.entries(unitCounts)
            .sort((a, b) => b[1] - a[1])
            .map(([unit, count]) => (
              <div key={unit} className="bg-slate-50 dark:bg-slate-800/60 p-3 rounded-lg border border-slate-200 dark:border-slate-700/60 text-center">
                <div className="text-lg font-bold text-blue-600 dark:text-blue-400">{count}</div>
                <div className="text-[11px] font-medium text-slate-700 dark:text-slate-200 line-clamp-1 mt-0.5">{unit}</div>
                <div className="text-[10px] text-slate-400 mt-0.5">{Math.round((count / total) * 100)}% tổng số</div>
              </div>
            ))}
        </div>
      </div>
    </div>
  );
};
