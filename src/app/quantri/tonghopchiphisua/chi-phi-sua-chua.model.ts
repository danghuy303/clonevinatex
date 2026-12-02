export type CostType = 'VatTu' | 'NhienLieu' | 'NhanCong' | 'ChiPhiKhac';
export const COST_TYPES: { value: CostType; label: string; code: string }[] = [
  { value: 'VatTu', label: 'Vật tư', code: 'VATTU' },
  { value: 'NhienLieu', label: 'Nhiên liệu', code: 'NHIENLIEU' },
  { value: 'NhanCong', label: 'Nhân công', code: 'NHANCONG' },
  { value: 'ChiPhiKhac', label: 'Chi phí khác', code: 'CHIPHIKHAC' }
];
export interface CostRow {
  key: string; level: number; depth: number; kind: string; label: string;
  details: any; children: CostRow[]; amount: number; tax: number; total: number;
  count: number; ordinal: string; searchText: string;
}
export function readCostTree(nodes: any[], depth = 0): CostRow[] {
  return (Array.isArray(nodes) ? nodes : []).map((node, index) => {
    const d = node.data || {};
    const children = readCostTree(node.children, depth + 1);
    const level = ({ DUAN: 0, NHAMAY: 0, TAISAN: 1, QUYTRINH: 2, NHOMCHIPHI: 3, CHITIET: 4 })[d.LoaiDong] ?? 0;
    const dateValue = d.Ngay || (d.NgayUnix != null ? d.NgayUnix * 1000 : null);
    const parsedDate = dateValue ? new Date(dateValue) : null;
    return {
      key: d.Id || `${depth}-${index}`, kind: d.LoaiDong, level, depth,
      label: d.LoaiDong === 'CHITIET' ? d.LaiXeChiTietHangHoa || '' : d.TenDonViXeMay || '',
      ordinal: d.STT || '', amount: Number(d.ThanhTien) || 0, tax: Number(d.ThueVAT) || 0,
      total: Number(d.TongCong) || 0, children,
      count: children.reduce((sum, child) => sum + child.count, 0) || (d.LoaiDong === 'CHITIET' ? 1 : 0),
      searchText: [d.TenDonViXeMay, d.LaiXeChiTietHangHoa, d.MaTaiSan, d.BienSo, d.GhiChu].filter(Boolean).join(' ').toLocaleLowerCase('vi'),
      details: {
        receiptId: d.IdQuyTrinh, receiptType: d.LoaiQuyTrinh, assetId: d.IdTaiSan,
        type: COST_TYPES.find(type => type.code === d.NhomChiPhi)?.value,
        date: parsedDate && !isNaN(parsedDate.getTime()) ? parsedDate : null,
        km: d.KmGioMayKhiSuaChua, user: d.LaiXeChiTietHangHoa,
        description: d.LaiXeChiTietHangHoa, uom: d.DonViTinh,
        quantity: d.SoLuong, price: d.DonGia, vat: d.VAT, note: d.GhiChu
      }
    };
  });
}

/** Keep ancestors of matching rows and recalculate only when a local filter is active. */
export function filterCostTree(roots: CostRow[], costType: string, keyword: string): CostRow[] {
  const query = keyword.trim().toLocaleLowerCase('vi');
  if (!costType && !query) return roots;
  function filter(row: CostRow, ancestorMatches = false): CostRow {
    const matches = ancestorMatches || (!!query && row.searchText.includes(query));
    if (row.kind === 'CHITIET') {
      return (!costType || row.details.type === costType) && (!query || matches) ? row : null;
    }
    const children = row.children.map(child => filter(child, matches)).filter(Boolean);
    if (!children.length) return null;
    return { ...row, children, count: children.reduce((sum, child) => sum + child.count, 0),
      amount: children.reduce((sum, child) => sum + child.amount, 0),
      tax: children.reduce((sum, child) => sum + child.tax, 0),
      total: children.reduce((sum, child) => sum + child.total, 0) };
  }
  return roots.map(row => filter(row)).filter(Boolean);
}
