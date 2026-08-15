import { 
  collection, 
  doc, 
  getDocs, 
  setDoc, 
  deleteDoc, 
  onSnapshot, 
  writeBatch,
  query,
  orderBy 
} from 'firebase/firestore';
import { db } from './config';
import { MegaplexCard } from '../types';
import { handleFirestoreError, OperationType } from './errorHandler';
import { RAW_SHEET_DATA } from '../data/initialData';

const COLLECTION_PATH = 'cards';

// Sanitize card to match blueprint constraints
export function sanitizeCard(card: MegaplexCard): Record<string, any> {
  const cleanId = String(card.id || `card-${Date.now()}`).replace(/[^a-zA-Z0-9_.-]/g, '_');
  return {
    id: cleanId,
    stt: String(card.stt ?? '').slice(0, 32),
    soPX: String(card.soPX ?? '').slice(0, 128),
    ngay: String(card.ngay ?? '').slice(0, 64),
    tenVatTu: String(card.tenVatTu ?? '').trim().slice(0, 256) || 'Card Chưa Đặt Tên',
    kho: String(card.kho ?? '').slice(0, 128),
    maKho: String(card.maKho ?? '').slice(0, 128),
    pn: String(card.pn ?? '').slice(0, 128),
    sn: String(card.sn ?? '').trim().slice(0, 128) || 'N/A',
    noiDung: String(card.noiDung ?? '').slice(0, 1000),
    donViSuDung: String(card.donViSuDung ?? '').slice(0, 256),
    phieuXuatFiles: String(card.phieuXuatFiles ?? '').slice(0, 256),
    ghiChu: String(card.ghiChu ?? '').slice(0, 500),
    dongThietBi: String(card.dongThietBi ?? 'MP4100').slice(0, 64),
    loaiCard: String(card.loaiCard ?? 'Nguồn AC').slice(0, 64),
    trangThai: String(card.trangThai ?? 'Đang sử dụng').slice(0, 64),
    updatedAt: card.updatedAt ? String(card.updatedAt).slice(0, 64) : new Date().toISOString(),
  };
}

// Fetch all cards from Firestore
export async function getCardsFromFirestore(): Promise<MegaplexCard[]> {
  try {
    const q = query(collection(db, COLLECTION_PATH));
    const snapshot = await getDocs(q);
    const results: MegaplexCard[] = [];
    snapshot.forEach(docSnap => {
      results.push(docSnap.data() as MegaplexCard);
    });
    return results;
  } catch (error) {
    handleFirestoreError(error, OperationType.GET, COLLECTION_PATH);
  }
}

// Subscribe to real-time updates with required error callback
export function subscribeCards(
  onData: (cards: MegaplexCard[]) => void,
  onError?: (err: any) => void
): () => void {
  const q = query(collection(db, COLLECTION_PATH));
  const unsubscribe = onSnapshot(
    q,
    (snapshot) => {
      const cards: MegaplexCard[] = [];
      snapshot.forEach((docSnap) => {
        cards.push(docSnap.data() as MegaplexCard);
      });
      onData(cards);
    },
    (error) => {
      if (onError) onError(error);
      handleFirestoreError(error, OperationType.LIST, COLLECTION_PATH);
    }
  );
  return unsubscribe;
}

// Save or Update Card
export async function saveCardToFirestore(card: MegaplexCard): Promise<void> {
  const sanitized = sanitizeCard(card);
  const docRef = doc(db, COLLECTION_PATH, sanitized.id);
  try {
    await setDoc(docRef, sanitized, { merge: true });
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, `${COLLECTION_PATH}/${sanitized.id}`);
  }
}

// Delete Card
export async function deleteCardFromFirestore(cardId: string): Promise<void> {
  const docRef = doc(db, COLLECTION_PATH, cardId);
  try {
    await deleteDoc(docRef);
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, `${COLLECTION_PATH}/${cardId}`);
  }
}

// Batch seed initial dataset to Firestore
export async function seedInitialCardsToFirestore(cardsToSeed: MegaplexCard[] = RAW_SHEET_DATA): Promise<number> {
  try {
    const batch = writeBatch(db);
    let count = 0;
    for (const card of cardsToSeed) {
      const sanitized = sanitizeCard(card);
      const docRef = doc(db, COLLECTION_PATH, sanitized.id);
      batch.set(docRef, sanitized, { merge: true });
      count++;
    }
    await batch.commit();
    return count;
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, COLLECTION_PATH);
  }
}
