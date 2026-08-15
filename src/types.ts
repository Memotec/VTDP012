export interface MegaplexCard {
  id: string;
  stt: string | number;
  soPX: string;
  ngay: string;
  tenVatTu: string;
  kho: string;
  maKho: string;
  pn: string;
  sn: string;
  noiDung: string;
  donViSuDung: string;
  phieuXuatFiles: string;
  ghiChu: string;
  phanLoai?: string;
  dongThietBi?: 'MP2100' | 'MP4100' | 'Khác';
  loaiCard?: 'Nguồn AC' | 'Nguồn DC' | 'FXS' | 'FXO' | 'E&M' | 'Điều khiển CL.2' | 'Số liệu LS6N' | 'Khác';
  trangThai?: 'Đang sử dụng' | 'Dự phòng trong kho' | 'Đã điều chuyển' | 'Chờ cập nhật PX';
  updatedAt?: string;
}

export type ViewMode = 'table' | 'cards' | 'stations' | 'analytics';

export interface FilterState {
  search: string;
  dongThietBi: string;
  loaiCard: string;
  kho: string;
  donViSuDung: string;
  trangThai: string;
  hasPXOnly: string; // 'all' | 'has_px' | 'no_px'
}
