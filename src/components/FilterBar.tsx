import React from 'react';
import { 
  Search, 
  X, 
  Filter, 
  Table as TableIcon, 
  LayoutGrid, 
  Network, 
  BarChart3,
  RotateCcw
} from 'lucide-react';
import { FilterState, ViewMode } from '../types';

interface FilterBarProps {
  filter: FilterState;
  setFilter: React.Dispatch<React.SetStateAction<FilterState>>;
  viewMode: ViewMode;
  setViewMode: (mode: ViewMode) => void;
  units: string[];
  warehouses: string[];
  cardTypes: string[];
  totalFiltered: number;
  totalCards: number;
}

export const FilterBar: React.FC<FilterBarProps> = ({
  filter,
  setFilter,
  viewMode,
  setViewMode,
  units,
  warehouses,
  cardTypes,
  totalFiltered,
  totalCards,
}) => {
  const hasActiveFilters = 
    filter.search !== '' ||
    filter.dongThietBi !== 'all' ||
    filter.loaiCard !== 'all' ||
    filter.kho !== 'all' ||
    filter.donViSuDung !== 'all' ||
    filter.trangThai !== 'all' ||
    filter.hasPXOnly !== 'all';

  const resetFilters = () => {
    setFilter({
      search: '',
      dongThietBi: 'all',
      loaiCard: 'all',
      kho: 'all',
      donViSuDung: 'all',
      trangThai: 'all',
      hasPXOnly: 'all',
    });
  };

  return (
    <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 p-4 mb-5 shadow-sm space-y-3">
      {/* Top row: Search input + View Switcher */}
      <div className="flex flex-col sm:flex-row gap-3 items-stretch sm:items-center justify-between">
        {/* Search bar */}
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
          <input
            type="text"
            value={filter.search}
            onChange={(e) => setFilter(prev => ({ ...prev, search: e.target.value }))}
            placeholder="Tìm theo Serial (S/N), P/N, Mã Kho, Số PX, Tuyến đường (ACC-DAN, Bà Quẹo...)..."
            className="w-full pl-9 pr-8 py-2 bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 rounded-lg text-sm text-slate-900 dark:text-slate-100 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
          />
          {filter.search && (
            <button
              onClick={() => setFilter(prev => ({ ...prev, search: '' }))}
              className="absolute right-2.5 top-1/2 -translate-y-1/2 p-0.5 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          )}
        </div>

        {/* View Mode Segmented Controls */}
        <div className="flex items-center bg-slate-100 dark:bg-slate-800 p-1 rounded-lg border border-slate-200 dark:border-slate-700 self-end sm:self-auto">
          <button
            onClick={() => setViewMode('table')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium transition ${
              viewMode === 'table'
                ? 'bg-white dark:bg-slate-900 text-blue-600 dark:text-blue-400 shadow-xs'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
            }`}
            title="Dạng bảng chi tiết"
          >
            <TableIcon className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Bảng</span>
          </button>

          <button
            onClick={() => setViewMode('cards')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium transition ${
              viewMode === 'cards'
                ? 'bg-white dark:bg-slate-900 text-blue-600 dark:text-blue-400 shadow-xs'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
            }`}
            title="Dạng thẻ lưới"
          >
            <LayoutGrid className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Thẻ</span>
          </button>

          <button
            onClick={() => setViewMode('stations')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium transition ${
              viewMode === 'stations'
                ? 'bg-white dark:bg-slate-900 text-blue-600 dark:text-blue-400 shadow-xs'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
            }`}
            title="Phân bố theo Đài / Trạm"
          >
            <Network className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Theo Đài/Trạm</span>
          </button>

          <button
            onClick={() => setViewMode('analytics')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium transition ${
              viewMode === 'analytics'
                ? 'bg-white dark:bg-slate-900 text-blue-600 dark:text-blue-400 shadow-xs'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
            }`}
            title="Biểu đồ phân tích"
          >
            <BarChart3 className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Thống Kê</span>
          </button>
        </div>
      </div>

      {/* Second row: Dropdown filters */}
      <div className="flex flex-wrap items-center gap-2 pt-1 border-t border-slate-100 dark:border-slate-800 text-xs">
        <span className="text-slate-500 dark:text-slate-400 font-medium flex items-center gap-1">
          <Filter className="h-3.5 w-3.5" />
          <span>Lọc:</span>
        </span>

        {/* Dòng Thiết Bị */}
        <select
          value={filter.dongThietBi}
          onChange={(e) => setFilter(prev => ({ ...prev, dongThietBi: e.target.value }))}
          className="bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg px-2.5 py-1.5 text-slate-700 dark:text-slate-300 font-medium focus:outline-none focus:ring-1 focus:ring-blue-500"
        >
          <option value="all">Dòng máy (Tất cả)</option>
          <option value="MP4100">Megaplex MP4100</option>
          <option value="MP2100">Megaplex MP2100</option>
        </select>

        {/* Loại Card */}
        <select
          value={filter.loaiCard}
          onChange={(e) => setFilter(prev => ({ ...prev, loaiCard: e.target.value }))}
          className="bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg px-2.5 py-1.5 text-slate-700 dark:text-slate-300 font-medium focus:outline-none focus:ring-1 focus:ring-blue-500"
        >
          <option value="all">Loại Card (Tất cả)</option>
          {cardTypes.map(type => (
            <option key={type} value={type}>{type}</option>
          ))}
        </select>

        {/* Đơn vị sử dụng */}
        <select
          value={filter.donViSuDung}
          onChange={(e) => setFilter(prev => ({ ...prev, donViSuDung: e.target.value }))}
          className="bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg px-2.5 py-1.5 text-slate-700 dark:text-slate-300 font-medium focus:outline-none focus:ring-1 focus:ring-blue-500"
        >
          <option value="all">Đơn vị (Tất cả)</option>
          {units.map(unit => (
            <option key={unit} value={unit}>{unit}</option>
          ))}
        </select>

        {/* Kho / Mã Kho */}
        <select
          value={filter.kho}
          onChange={(e) => setFilter(prev => ({ ...prev, kho: e.target.value }))}
          className="bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg px-2.5 py-1.5 text-slate-700 dark:text-slate-300 font-medium focus:outline-none focus:ring-1 focus:ring-blue-500"
        >
          <option value="all">Kho lưu trữ (Tất cả)</option>
          {warehouses.map(w => (
            <option key={w} value={w}>{w}</option>
          ))}
        </select>

        {/* Trạng thái */}
        <select
          value={filter.trangThai}
          onChange={(e) => setFilter(prev => ({ ...prev, trangThai: e.target.value }))}
          className="bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg px-2.5 py-1.5 text-slate-700 dark:text-slate-300 font-medium focus:outline-none focus:ring-1 focus:ring-blue-500"
        >
          <option value="all">Trạng thái (Tất cả)</option>
          <option value="Đang sử dụng">Đang sử dụng</option>
          <option value="Dự phòng trong kho">Dự phòng trong kho</option>
          <option value="Đã điều chuyển">Đã điều chuyển</option>
          <option value="Chờ cập nhật PX">Chờ cập nhật PX</option>
        </select>

        {/* Phiếu xuất Filter */}
        <select
          value={filter.hasPXOnly}
          onChange={(e) => setFilter(prev => ({ ...prev, hasPXOnly: e.target.value }))}
          className="bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg px-2.5 py-1.5 text-slate-700 dark:text-slate-300 font-medium focus:outline-none focus:ring-1 focus:ring-blue-500"
        >
          <option value="all">Hồ sơ PX (Tất cả)</option>
          <option value="has_px">Đã có Số PX / File PDF</option>
          <option value="no_px">Chưa có PX / Đang cập nhật</option>
        </select>

        {/* Clear filter button */}
        {hasActiveFilters && (
          <button
            onClick={resetFilters}
            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-rose-50 dark:bg-rose-950/50 text-rose-600 dark:text-rose-400 hover:bg-rose-100 transition ml-auto font-medium"
          >
            <RotateCcw className="h-3 w-3" />
            <span>Đặt lại</span>
          </button>
        )}

        <div className="text-slate-500 dark:text-slate-400 ml-auto sm:ml-2">
          Hiển thị: <span className="font-semibold text-slate-900 dark:text-slate-100">{totalFiltered}</span>/{totalCards} card
        </div>
      </div>
    </div>
  );
};
