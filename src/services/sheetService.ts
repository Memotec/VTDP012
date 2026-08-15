import Papa from 'papaparse';
import { MegaplexCard } from '../types';
import { RAW_SHEET_DATA, SHEET_CSV_URL } from '../data/initialData';

export function categorizeCard(item: Partial<MegaplexCard>): {
  dongThietBi: 'MP2100' | 'MP4100' | 'Khác';
  loaiCard: 'Nguồn AC' | 'Nguồn DC' | 'FXS' | 'FXO' | 'E&M' | 'Điều khiển CL.2' | 'Số liệu LS6N' | 'Khác';
  trangThai: 'Đang sử dụng' | 'Dự phòng trong kho' | 'Đã điều chuyển' | 'Chờ cập nhật PX';
} {
  const name = (item.tenVatTu || '').toLowerCase();
  const pn = (item.pn || '').toUpperCase();
  const content = (item.noiDung || '').toLowerCase();
  const px = (item.soPX || '').toLowerCase();

  // Determine model
  let dongThietBi: 'MP2100' | 'MP4100' | 'Khác' = 'Khác';
  if (pn.includes('MP-4100') || pn.includes('MP4100') || name.includes('mp-4100') || name.includes('mp4100')) {
    dongThietBi = 'MP4100';
  } else if (pn.includes('MP-2100') || pn.includes('MP2100') || name.includes('mp-2100') || name.includes('mp2100')) {
    dongThietBi = 'MP2100';
  }

  // Determine card type
  let loaiCard: 'Nguồn AC' | 'Nguồn DC' | 'FXS' | 'FXO' | 'E&M' | 'Điều khiển CL.2' | 'Số liệu LS6N' | 'Khác' = 'Khác';
  if (name.includes('nguồn ac') || pn.includes('PS/230') || pn.includes('PS-230')) {
    loaiCard = 'Nguồn AC';
  } else if (name.includes('nguồn dc') || pn.includes('PS/48') || pn.includes('PS-48')) {
    loaiCard = 'Nguồn DC';
  } else if (name.includes('fxs') || pn.includes('FXS')) {
    loaiCard = 'FXS';
  } else if (name.includes('fxo') || pn.includes('FXO')) {
    loaiCard = 'FXO';
  } else if (name.includes('e&m') || pn.includes('E&M')) {
    loaiCard = 'E&M';
  } else if (name.includes('cl.2') || name.includes('điều khiển') || pn.includes('CL.2')) {
    loaiCard = 'Điều khiển CL.2';
  } else if (name.includes('số liệu') || pn.includes('LS6N') || pn.includes('LS6')) {
    loaiCard = 'Số liệu LS6N';
  }

  // Determine status
  let trangThai: 'Đang sử dụng' | 'Dự phòng trong kho' | 'Đã điều chuyển' | 'Chờ cập nhật PX' = 'Đang sử dụng';
  if (content.includes('điều chuyển') || px.includes('điều chuyển') || content.includes('xuất cho đội radar') || content.includes('xuất kho vật tư') || (item.donViSuDung && ['Đài KSKL CTH', 'Đài KSKL CSN', 'Đội Radar TSN', 'Đội KT TWR TSN'].includes(item.donViSuDung) && content.includes('xuất'))) {
    trangThai = 'Đã điều chuyển';
  } else if (content.includes('tủ vtdp') || (item.kho && item.kho.includes('Tủ VTDP')) || content.includes('dự phòng tại chỗ')) {
    trangThai = 'Dự phòng trong kho';
  } else if (px.includes('chưa xác định') || px.includes('chưa có phiếu xuất') || px.includes('chờ cập nhật')) {
    trangThai = 'Chờ cập nhật PX';
  } else if (content.includes('đang sử dụng') || content.includes('thay hỏng') || content.includes('đã đưa vào sử dụng')) {
    trangThai = 'Đang sử dụng';
  }

  return { dongThietBi, loaiCard, trangThai };
}

