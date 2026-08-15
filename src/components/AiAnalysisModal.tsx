import React, { useState } from 'react';
import { MegaplexCard } from '../types';
import { 
  Sparkles, 
  X, 
  AlertTriangle, 
  CheckCircle2, 
  ShieldAlert, 
  Zap, 
  Building2, 
  Layers,
  ArrowRight,
  TrendingUp,
  Cpu,
  FileSpreadsheet
} from 'lucide-react';

interface AiAnalysisModalProps {
  isOpen: boolean;
  onClose: () => void;
  cards: MegaplexCard[];
}

export const AiAnalysisModal: React.FC<AiAnalysisModalProps> = ({
  isOpen,
  onClose,
  cards,
}) => {
  const [analyzing, setAnalyzing] = useState(false);
  const [activeTab, setActiveTab] = useState<'overview' | 'spares' | 'transfers' | 'audit'>('overview');

  if (!isOpen) return null;

  // Analysis calculations
  const total = cards.length;
  const inUse = cards.filter(c => c.trangThai === 'Đang sử dụng').length;
  const inStock = cards.filter(c => c.trangThai === 'Dự phòng trong kho').length;
  const transferred = cards.filter(c => c.trangThai === 'Đã điều chuyển').length;

  const acCards = cards.filter(c => c.loaiCard === 'Nguồn AC');
  const dcCards = cards.filter(c => c.loaiCard === 'Nguồn DC');
  const cl2Cards = cards.filter(c => c.loaiCard === 'Điều khiển CL.2');
  const fxsCards = cards.filter(c => c.loaiCard === 'FXS');
  const emCards = cards.filter(c => c.loaiCard === 'E&M');
  const ls6nCards = cards.filter(c => c.loaiCard === 'Số liệu LS6N');

  const pendingPX = cards.filter(c => 
    c.trangThai === 'Chờ cập nhật PX' || 
    (c.soPX && (c.soPX.toLowerCase().includes('chưa') || c.soPX.toLowerCase().includes('chờ')))
  );

  const radarCards = cards.filter(c => c.donViSuDung?.includes('Radar TSN'));
  const canThoCards = cards.filter(c => c.donViSuDung?.includes('Cần Thơ') || c.donViSuDung?.includes('CTH'));
  const camRanhCards = cards.filter(c => c.donViSuDung?.includes('Cam Ranh') || c.donViSuDung?.includes('CSN'));

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs animate-fadeIn">
      <div 
        className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 max-w-3xl w-full shadow-2xl overflow-hidden flex flex-col max-h-[90vh]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="p-5 border-b border-slate-200 dark:border-slate-800 bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 text-white flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-xl bg-indigo-600/80 text-white shadow-sm">
              <Sparkles className="h-5 w-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="font-bold text-base">Trợ Lý AI Đánh Giá & Phân Tích Vật Tư Megaplex</h3>
                <span className="text-[10px] px-2 py-0.5 rounded-full bg-indigo-500/30 text-indigo-300 font-semibold border border-indigo-400/30">
                  AI Telecom Assistant
                </span>
              </div>
              <p className="text-xs text-indigo-200/80">
                Phân tích tình trạng dự phòng, rủi ro tuyến truyền dẫn và kiểm kê hồ sơ điều chuyển
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 text-indigo-300 hover:text-white rounded-lg transition"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Tab Navigation */}
        <div className="flex border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/60 px-4 text-xs font-medium">
          <button
            onClick={() => setActiveTab('overview')}
            className={`py-3 px-3 border-b-2 transition ${
              activeTab === 'overview'
                ? 'border-blue-600 text-blue-600 dark:text-blue-400 font-bold'
                : 'border-transparent text-slate-500 hover:text-slate-700 dark:hover:text-slate-300'
            }`}
          >
            Tổng Quan Tình Trạng
          </button>

          <button
            onClick={() => setActiveTab('spares')}
            className={`py-3 px-3 border-b-2 transition ${
              activeTab === 'spares'
                ? 'border-blue-600 text-blue-600 dark:text-blue-400 font-bold'
                : 'border-transparent text-slate-500 hover:text-slate-700 dark:hover:text-slate-300'
            }`}
          >
            Đánh Giá Dự Phòng (VTDP)
          </button>

          <button
            onClick={() => setActiveTab('transfers')}
            className={`py-3 px-3 border-b-2 transition ${
              activeTab === 'transfers'
                ? 'border-blue-600 text-blue-600 dark:text-blue-400 font-bold'
                : 'border-transparent text-slate-500 hover:text-slate-700 dark:hover:text-slate-300'
            }`}
          >
            Điều Chuyển Các Đài/Trạm
          </button>

          <button
            onClick={() => setActiveTab('audit')}
            className={`py-3 px-3 border-b-2 transition ${
              activeTab === 'audit'
                ? 'border-blue-600 text-blue-600 dark:text-blue-400 font-bold'
                : 'border-transparent text-slate-500 hover:text-slate-700 dark:hover:text-slate-300'
            }`}
          >
            Kiểm Toán Hồ Sơ Phiếu Xuất ({pendingPX.length})
          </button>
        </div>

        {/* Tab Content */}
        <div className="p-6 space-y-4 overflow-y-auto text-xs leading-relaxed">
          {activeTab === 'overview' && (
            <div className="space-y-4">
              {/* Executive Summary Alert */}
              <div className="p-4 rounded-xl bg-blue-50 dark:bg-blue-950/40 border border-blue-200 dark:border-blue-900/50 space-y-2">
                <div className="flex items-center gap-2 font-bold text-blue-900 dark:text-blue-200 text-sm">
                  <CheckCircle2 className="h-4 w-4 text-blue-600" />
                  <span>Báo Cáo Tóm Tắt Tình Trạng Thiết Bị (Cập Nhật 08/2026)</span>
                </div>
                <p className="text-slate-700 dark:text-slate-300">
                  Hệ thống đang theo dõi tổng cộng <strong>{total} Card</strong> ghép kênh Megaplex (gồm dòng MP-2100 và MP-4100). Trong đó có <strong>{inUse} card</strong> đang vận hành trực tiếp trên các tuyến truyền dẫn quan trọng (ACC-DAN, ACC-BMT, ACC-BQ, ACC-CTH, v.v.), <strong>{transferred} card</strong> đã được điều chuyển bổ sung cho các trạm ngoại vi (Đội Radar TSN, Đài KSKL Cần Thơ, Đài KSKL Cam Ranh CSN, Đài KSKL TSN).
                </p>
              </div>

              {/* Key Insights Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="p-3.5 rounded-xl border border-slate-200 dark:border-slate-800 space-y-1 bg-white dark:bg-slate-800/50">
                  <div className="font-bold text-slate-900 dark:text-slate-100 flex items-center gap-1.5">
                    <Zap className="h-4 w-4 text-amber-500" />
                    <span>Nguồn Cung Cấp AC & DC</span>
                  </div>
                  <p className="text-slate-600 dark:text-slate-300">
                    Chiếm tỷ trọng lớn nhất với <strong>{acCards.length + dcCards.length} Card Nguồn</strong> ({acCards.length} AC 230V và {dcCards.length} DC 48V). Đã xử lý thay thế định kỳ cho các card nguồn hỏng trên tuyến AACC-DAN và ACC-BMT.
                  </p>
                </div>

                <div className="p-3.5 rounded-xl border border-slate-200 dark:border-slate-800 space-y-1 bg-white dark:bg-slate-800/50">
                  <div className="font-bold text-slate-900 dark:text-slate-100 flex items-center gap-1.5">
                    <Cpu className="h-4 w-4 text-purple-500" />
                    <span>Card Giao Diện & Kênh Thoại / Data</span>
                  </div>
                  <p className="text-slate-600 dark:text-slate-300">
                    Bao gồm <strong>{cl2Cards.length} Card điều khiển CL.2</strong> (Bà Quẹo), <strong>{fxsCards.length} Card FXS</strong> (kết nối hotline CTH-RGA), <strong>{emCards.length} Card 4W E&M</strong> (hướng ACC-BQ1) và <strong>{ls6nCards.length} Card số liệu LS6N</strong>.
                  </p>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'spares' && (
            <div className="space-y-4">
              <div className="p-3.5 rounded-xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-900/50 text-amber-900 dark:text-amber-200">
                <div className="flex items-center gap-2 font-bold mb-1">
                  <AlertTriangle className="h-4 w-4 text-amber-600" />
                  <span>Cảnh Báo Dự Phòng Vật Tư Tại Chỗ (VTDP)</span>
                </div>
                <p className="text-slate-700 dark:text-slate-300">
                  Kho MN07.7 và Tủ VTDP Đội TT đã xuất điều chuyển nhiều card nguồn AC/DC và card số liệu LS6N cho Đội Radar TSN và Đài KSKL Cần Thơ. Cần rà soát bổ sung lượng dự phòng tối thiểu tại chỗ cho trạm Bà Quẹo và ACC.
                </p>
              </div>

              <div className="space-y-2">
                <div className="p-3 rounded-lg border border-slate-200 dark:border-slate-800 flex items-center justify-between">
                  <div>
                    <div className="font-bold text-slate-800 dark:text-slate-200">Card Nguồn AC (MP-4100M-PS/230)</div>
                    <div className="text-slate-500">Mã kho: MN-DHB-TBK-0922, MN-DHB-TBK-1068</div>
                  </div>
                  <span className="px-2 py-1 rounded bg-blue-100 dark:bg-blue-950 text-blue-700 dark:text-blue-300 font-bold">
                    Tổng: {acCards.length}
                  </span>
                </div>

                <div className="p-3 rounded-lg border border-slate-200 dark:border-slate-800 flex items-center justify-between">
                  <div>
                    <div className="font-bold text-slate-800 dark:text-slate-200">Card Nguồn DC 48V (MP-4100M-PS/48)</div>
                    <div className="text-slate-500">Mã kho: MN-DHB-TBK-0735, MN-DHB-TBK-0921</div>
                  </div>
                  <span className="px-2 py-1 rounded bg-blue-100 dark:bg-blue-950 text-blue-700 dark:text-blue-300 font-bold">
                    Tổng: {dcCards.length}
                  </span>
                </div>

                <div className="p-3 rounded-lg border border-slate-200 dark:border-slate-800 flex items-center justify-between">
                  <div>
                    <div className="font-bold text-slate-800 dark:text-slate-200">Card Thoại FXO (MP-2100M-VC-4A/FXO)</div>
                    <div className="text-slate-500">S/N: 1847010012 - Tủ VTDP Đội TT</div>
                  </div>
                  <span className="px-2 py-1 rounded bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 font-bold">
                    Sẵn sàng kho
                  </span>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'transfers' && (
            <div className="space-y-3">
              <p className="text-slate-600 dark:text-slate-300">
                Thống kê các đơn vị nhận điều chuyển trang bị phục vụ an toàn điều hành bay:
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className="p-3.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/40">
                  <div className="font-bold text-slate-900 dark:text-slate-100 text-sm flex items-center gap-1.5 mb-1">
                    <Building2 className="h-4 w-4 text-indigo-500" />
                    <span>Đội Radar TSN</span>
                  </div>
                  <div className="text-xl font-bold text-indigo-600 dark:text-indigo-400">{radarCards.length} Card</div>
                  <div className="text-[11px] text-slate-500 mt-1">
                    Card nguồn DC, AC, Card FXS & Card số liệu LS6N (QĐ 344/QĐ-QLBMN)
                  </div>
                </div>

                <div className="p-3.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/40">
                  <div className="font-bold text-slate-900 dark:text-slate-100 text-sm flex items-center gap-1.5 mb-1">
                    <Building2 className="h-4 w-4 text-emerald-500" />
                    <span>Đài KSKL Cần Thơ</span>
                  </div>
                  <div className="text-xl font-bold text-emerald-600 dark:text-emerald-400">{canThoCards.length} Card</div>
                  <div className="text-[11px] text-slate-500 mt-1">
                    Card nguồn AC MP2100 & Card 03 kênh FXS theo P/C số 266 (PX25050041)
                  </div>
                </div>

                <div className="p-3.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/40">
                  <div className="font-bold text-slate-900 dark:text-slate-100 text-sm flex items-center gap-1.5 mb-1">
                    <Building2 className="h-4 w-4 text-amber-500" />
                    <span>Đài KSKL Cam Ranh</span>
                  </div>
                  <div className="text-xl font-bold text-amber-600 dark:text-amber-400">{camRanhCards.length} Card</div>
                  <div className="text-[11px] text-slate-500 mt-1">
                    Card Nguồn AC MP4100 (S/N: 2052004283, PX23100035)
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'audit' && (
            <div className="space-y-3">
              <div className="p-3 rounded-lg bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-900/50 text-rose-800 dark:text-rose-300">
                <span className="font-bold">Danh sách các card cần bổ sung số Phiếu Xuất (PX) hoặc văn bản pháp lý:</span>
              </div>

              <div className="divide-y divide-slate-200 dark:divide-slate-800 border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden">
                {pendingPX.map((card) => (
                  <div key={card.id} className="p-3 bg-white dark:bg-slate-900 flex items-center justify-between">
                    <div>
                      <div className="font-bold text-slate-800 dark:text-slate-200">
                        {card.tenVatTu} (S/N: {card.sn || '—'})
                      </div>
                      <div className="text-slate-500 text-[11px]">
                        {card.donViSuDung || 'Chưa rõ đơn vị'} • {card.noiDung}
                      </div>
                    </div>
                    <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-amber-100 dark:bg-amber-950 text-amber-800 dark:text-amber-300">
                      {card.soPX || 'Chưa có PX'}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Modal Footer */}
        <div className="p-4 border-t border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/50 flex items-center justify-end text-xs">
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-lg bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-900 font-medium transition"
          >
            Hoàn Tất Đọc Báo Cáo
          </button>
        </div>
      </div>
    </div>
  );
};
