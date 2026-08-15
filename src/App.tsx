import React, { useState, useEffect, useMemo } from 'react';
import { MegaplexCard, FilterState, ViewMode } from './types';
import { RAW_SHEET_DATA, SHEET_URL } from './data/initialData';
import { fetchLiveSheetData } from './services/sheetService';
import { 
  subscribeCards, 
  saveCardToFirestore, 
  deleteCardFromFirestore, 
  seedInitialCardsToFirestore 
} from './firebase/cardService';
import { Header } from './components/Header';
import { StatsOverview } from './components/StatsOverview';
import { FilterBar } from './components/FilterBar';
import { CardTable } from './components/CardTable';
import { CardGrid } from './components/CardGrid';
import { StationView } from './components/StationView';
import { AnalyticsView } from './components/AnalyticsView';
import { CardDetailModal } from './components/CardDetailModal';
import { CardFormModal } from './components/CardFormModal';
import { AiAnalysisModal } from './components/AiAnalysisModal';
import { ExportModal } from './components/ExportModal';
import { 
  CheckCircle2, 
  AlertCircle, 
  RefreshCw, 
  Sparkles, 
  Layers, 
  Database,
  ExternalLink,
  Plus
} from 'lucide-react';

const STORAGE_KEY = 'megaplex_cards_data_v1';
const SYNC_TIME_KEY = 'megaplex_last_sync_time';