export function parseCSVToCards(csvText: string): MegaplexCard[] {
  const parsed = Papa.parse<string[]>(csvText, {
    skipEmptyLines: false,
  });

  const rows = parsed.data;
  if (!rows || rows.length < 2) return RAW_SHEET_DATA;

  // Find header row containing "Tên Vật Tư" or "P/N" or "S/N"
  let headerIndex = -1;
  for (let i = 0; i < Math.min(rows.length, 10); i++) {
    const row = rows[i].map(c => (c || '').toLowerCase());
    if (row.some(c => c.includes('tên vật tư') || c.includes('p/n') || c.includes('mã kho'))) {
      headerIndex = i;
      break;
    }
  }

  if (headerIndex === -1) {
    return RAW_SHEET_DATA;
  }

  const headers = rows[headerIndex].map(h => (h || '').trim());
  const colIndex = {
    stt: headers.findIndex(h => /^(số tt|stt|tt)$/i.test(h)),
    soPX: headers.findIndex(h => /(số px|phiếu xuất|so px)/i.test(h)),
    ngay: headers.findIndex(h => /^ngày$/i.test(h)),
    tenVatTu: headers.findIndex(h => /(tên vật tư|ten vat tu|loại vật tư)/i.test(h)),
    kho: headers.findIndex(h => /^(kho|kho\/mã kho)$/i.test(h)),
    maKho: headers.findIndex(h => /(mã kho|ma kho)/i.test(h)),
    pn: headers.findIndex(h => /^(p\/n|pn|part number)$/i.test(h)),
    sn: headers.findIndex(h => /^(s\/n|sn|serial)$/i.test(h)),
    noiDung: headers.findIndex(h => /(nội dung|noi dung|mô tả)/i.test(h)),
    donViSuDung: headers.findIndex(h => /(mục đích|đơn vị sử dụng|don vi)/i.test(h)),
    phieuXuatFiles: headers.findIndex(h => /(phiếu xuất|file|văn bản)/i.test(h)),
    ghiChu: headers.findIndex(h => /(ghi chú|ghi chu|mã tài sản)/i.test(h)),
    phanLoai: headers.findIndex(h => /(phân loại|phan loai)/i.test(h)),
  };

  const results: MegaplexCard[] = [];

  for (let i = headerIndex + 1; i < rows.length; i++) {
    const row = rows[i];
    if (!row || row.every(cell => !cell || !cell.trim())) continue;

    const tenVatTu = (colIndex.tenVatTu >= 0 ? row[colIndex.tenVatTu] : '')?.trim() || '';
    const pn = (colIndex.pn >= 0 ? row[colIndex.pn] : '')?.trim() || '';
    const sn = (colIndex.sn >= 0 ? row[colIndex.sn] : '')?.trim() || '';
    const noiDung = (colIndex.noiDung >= 0 ? row[colIndex.noiDung] : '')?.trim() || '';

    // If completely blank or just header line repeated
    if (!tenVatTu && !pn && !sn && !noiDung) continue;

    const card: Partial<MegaplexCard> = {
      id: `mp-${i + 1}`,
      stt: colIndex.stt >= 0 ? (row[colIndex.stt] || '').trim() : '',
      soPX: colIndex.soPX >= 0 ? (row[colIndex.soPX] || '').trim() : '',
      ngay: colIndex.ngay >= 0 ? (row[colIndex.ngay] || '').trim() : '',
      tenVatTu,
      kho: colIndex.kho >= 0 ? (row[colIndex.kho] || '').trim() : '',
      maKho: colIndex.maKho >= 0 ? (row[colIndex.maKho] || '').trim() : '',
      pn,
      sn,
      noiDung,
      donViSuDung: colIndex.donViSuDung >= 0 ? (row[colIndex.donViSuDung] || '').trim() : '',
      phieuXuatFiles: colIndex.phieuXuatFiles >= 0 ? (row[colIndex.phieuXuatFiles] || '').trim() : '',
      ghiChu: colIndex.ghiChu >= 0 ? (row[colIndex.ghiChu] || '').trim() : '',
      phanLoai: colIndex.phanLoai >= 0 ? (row[colIndex.phanLoai] || '').trim() : '',
    };

    const categories = categorizeCard(card);
    results.push({
      ...card,
      dongThietBi: categories.dongThietBi,
      loaiCard: categories.loaiCard,
      trangThai: categories.trangThai,
    } as MegaplexCard);
  }

  return results.length > 0 ? results : RAW_SHEET_DATA;
}

export async function fetchLiveSheetData(): Promise<MegaplexCard[]> {
  try {
    const res = await fetch(SHEET_CSV_URL, { cache: 'no-store' });
    if (!res.ok) {
      throw new Error(`HTTP error! status: ${res.status}`);
    }
    const text = await res.text();
    return parseCSVToCards(text);
  } catch (err) {
    console.warn('Could not fetch live Google Sheet, falling back to cached seed data', err);
    return RAW_SHEET_DATA;
  }
}
