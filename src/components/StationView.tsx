import React from 'react';
import { MegaplexCard } from '../types';
import { 
  Building2, 
  MapPin, 
  Layers, 
  Zap, 
  Cpu, 
  Eye, 
  ArrowRight,
  ShieldCheck,
  Radio
} from 'lucide-react';

interface StationViewProps {
  cards: MegaplexCard[];
  onSelectCard: (card: MegaplexCard) => void;
}

export const StationView: React.FC<StationViewProps> = ({
  cards,
  onSelectCard,
}) => {
  // Group cards by donViSuDung
  const stationGroups: Record<string, MegaplexCard[]> = {};

  cards.forEach(card => {
    const unit = card.donViSuDung?.trim() || 'Chưa phân bổ / Kho lưu trữ';
    if (!stationGroups[unit]) {
      stationGroups[unit] = [];
    }
    stationGroups[unit].push(card);
  });

  const sortedUnits = Object.keys(stationGroups).sort((a, b) => {
    return stationGroups[b].length - stationGroups[a].length;
  });

  const getStationIcon = (unitName: string) => {
    if (unitName.includes('Radar')) return <Radio className="h-5 w-5 text-indigo-500" />;
    if (unitName.includes('TWR') || unitName.includes('Đài KSKL')) return <Building2 className="h-5 w-5 text-amber-500" />;
    if (unitName.includes('Bà Quẹo') || unitName.includes('BQ')) return <MapPin className="h-5 w-5 text-emerald-500" />;
    return <Cpu className="h-5 w-5 text-blue-500" />;
  };

  return (
    <div className="space-y-6">
      <div className="bg-blue-50/50 dark:bg-blue-950/20 border border-blue-200 dark:border-blue-900/40 p-4 rounded-xl flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-lg bg-blue-600 text-white">
            <Building2 className="h-5 w-5" />
          </div>
          <div>
            <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">
              Phân Bố Thiết Bị & Card Ghép Kênh Theo Đài / Trạm
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Tổng cộng {sortedUnits.length} đơn vị & trạm quản lý với {cards.length} card trong hệ thống
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {sortedUnits.map((unitName) => {
          const unitCards = stationGroups[unitName];
          const acCount = unitCards.filter(c => c.loaiCard === 'Nguồn AC').length;
          const dcCount = unitCards.filter(c => c.loaiCard === 'Nguồn DC').length;
          const otherCount = unitCards.length - acCount - dcCount;

          return (
            <div
              key={unitName}
              className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden flex flex-col justify-between"
            >
              {/* Header */}
              <div className="p-4 border-b border-slate-100 dark:border-slate-800 bg-slate-50/80 dark:bg-slate-800/40 flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <div className="p-2 rounded-lg bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-xs">
                    {getStationIcon(unitName)}
                  </div>
                  <div>
                    <h4 className="font-bold text-sm text-slate-900 dark:text-slate-100">
                      {unitName}
                    </h4>
                    <div className="text-[11px] text-slate-500 dark:text-slate-400 flex items-center gap-2 mt-0.5">
                      <span>{unitCards.length} Card trang bị</span>
                      <span>•</span>
                      <span className="text-amber-600 font-medium">Nguồn: {acCount + dcCount}</span>
                      {otherCount > 0 && (
                        <>
                          <span>•</span>
                          <span className="text-purple-600 font-medium">Data/Voice: {otherCount}</span>
                        </>
                      )}
                    </div>
                  </div>
                </div>

                <span className="px-2.5 py-1 rounded-full text-xs font-bold bg-blue-100 dark:bg-blue-950 text-blue-700 dark:text-blue-300">
                  {unitCards.length} thiết bị
                </span>
              </div>

              {/* Card List in Station */}
              <div className="p-3 divide-y divide-slate-100 dark:divide-slate-800/80 max-h-80 overflow-y-auto">
                {unitCards.map((card) => (
                  <div
                    key={card.id}
                    onClick={() => onSelectCard(card)}
                    className="py-2 px-2 hover:bg-slate-50 dark:hover:bg-slate-800/50 rounded-lg transition cursor-pointer flex items-center justify-between text-xs group"
                  >
                    <div className="space-y-0.5 pr-2">
                      <div className="flex items-center gap-1.5 font-semibold text-slate-900 dark:text-slate-100">
                        <span className="text-[10px] px-1.5 py-0.2 rounded bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-300 font-bold">
                          {card.dongThietBi || 'MUX'}
                        </span>
                        <span>{card.tenVatTu}</span>
                      </div>
                      <div className="text-[11px] text-slate-500 dark:text-slate-400 flex items-center gap-2 font-mono">
                        <span className="text-blue-600 dark:text-blue-400 font-semibold">S/N: {card.sn || '—'}</span>
                        <span>|</span>
                        <span>P/N: {card.pn || '—'}</span>
                      </div>
                      <div className="text-[11px] text-slate-600 dark:text-slate-400 line-clamp-1">
                        {card.noiDung}
                      </div>
                    </div>

                    <div className="flex items-center gap-1 text-slate-400 group-hover:text-blue-600 transition flex-shrink-0">
                      <Eye className="h-4 w-4" />
                    </div>
                  </div>
                ))}
              </div>

              {/* Footer */}
              <div className="p-3 bg-slate-50 dark:bg-slate-800/30 border-t border-slate-100 dark:border-slate-800 text-[11px] text-slate-500 flex justify-between items-center">
                <span>Kho cấp: {[...new Set(unitCards.map(c => c.kho).filter(Boolean))].join(', ') || 'Chưa rõ'}</span>
                <span className="text-emerald-600 font-medium flex items-center gap-1">
                  <ShieldCheck className="h-3.5 w-3.5" />
                  Hoạt động ổn định
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