export default function App() {
  const [cards, setCards] = useState<MegaplexCard[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch (e) {
      console.error('Error reading localStorage', e);
    }
    return RAW_SHEET_DATA;
  });

  const [lastSyncTime, setLastSyncTime] = useState<Date | null>(() => {
    const saved = localStorage.getItem(SYNC_TIME_KEY);
    return saved ? new Date(saved) : new Date();
  });

  const [isSyncing, setIsSyncing] = useState<boolean>(false);
  const [toastMessage, setToastMessage] = useState<{ type: 'success' | 'info' | 'error'; text: string } | null>(null);

  // View Mode & Filters
  const [viewMode, setViewMode] = useState<ViewMode>('table');
  const [filter, setFilter] = useState<FilterState>({
    search: '',
    dongThietBi: 'all',
    loaiCard: 'all',
    kho: 'all',
    donViSuDung: 'all',
    trangThai: 'all',
    hasPXOnly: 'all',
  });

  // Modal States
  const [selectedCard, setSelectedCard] = useState<MegaplexCard | null>(null);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [cardToEdit, setCardToEdit] = useState<MegaplexCard | null>(null);
  const [isAiOpen, setIsAiOpen] = useState(false);
  const [isExportOpen, setIsExportOpen] = useState(false);

  // Show Toast
  const showToast = (text: string, type: 'success' | 'info' | 'error' = 'success') => {
    setToastMessage({ text, type });
    setTimeout(() => {
      setToastMessage(null);
    }, 3500);
  };

  // Subscribe to real-time updates from Firestore
  useEffect(() => {
    let isInitialFetch = true;
    const unsubscribe = subscribeCards(
      (firestoreCards) => {
        if (firestoreCards && firestoreCards.length > 0) {
          setCards(firestoreCards);
        } else if (isInitialFetch) {
          // Cloud database is empty; seed the initial dataset from the spreadsheet
          seedInitialCardsToFirestore(RAW_SHEET_DATA)
            .then((count) => {
              showToast(`Đã đồng bộ khởi tạo ${count} card lên Firestore Cloud Database`, 'info');
            })
            .catch((err) => {
              console.warn('Auto seed warning:', err);
            });
        }
        isInitialFetch = false;
      },
      (error) => {
        console.warn('Firestore subscription notice:', error);
      }
    );

    return () => unsubscribe();
  }, []);

  // Save to localStorage when cards change as fallback
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(cards));
    } catch (e) {
      console.error('Failed to save to localStorage', e);
    }
  }, [cards]);

  // Sync from Google Sheet
  const handleSyncFromSheet = async () => {
    setIsSyncing(true);
    try {
      const fetchedCards = await fetchLiveSheetData();
      if (fetchedCards && fetchedCards.length > 0) {
        setCards(fetchedCards);
        const now = new Date();
        setLastSyncTime(now);
        localStorage.setItem(SYNC_TIME_KEY, now.toISOString());
        
        // Push newly synced records to Firestore
        try {
          await seedInitialCardsToFirestore(fetchedCards);
        } catch (dbErr) {
          console.warn('Could not sync to cloud database', dbErr);
        }

        showToast(`Đã đồng bộ thành công ${fetchedCards.length} card từ Google Sheets lên Cloud!`, 'success');
      } else {
        showToast('Không có dữ liệu mới hoặc không thể kết nối tới Sheet', 'info');
      }
    } catch (err) {
      console.error(err);
      showToast('Lỗi khi đồng bộ từ Google Sheets', 'error');
    } finally {
      setIsSyncing(false);
    }
  };

  // Add Card
  const handleAddNew = () => {
    setCardToEdit(null);
    setIsFormOpen(true);
  };

  // Edit Card
  const handleEditCard = (card: MegaplexCard) => {
    setCardToEdit(card);
    setIsFormOpen(true);
  };

  // Save Card (Create or Update)
  const handleSaveCard = async (savedCard: MegaplexCard) => {
    // 1. Optimistic local update
    setCards(prev => {
      const index = prev.findIndex(c => c.id === savedCard.id);
      if (index >= 0) {
        const updated = [...prev];
        updated[index] = savedCard;
        return updated;
      } else {
        return [savedCard, ...prev];
      }
    });

    if (selectedCard && selectedCard.id === savedCard.id) {
      setSelectedCard(savedCard);
    }

    // 2. Cloud Firestore persistence
    try {
      await saveCardToFirestore(savedCard);
      showToast(`Đã lưu "${savedCard.tenVatTu}" thành công lên Cloud Firestore!`, 'success');
    } catch (error) {
      console.error('Error saving to cloud:', error);
      showToast(`Đã lưu cục bộ ("${savedCard.tenVatTu}"). Đang chờ đồng bộ Cloud.`, 'info');
    }
  };

  // Delete Card
  const handleDeleteCard = async (cardId: string) => {
    const target = cards.find(c => c.id === cardId);
    if (!target) return;

    if (window.confirm(`Bạn có chắc chắn muốn xóa card "${target.tenVatTu}" (S/N: ${target.sn}) khỏi cơ sở dữ liệu?`)) {
      // 1. Local update
      setCards(prev => prev.filter(c => c.id !== cardId));
      if (selectedCard?.id === cardId) {
        setSelectedCard(null);
      }

      // 2. Cloud Firestore delete
      try {
        await deleteCardFromFirestore(cardId);
        showToast(`Đã xóa card ${target.tenVatTu} khỏi Cloud Firestore`, 'info');
      } catch (error) {
        console.error('Error deleting from cloud:', error);
        showToast(`Đã xóa khỏi bộ nhớ đệm`, 'info');
      }
    }
  };

  // Extract unique filter dropdown values
  const uniqueUnits = useMemo(() => {
    const set = new Set<string>();
    cards.forEach(c => {
      if (c.donViSuDung?.trim()) set.add(c.donViSuDung.trim());
    });
    return Array.from(set).sort();
  }, [cards]);

  const uniqueWarehouses = useMemo(() => {
    const set = new Set<string>();
    cards.forEach(c => {
      if (c.kho?.trim()) set.add(c.kho.trim());
    });
    return Array.from(set).sort();
  }, [cards]);

  const uniqueCardTypes = useMemo(() => {
    const set = new Set<string>();
    cards.forEach(c => {
      if (c.loaiCard?.trim()) set.add(c.loaiCard.trim());
    });
    return Array.from(set).sort();
  }, [cards]);

  // Filtered Cards
  const filteredCards = useMemo(() => {
    return cards.filter(card => {
      // 1. Search text
      if (filter.search.trim()) {
        const query = filter.search.toLowerCase().trim();
        const matchSearch =
          (card.tenVatTu || '').toLowerCase().includes(query) ||
          (card.pn || '').toLowerCase().includes(query) ||
          (card.sn || '').toLowerCase().includes(query) ||
          (card.maKho || '').toLowerCase().includes(query) ||
          (card.soPX || '').toLowerCase().includes(query) ||
          (card.noiDung || '').toLowerCase().includes(query) ||
          (card.donViSuDung || '').toLowerCase().includes(query) ||
          (card.kho || '').toLowerCase().includes(query) ||
          (card.ghiChu || '').toLowerCase().includes(query) ||
          (card.phieuXuatFiles || '').toLowerCase().includes(query);

        if (!matchSearch) return false;
      }

      // 2. Dòng thiết bị
      if (filter.dongThietBi !== 'all') {
        if (card.dongThietBi !== filter.dongThietBi) return false;
      }

      // 3. Loại Card
      if (filter.loaiCard !== 'all') {
        if (card.loaiCard !== filter.loaiCard) return false;
      }

      // 4. Kho
      if (filter.kho !== 'all') {
        if (card.kho !== filter.kho) return false;
      }

      // 5. Đơn vị sử dụng
      if (filter.donViSuDung !== 'all') {
        if (card.donViSuDung !== filter.donViSuDung) return false;
      }

      // 6. Trạng thái
      if (filter.trangThai !== 'all') {
        if (card.trangThai !== filter.trangThai) return false;
      }

      // 7. Phiếu xuất filter
      if (filter.hasPXOnly === 'has_px') {
        const has = card.phieuXuatFiles && !card.phieuXuatFiles.toLowerCase().includes('đang cập nhật') && card.phieuXuatFiles.trim() !== '';
        if (!has) return false;
      } else if (filter.hasPXOnly === 'no_px') {
        const isPending = 
          card.trangThai === 'Chờ cập nhật PX' ||
          (card.soPX && (card.soPX.toLowerCase().includes('chưa') || card.soPX.toLowerCase().includes('chờ'))) ||
          !card.phieuXuatFiles;
        if (!isPending) return false;
      }

      return true;
    });
  }, [cards, filter]);

  return (
    <div className="min-h-screen bg-slate-100 dark:bg-slate-950 text-slate-900 dark:text-slate-100 flex flex-col font-sans selection:bg-blue-500 selection:text-white">
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-5 right-5 z-50 animate-bounce">
          <div className={`px-4 py-2.5 rounded-xl shadow-lg border text-xs font-semibold flex items-center gap-2 ${
            toastMessage.type === 'success' ? 'bg-emerald-600 text-white border-emerald-500' :
            toastMessage.type === 'error' ? 'bg-rose-600 text-white border-rose-500' :
            'bg-slate-800 text-white border-slate-700'
          }`}>
            {toastMessage.type === 'success' ? <CheckCircle2 className="h-4 w-4" /> : <AlertCircle className="h-4 w-4" />}
            <span>{toastMessage.text}</span>
          </div>
        </div>
      )}

      {/* Main Top Header */}
      <Header
        totalCount={cards.length}
        lastSyncTime={lastSyncTime}
        isSyncing={isSyncing}
        onSync={handleSyncFromSheet}
        onAddNew={handleAddNew}
        onOpenAi={() => setIsAiOpen(true)}
        onOpenExport={() => setIsExportOpen(true)}
      />

      {/* Main Content Area */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {/* KPI & Stat overview */}
        <StatsOverview
          cards={cards}
          onFilterStatus={(status) => setFilter(prev => ({ ...prev, trangThai: status }))}
          onFilterModel={(model) => setFilter(prev => ({ ...prev, dongThietBi: model }))}
          onFilterCategory={(cat) => setFilter(prev => ({ ...prev, loaiCard: cat }))}
        />

        {/* Filter & View Toolbar */}
        <FilterBar
          filter={filter}
          setFilter={setFilter}
          viewMode={viewMode}
          setViewMode={setViewMode}
          units={uniqueUnits}
          warehouses={uniqueWarehouses}
          cardTypes={uniqueCardTypes}
          totalFiltered={filteredCards.length}
          totalCards={cards.length}
        />

        {/* Main View Content */}
        <div className="mt-2">
          {viewMode === 'table' && (
            <CardTable
              cards={filteredCards}
              onSelectCard={(c) => setSelectedCard(c)}
              onEditCard={(c) => handleEditCard(c)}
              onDeleteCard={(id) => handleDeleteCard(id)}
            />
          )}

          {viewMode === 'cards' && (
            <CardGrid
              cards={filteredCards}
              onSelectCard={(c) => setSelectedCard(c)}
              onEditCard={(c) => handleEditCard(c)}
              onDeleteCard={(id) => handleDeleteCard(id)}
            />
          )}

          {viewMode === 'stations' && (
            <StationView
              cards={filteredCards}
              onSelectCard={(c) => setSelectedCard(c)}
            />
          )}

          {viewMode === 'analytics' && (
            <AnalyticsView
              cards={cards}
            />
          )}
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 py-5 text-center text-xs text-slate-500 dark:text-slate-400">
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="font-semibold text-slate-700 dark:text-slate-300">
              Hệ Thống Thống Kê Card Ghép Kênh Megaplex (MP2100/MP4100)
            </span>
            <span>•</span>
            <span>Đồng bộ Firestore Cloud & Google Sheets</span>
          </div>

          <div className="flex items-center gap-4">
            <a
              href={SHEET_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-600 dark:text-blue-400 hover:underline inline-flex items-center gap-1 font-medium"
            >
              <span>Xem Sheet gốc</span>
              <ExternalLink className="h-3 w-3" />
            </a>
          </div>
        </div>
      </footer>

      {/* Modal Dialogs */}
      <CardDetailModal
        card={selectedCard}
        onClose={() => setSelectedCard(null)}
        onEdit={(card) => {
          setSelectedCard(null);
          handleEditCard(card);
        }}
      />

      <CardFormModal
        isOpen={isFormOpen}
        onClose={() => setIsFormOpen(false)}
        onSave={handleSaveCard}
        cardToEdit={cardToEdit}
        existingCardsCount={cards.length}
      />

      <AiAnalysisModal
        isOpen={isAiOpen}
        onClose={() => setIsAiOpen(false)}
        cards={cards}
      />

      <ExportModal
        isOpen={isExportOpen}
        onClose={() => setIsExportOpen(false)}
        cards={cards}
      />
    </div>
  );
}

