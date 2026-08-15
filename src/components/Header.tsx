import React from 'react';
import { 
  RefreshCw, 
  ExternalLink, 
  Plus, 
  Sparkles, 
  FileSpreadsheet,
  Download,
  Server,
  Layers
} from 'lucide-react';
import { SHEET_URL } from '../data/initialData';

interface HeaderProps {
  totalCount: number;
  lastSyncTime: Date | null;
  isSyncing: boolean;
  onSync: () => void;
  onAddNew: () => void;
  onOpenAi: () => void;
  onOpenExport: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  totalCount,
  lastSyncTime,
  isSyncing,
  onSync,
  onAddNew,
  onOpenAi,
  onOpenExport,
}) => {
  return (
    <header className="bg-slate-900 text-slate-100 border-b border-slate-800 sticky top-0 z-30 shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between py-4 gap-4">
          {/* Logo & Title */}
          <div className="flex items-center space-x-3">
            <div className="h-11 w-11 rounded-xl bg-blue-600 flex items-center justify-center text-white shadow-inner flex-shrink-0">
              <Server className="h-6 w-6" />
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <h1 className="text-xl font-bold tracking-tight text-white flex items-center gap-2">
                  Quản Lý Card Ghép Kênh Megaplex
                  <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-blue-500/20 text-blue-300 border border-blue-400/30">
                    MP2100 / MP4100
                  </span>
                </h1>
              </div>
              <p className="text-xs text-slate-400 mt-0.5 flex items-center gap-1.5">
                <Layers className="h-3.5 w-3.5 text-slate-500" />
                <span>Theo dõi tình trạng sử dụng, điều chuyển & vật tư dự phòng viễn thông hàng không</span>
              </p>
            </div>
          </div>

          {/* Quick Action Toolbar */}
          <div className="flex flex-wrap items-center gap-2">
            {/* Sync with Google Sheet button */}
            <button
              onClick={onSync}
              disabled={isSyncing}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 transition active:scale-95 disabled:opacity-50"
              title="Cập nhật dữ liệu trực tiếp từ Google Sheets"
            >
              <RefreshCw className={`h-3.5 w-3.5 text-blue-400 ${isSyncing ? 'animate-spin' : ''}`} />
              <span>{isSyncing ? 'Đang đồng bộ...' : 'Đồng bộ Sheet'}</span>
              {lastSyncTime && (
                <span className="hidden sm:inline text-[10px] text-slate-400 ml-1">
                  ({lastSyncTime.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })})
                </span>
              )}
            </button>

            {/* Link to actual Google Sheet */}
            <a
              href={SHEET_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700 transition"
              title="Mở bảng tính Google Sheets gốc"
            >
              <FileSpreadsheet className="h-3.5 w-3.5 text-emerald-400" />
              <span className="hidden sm:inline">Bảng tính</span>
              <ExternalLink className="h-3 w-3 text-slate-400" />
            </a>

            {/* AI Assistant */}
            <button
              onClick={onOpenAi}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-indigo-950/80 hover:bg-indigo-900 text-indigo-200 border border-indigo-700/60 transition shadow-sm"
              title="Phân tích tình trạng dự phòng & rủi ro bằng AI"
            >
              <Sparkles className="h-3.5 w-3.5 text-indigo-400" />
              <span>Trợ lý AI</span>
            </button>

            {/* Export Report */}
            <button
              onClick={onOpenExport}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700 transition"
              title="Xuất dữ liệu & In báo cáo"
            >
              <Download className="h-3.5 w-3.5 text-amber-400" />
              <span className="hidden sm:inline">Xuất file</span>
            </button>

            {/* Add New Card */}
            <button
              onClick={onAddNew}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-medium bg-blue-600 hover:bg-blue-500 text-white shadow-sm transition active:scale-95"
            >
              <Plus className="h-4 w-4" />
              <span>Thêm Card</span>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};
