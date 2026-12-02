import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { httpOptions, API, host1 } from './../host';
import { StoreService } from '../store.service';
import { catchError, map } from 'rxjs/operators';
import { of } from 'rxjs';

@Injectable({
  providedIn: 'root'
})

export class TaisanService {

  constructor(private http: HttpClient, public store: StoreService) { }

  KiemTraTabTrangThai(eAction: string) {
    let url = API.auth + `QuanTriQuyTrinh/KiemTraTab?eAction=${eAction}`;
    return this.http.get(url, httpOptions);
  }

  KiemTraButton(IdTable: string, IdTrangThai: string) {
    let url = API.auth + `QuanTriQuyTrinh/KiemTraButton?IdTrangThai=${IdTrangThai}&IdTable=${IdTable}`;
    return this.http.get(url, httpOptions);
  }

  NhapTaiSan() {
    let url = API.TaiSan;
    return {
      GetNextSoQuyTrinh: () => {
        return this.http.get(`${url}QuanLyTaiSan/GetNextQuyTrinhNhapTaiSan`, httpOptions);
      },
      GetList: (data) => {
        if (!data.IdDuAn)
          data.IdDuAn = this.store.getCurrent();
        return this.http.post(`${url}QuanLyTaiSan/GetListQuyTrinhNhapTaiSan`, data, httpOptions);
      },
      Get: (Id) => {
        return this.http.get(`${url}QuanLyTaiSan/GetQuyTrinhNhapTaiSanById?Id=${Id}`, httpOptions);
      },
      Set: (data) => {
        if (!data.IdDuAn)
          data.IdDuAn = this.store.getCurrent();
        return this.http.post(`${url}QuanLyTaiSan/SetQuyTrinhNhapTaiSan`, data, httpOptions);
      },
      KhongDuyet: (data) => {
        return this.http.post(`${url}QuanLyTaiSan/ChuyenTiepQuyTrinhNhapTaiSan`, data, httpOptions);
      },
      ChuyenTiep: (data) => {
        return this.http.post(`${url}QuanLyTaiSan/ChuyenTiepQuyTrinhNhapTaiSan`, data, httpOptions);
      },
      Delete: (Id) => {
        return this.http.get(`${url}QuanLyTaiSan/DeleteQuyTrinhNhapTaiSanById?Id=${Id}`, httpOptions);
      },
      GetListTaiSan: (data) => {
        return this.http.post(`${url}BaoDuongTaiSan/GetListTaiSanForLapKeHoachLichXich`, data, httpOptions);
      },
      GetListNhomTaiSan: (data) => {
        // return this.http.get(`${url}QuanLyTaiSan/GetListDanhMucTaiSanByIddmLoaiTaiSan?IddmLoaiTaiSan=${Id}`, httpOptions);
        return this.http.post(`${url}QuanLyTaiSan/GetListDanhMucTaiSanByIddmLoaiTaiSan`, data, httpOptions);
      },
      GetNextMaTaiSan: (Id) => {
        return this.http.get(`${url}QuanLyTaiSan/GetNextMaTaiSanByIddmLoaiTaiSan?IddmLoaiTaiSan=${Id}`, httpOptions);
      },
      AddThuVien: (data) => {
        return this.http.post(`${url}QuanLyTaiSan/AddThuVienTaiSan`, data, httpOptions);
      },
      ChonTuThuVien: (data) => {
        return this.http.post(`${url}QuanLyTaiSan/GetListThuVienTaiSan`, data, httpOptions);
      },
      AddThuVienById: (Id) => {
        return this.http.get(`${url}QuanLyTaiSan/GetThuVienTaiSanById?id=${Id}`, httpOptions);
      },
    };
  }

  QuyTrinhXuatKho() {
    let url = API.CungUng;
    return {
      GetNextSoQuyTrinh: () => {
        return this.http.get(`${url}QuanLyKho/GetNextSoQuyTrinhXuatKho`, httpOptions);
      },
      GetList: (data) => {
        if (!data.IdDuAn)
          data.IdDuAn = this.store.getCurrent();
        return this.http.post(`${url}QuanLyKho/GetListQuyTrinhXuatKho`, data, httpOptions);
      },
      Get: (Id) => {
        return this.http.get(`${url}QuanLyKho/GetQuyTrinhXuatKho?Id=${Id}`, httpOptions);
      },
      Set: (data) => {
        if (!data.IdDuAn)
          data.IdDuAn = this.store.getCurrent();
        return this.http.post(`${url}QuanLyKho/SetQuyTrinhXuatKho`, data, httpOptions);
      },
      KhongDuyet: (data) => {
        return this.http.post(`${url}QuanLyKho/ChuyenTiepQuyTrinhXuatKho`, data, httpOptions);
      },
      ChuyenTiep: (data) => {
        return this.http.post(`${url}QuanLyKho/ChuyenTiepQuyTrinhXuatKho`, data, httpOptions);
      },
      Delete: (data) => {
        return this.http.post(`${url}QuanLyKho/DeleteQuyTrinhXuatKho`, data, httpOptions);
      },
    };
  }

  PhieuXuatKho() {
    let url = API.CungUng;
    return {
      GetNextSoQuyTrinh: () => {
        return this.http.get(`${url}QuanLyKho/GetNextSoQuyTrinhPhieuXuatKho`, httpOptions);
      },
      GetList: (data) => {
        if (!data.IdDuAn)
          data.IdDuAn = this.store.getCurrent();
        return this.http.post(`${url}QuanLyKho/GetListPhieuXuatKho`, data, httpOptions);
      },
      Get: (Id) => {
        return this.http.get(`${url}QuanLyKho/GetPhieuXuatKho?Id=${Id}`, httpOptions);
      },
      Set: (data) => {
        if (!data.IdDuAn)
          data.IdDuAn = this.store.getCurrent();
        return this.http.post(`${url}QuanLyKho/SetPhieuXuatKho`, data, httpOptions);
      },
      KhongDuyet: (data) => {
        return this.http.post(`${url}QuanLyKho/ChuyenTiepPhieuXuatKho`, data, httpOptions);
      },
      ChuyenTiep: (data) => {
        return this.http.post(`${url}QuanLyKho/ChuyenTiepPhieuXuatKho`, data, httpOptions);
      },
      Delete: (data) => {
        return this.http.post(`${url}QuanLyKho/DeletePhieuXuatKho`, data, httpOptions);
      },
    };
  }

  LichXich() {
    let url = API.TaiSan;
    return {
      GetNextSoQuyTrinh: () => {
        return this.http.get(`${url}BaoDuongTaiSan/GetNextLapKeHoachLichXichNam`, httpOptions);
      },
      GetList: (data) => {
        if (!data.IdDuAn)
          data.IdDuAn = this.store.getCurrent();
        return this.http.post(`${url}BaoDuongTaiSan/GetListLapKeHoachLichXichNam`, data, httpOptions);
      },
      Get: (Id) => {
        return this.http.get(`${url}BaoDuongTaiSan/GetLapKeHoachLichXichById?Id=${Id}`, httpOptions);
      },
      Set: (data) => {
        if (!data.IdDuAn)
          data.IdDuAn = this.store.getCurrent();
        return this.http.post(`${url}BaoDuongTaiSan/SetLapKeHoachLichXichNam`, data, httpOptions);
      },
      KhongDuyet: (data) => {
        return this.http.post(`${url}BaoDuongTaiSan/KhongDuyetLapKeHoachLichXich`, data, httpOptions);
      },
      ChuyenTiep: (data) => {
        return this.http.post(`${url}BaoDuongTaiSan/ChuyenTiepLapKeHoachLichXich`, data, httpOptions);
      },
      Delete: (Id) => {
        return this.http.get(`${url}BaoDuongTaiSan/DeleteLapKeHoachLichXichById?Id=${Id}`, httpOptions);
      },
      GetListTaiSan: (data) => {
        return this.http.post(`${url}BaoDuongTaiSan/GetListTaiSanForLapKeHoachLichXichNam`, data, httpOptions);
      },
      GetListTaiSanTheoNam: (data) => {
        return this.http.post(`${url}BaoDuongTaiSan/GetListTaiSanForLapKeHoachLichXichNam`, data, httpOptions);
      },
      GetListTaiSanTheoThang: (data) => {
        return this.http.post(`${url}BaoDuongTaiSan/GetListTaiSanForLapKeHoachLichXichThang`, data, httpOptions);
      },
      GetListVatTuByIdTaiSanForLapKeHoachLichXichNam: (data) => {
        return this.http.post(`${url}BaoDuongTaiSan/GetListVatTuByIdTaiSanForLapKeHoachLichXichNam`, data, httpOptions);
      },
      GetListLoaiBaoDuongForLapKeHoachLichXich: (data) => {
        return this.http.post(`${url}BaoDuongTaiSan/GetListLoaiBaoDuongForLapKeHoachLichXich`, data, httpOptions);
      },
    };
  }

  LichXichThang() {
    let url = API.TaiSan;
    return {
      GetNextSoQuyTrinh: () => {
        return this.http.get(`${url}BaoDuongTaiSan/GetNextLapKeHoachLichXichThang`, httpOptions);
      },
      GetList: (data) => {
        if (!data.IdDuAn)
          data.IdDuAn = this.store.getCurrent();
        return this.http.post(`${url}BaoDuongTaiSan/GetListLapKeHoachLichXichThang`, data, httpOptions);
      },
      Get: (Id) => {
        return this.http.get(`${url}BaoDuongTaiSan/GetLapKeHoachLichXichById?Id=${Id}`, httpOptions);
      },
      Set: (data) => {
        if (!data.IdDuAn)
          data.IdDuAn = this.store.getCurrent();
        return this.http.post(`${url}BaoDuongTaiSan/SetLapKeHoachLichXichThang`, data, httpOptions);
      },
      KhongDuyet: (data) => {
        return this.http.post(`${url}BaoDuongTaiSan/KhongDuyetLapKeHoachLichXich`, data, httpOptions);
      },
      ChuyenTiep: (data) => {
        return this.http.post(`${url}BaoDuongTaiSan/ChuyenTiepLapKeHoachLichXich`, data, httpOptions);
      },
      Delete: (Id) => {
        return this.http.get(`${url}BaoDuongTaiSan/DeleteLapKeHoachLichXichById?Id=${Id}`, httpOptions);
      },

    };
  }
  ListLichXichNam() {
    let url = API.TaiSan;
    return {
      GetListBaoDuong: (data) => {
        if (!data.IdDuAn)
          data.IdDuAn = this.store.getCurrent();
        return this.http.post(`${url}BaoDuongTaiSan/GetLichXichNamLoaiBaoDuong`, data, httpOptions);
      },
      GetListMay: (data) => {
        if (!data.IdDuAn)
          data.IdDuAn = this.store.getCurrent();
        return this.http.post(`${url}BaoDuongTaiSan/GetLichXichNamLoaiTaiSan`, data, httpOptions);
      },
      Get: (Id) => {
        return this.http.get(`${url}DanhMuc/GetdmLoaiBaoDuongById?Id=${Id}`, httpOptions);
      },
    };
  }
  ListLichXichThang() {
    let url = API.TaiSan;
    return {
      GetList: (data) => {
        if (!data.IdDuAn)
          data.IdDuAn = this.store.getCurrent();
        return this.http.post(`${url}BaoDuongTaiSan/GetLichXichThangLoaiBaoDuong`, data, httpOptions);
      },
      GetLichXichThangLoaiTaiSan: (data) => {
        if (!data.IdDuAn)
          data.IdDuAn = this.store.getCurrent();
        return this.http.post(`${url}BaoDuongTaiSan/GetLichXichThangLoaiTaiSan`, data, httpOptions);
      },
    };
  }
  ChiTietTaiSanLichBaoDuong() {
    let url = API.TaiSan;
    return {
      GetNam: (Id, Ngay) => {
        return this.http.get(`${url}QuanLyTaiSan/GetChiTietTaiSanById_LichBaoDuongNam?Id=${Id}&Ngay=${Ngay}`, httpOptions);
      },
      GetThang: (Id, Ngay) => {
        return this.http.get(`${url}QuanLyTaiSan/GetChiTietTaiSanById_LichBaoDuongThang?Id=${Id}&Ngay=${Ngay}`, httpOptions);
      },
      // GetThang: (Id) => {
      //   return this.http.get(`${url}QuanLyTaiSan/GetChiTietTaiSanById_LichBaoDuongThang?Id=${Id}`, httpOptions);
      // },
      Get: (Id) => {
        return this.http.get(`${url}QuanLyTaiSan/GetChiTietTaiSanById_LichBaoDuong?Id=${Id}`, httpOptions);
      },
    };
  }

  QuyTrinhBaoDuong() {
    let url = API.TaiSan;
    return {
      GetNextSoQuyTrinh: () => {
        return this.http.get(`${url}BaoDuongTaiSan/GetNextQuyTrinhBaoDuong`, httpOptions);
      },
      GetList: (data) => {
        if (!data.IdDuAn)
          data.IdDuAn = this.store.getCurrent();
        return this.http.post(`${url}BaoDuongTaiSan/GetListQuyTrinhBaoDuong`, data, httpOptions);
      },
      Get: (Id) => {
        return this.http.get(`${url}BaoDuongTaiSan/GetQuyTrinhBaoDuongById?Id=${Id}`, httpOptions);
      },
      Set: (data) => {
        if (!data.IdDuAn)
          data.IdDuAn = this.store.getCurrent();
        return this.http.post(`${url}BaoDuongTaiSan/SetQuyTrinhBaoDuong`, data, httpOptions);
      },
      KhongDuyet: (data) => {
        return this.http.post(`${url}BaoDuongTaiSan/KhongDuyetQuyTrinhBaoDuong`, data, httpOptions);
      },
      ChuyenTiep: (data) => {
        return this.http.post(`${url}BaoDuongTaiSan/ChuyenTiepQuyTrinhBaoDuong`, data, httpOptions);
      },
      Delete: (Id) => {
        return this.http.get(`${url}BaoDuongTaiSan/DeleteQuyTrinhBaoDuongById?Id=${Id}`, httpOptions);
      },
      GetListTaiSanBaoDuong: (data) => {
        if (!data.IdDuAn)
          data.IdDuAn = this.store.getCurrent();
        return this.http.post(`${url}BaoDuongTaiSan/GetListTaiSanBaoDuong`, data, httpOptions);
      },
      GetListVatTuByIdTaiSanForXuLySuCo: (data) => {
        return this.http.post(`${url}BaoDuongTaiSan/GetListVatTuByIdTaiSanForXuLySuCo`, data, httpOptions);
      },
      GetListVatTuByIdTaiSan: (Id) => {
        return this.http.get(`${url}BaoDuongTaiSan/GetListVatTuByIdTaiSan?IdTaiSan=${Id}`, httpOptions)
      }
    };
  }

  ThoiHanCungCap() {
    let url = API.TaiSan;
    return {
      GetNextSoQuyTrinh: () => {
        return this.http.get(`${url}QuanLyVatTuDuTru/GetNextQuyTrinhThoiHanCungCap`, httpOptions);
      },
      GetList: (data) => {
        return this.http.post(`${url}QuanLyVatTuDuTru/GetListQuyTrinhThoiHanCungCap`, data, httpOptions);
      },
      Get: (Id) => {
        return this.http.get(`${url}QuanLyVatTuDuTru/GetQuyTrinhThoiHanCungCapById?Id=${Id}`, httpOptions);
      },
      Set: (data) => {
        if (!data.IdDuAn)
          data.IdDuAn = this.store.getCurrent();
        return this.http.post(`${url}QuanLyVatTuDuTru/SetQuyTrinhThoiHanCungCap`, data, httpOptions);
      },
      KhongDuyet: (data) => {
        return this.http.post(`${url}QuanLyVatTuDuTru/KhongDuyetQuyTrinhThoiHanCungCap`, data, httpOptions);
      },
      ChuyenTiep: (data) => {
        return this.http.post(`${url}QuanLyVatTuDuTru/ChuyenTiepQuyTrinhThoiHanCungCap`, data, httpOptions);
      },
      Delete: (Id) => {
        return this.http.get(`${url}QuanLyVatTuDuTru/DeleteQuyTrinhThoiHanCungCapById?Id=${Id}`, httpOptions);
      },
      LuaChon: (data) => {
        // return this.http.post(`${url}QuanLyVatTuDuTru/SelectTaiSanQuytrinhThoiHanCungCap`, data, httpOptions);
        return this.http.post(`${url}QuanLyVatTuDuTru/GetListVatTuCanThayThe`, data, httpOptions);
      },
      GetListNhaCungUng: (Id) => {
        return this.http.get(`${url}QuanLyVatTuDuTru/GetListNhaCungUngByIdTaiSan?IdTaiSan=${Id}`, httpOptions);
      },
      GetListDmNhaCungUng: (Id) => {
        return this.http.get(`${url}QuanLyVatTuDuTru/GetListNhaCungUngByIddmTaiSan?IdTaiSan=${Id}`, httpOptions);
      },
      ThemMoi: (data) => {
        return this.http.post(`${url}QuanLyVatTuDuTru/GetListVatTuCanThayThe`, data, httpOptions);
      },
    };
  }

  QuyTrinhXuLySuCo() {
    let url = API.TaiSan;
    return {
      GetNextSoQuyTrinh: () => {
        return this.http.get(`${url}BaoDuongTaiSan/GetNextQuyTrinhXuLySuCo`, httpOptions);
      },
      GetList: (data) => {
        if (!data.IdDuAn)
          data.IdDuAn = this.store.getCurrent();
        return this.http.post(`${url}BaoDuongTaiSan/GetListQuyTrinhXulySuCo`, data, httpOptions);
      },
      Get: (Id) => {
        return this.http.get(`${url}BaoDuongTaiSan/GetQuyTrinhXuLySuCoById?Id=${Id}`, httpOptions);
      },
      Set: (data) => {
        if (!data.IdDuAn)
          data.IdDuAn = this.store.getCurrent();
        return this.http.post(`${url}BaoDuongTaiSan/SetQuyTrinhXuLySuCo`, data, httpOptions);
      },
      KhongDuyet: (data) => {
        return this.http.post(`${url}BaoDuongTaiSan/KhongDuyetQuyTrinhXuLySuCo`, data, httpOptions);
      },
      ChuyenTiep: (data) => {
        return this.http.post(`${url}BaoDuongTaiSan/ChuyenTiepQuyTrinhXuLySuCo`, data, httpOptions);
      },
      Delete: (Id) => {
        return this.http.get(`${url}BaoDuongTaiSan/DeleteQuyTrinhXuLySuCoById?Id=${Id}`, httpOptions);
      },
      GetListTaiSanQuyTrinhXulySuCo: (data) => {
        return this.http.post(`${url}BaoDuongTaiSan/GetListTaiSanQuyTrinhXulySuCo`, data, httpOptions);
      },
      GetListVatTuByIdTaiSanForXuLySuCo: (data) => {
        return this.http.post(`${url}BaoDuongTaiSan/GetListVatTuByIdTaiSanForXuLySuCo`, data, httpOptions);
      },

    };
  }

  BanGiaoTaiSan() {
    let url = API.TaiSan;
    let urlBC = API.TongHopBaoCao;
    return {
      GetNextSoQuyTrinh: () => {
        // return this.http.get(`${url}BanGiaoTaiSan/GetNextQuyTrinhBanGiao`, httpOptions);
        return this.http.get(`${url}NhatKySuDung/GetNextQuyTrinhBanGiaoTaiSan`, httpOptions);
      },
      GetList: (data) => {
        if (!data.IdDuAn)
          data.IdDuAn = this.store.getCurrent();
        // return this.http.post(`${url}BanGiaoTaiSan/GetAllBanGiaoTaiSan`, data, httpOptions);
        return this.http.post(`${url}NhatKySuDung/GetListQuyTrinhBanGiaoTaiSan`, data, httpOptions);
      },
      Get: (Id) => {
        // return this.http.get(`${url}NhatKySuDung/GetBanGiaoTaiSanById?Id=${Id}`, httpOptions);
        return this.http.get(`${url}NhatKySuDung/GetQuyTrinhBanGiaoTaiSanById?Id=${Id}`, httpOptions);
      },
      Set: (data) => {
        if (!data.IdDuAn)
          data.IdDuAn = this.store.getCurrent();
        return this.http.post(`${url}NhatKySuDung/SetQuyTrinhBanGiaoTaiSan`, data, httpOptions);
      },
      KhongDuyet: (data) => {
        return this.http.post(`${url}NhatKySuDung/KhongDuyetQuyTrinhBanGiaoTaiSan`, data, httpOptions);
      },
      ChuyenTiep: (data) => {
        return this.http.post(`${url}NhatKySuDung/ChuyenTiepQuyTrinhBanGiaoTaiSan`, data, httpOptions);
      },
      Delete: (Id) => {
        return this.http.get(`${url}NhatKySuDung/DeleteQuyTrinhBanGiaoTaiSanById?Id=${Id}`, httpOptions);
      }
    };
  }

  GetListCBNVNganhXemayByIdDuAn(IdDuAn?: any) {
    let url = API.TongHopBaoCao;
    return this.http.get(`${url}CongTacKyThuat/GetListCBNVNganhXemayByIdDuAn?IdDuAn=${IdDuAn || ''}`, httpOptions);
  }

  KhauHaoTaiSan() {
    let url = API.TaiSan;
    return {
      GetNextSoQuyTrinh: () => {
        return this.http.get(`${url}NhatKySuDung/GetNextQuyTrinhKhauHaoTaiSan`, httpOptions);
      },
      GetList: (data) => {
        if (!data.IdDuAn)
          data.IdDuAn = this.store.getCurrent();
        return this.http.post(`${url}NhatKySuDung/GetListQuyTrinhKhauHaoTaiSan`, data, httpOptions);
      },
      Get: (Id) => {
        return this.http.get(`${url}NhatKySuDung/GetQuyTrinhKhauHaoTaiSanById?Id=${Id}`, httpOptions);
      },
      GetListKhauHaoByIdTaiSan: (Id) => {
        return this.http.get(`${url}NhatKySuDung/GetListKhauHaoByIdTaiSan?Id=${Id}`, httpOptions);
      },
      Set: (data) => {
        if (!data.IdDuAn)
          data.IdDuAn = this.store.getCurrent();
        return this.http.post(`${url}NhatKySuDung/SetQuyTrinhKhauHaoTaiSan`, data, httpOptions);
      },
      KhongDuyet: (data) => {
        return this.http.post(`${url}NhatKySuDung/KhongDuyetQuyTrinhKhauHaoTaiSan`, data, httpOptions);
      },
      ChuyenTiep: (data) => {
        return this.http.post(`${url}NhatKySuDung/ChuyenTiepQuyTrinhKhauHaoTaiSan`, data, httpOptions);
      },
      Delete: (Id) => {
        return this.http.get(`${url}NhatKySuDung/DeleteQuyTrinhKhauHaoTaiSanById?Id=${Id}`, httpOptions);
      },
      GetKhauHao: (data) => {
        return this.http.post(`${url}NhatKySuDung/GetKhauHaoTaiSanByIdTaiSan`, data, httpOptions);
      }
    };
  }

  DieuChuyenTaiSan() {
    let url = API.TaiSan;
    return {
      GetNextSoQuyTrinh: () => {
        return this.http.get(`${url}NhatKySuDung/GetNextQuyTrinhDieuChuyenTaiSan`, httpOptions);
      },
      GetList: (data) => {
        if (!data.IdDuAn)
          data.IdDuAn = this.store.getCurrent();
        return this.http.post(`${url}NhatKySuDung/GetListQuyTrinhDieuChuyenTaiSan`, data, httpOptions);
      },
      Get: (Id) => {
        return this.http.get(`${url}NhatKySuDung/GetQuyTrinhDieuChuyenTaiSanById?Id=${Id}`, httpOptions);
      },
      Set: (data) => {
        if (!data.IdDuAn)
          data.IdDuAn = this.store.getCurrent();
        return this.http.post(`${url}NhatKySuDung/SetQuyTrinhDieuChuyenTaiSan`, data, httpOptions);
      },
      KhongDuyet: (data) => {
        return this.http.post(`${url}NhatKySuDung/KhongDuyetQuyTrinhDieuChuyenTaiSan`, data, httpOptions);
      },
      ChuyenTiep: (data) => {
        return this.http.post(`${url}NhatKySuDung/ChuyenTiepQuyTrinhDieuChuyenTaiSan`, data, httpOptions);
      },
      Delete: (Id) => {
        return this.http.get(`${url}NhatKySuDung/DeleteQuyTrinhDieuChuyenTaiSanById?Id=${Id}`, httpOptions);
      },
      GetListTaiSan: (data) => {
        return this.http.post(`${url}NhatKySuDung/GetListTaiSanDieuChuyen`, data, httpOptions);
      },
    };
  }

  PhieuThuHoiTaiSan() {
    let url = API.TaiSan;
    return {
      GetNextSoQuyTrinh: () => {
        return this.http.get(`${url}NhatKySuDung/GetNextQuyTrinhThuHoiTaiSan`, httpOptions);
      },
      GetList: (data) => {
        if (!data.IdDuAn)
          data.IdDuAn = this.store.getCurrent();
        return this.http.post(`${url}NhatKySuDung/GetListQuyTrinhThuHoiTaiSan`, data, httpOptions);
      },
      Get: (Id) => {
        return this.http.get(`${url}NhatKySuDung/GetQuyTrinhThuHoiTaiSanById?Id=${Id}`, httpOptions);
      },
      Set: (data) => {
        if (!data.IdDuAn)
          data.IdDuAn = this.store.getCurrent();
        return this.http.post(`${url}NhatKySuDung/SetQuyTrinhThuHoiTaiSan`, data, httpOptions);
      },
      KhongDuyet: (data) => {
        return this.http.post(`${url}NhatKySuDung/KhongDuyetQuyTrinhThuHoiTaiSan`, data, httpOptions);
      },
      ChuyenTiep: (data) => {
        return this.http.post(`${url}NhatKySuDung/ChuyenTiepQuyTrinhThuHoiTaiSan`, data, httpOptions);
      },
      Delete: (Id) => {
        return this.http.get(`${url}NhatKySuDung/DeleteQuyTrinhThuHoiTaiSanById?Id=${Id}`, httpOptions);
      },
    };
  }

  ThanhLyTaiSan() {
    let url = API.TaiSan;
    return {
      GetNextSoQuyTrinh: () => {
        return this.http.get(`${url}NhatKySuDung/GetNextQuyTrinhThanhLyTaiSan`, httpOptions);
      },
      GetList: (data) => {
        if (!data.IdDuAn)
          data.IdDuAn = this.store.getCurrent();
        return this.http.post(`${url}NhatKySuDung/GetListQuyTrinhThanhLyTaiSan`, data, httpOptions);
      },
      Get: (Id) => {
        return this.http.get(`${url}NhatKySuDung/GetQuyTrinhThanhLyTaiSanById?Id=${Id}`, httpOptions);
      },
      Set: (data) => {
        if (!data.IdDuAn)
          data.IdDuAn = this.store.getCurrent();
        return this.http.post(`${url}NhatKySuDung/SetQuyTrinhThanhLyTaiSan`, data, httpOptions);
      },
      KhongDuyet: (data) => {
        return this.http.post(`${url}NhatKySuDung/KhongDuyetQuyTrinhThanhLyTaiSan`, data, httpOptions);
      },
      ChuyenTiep: (data) => {
        return this.http.post(`${url}NhatKySuDung/ChuyenTiepQuyTrinhThanhLyTaiSan`, data, httpOptions);
      },
      Delete: (Id) => {
        return this.http.get(`${url}NhatKySuDung/DeleteQuyTrinhThanhLyTaiSanById?Id=${Id}`, httpOptions);
      },
    };
  }

  KiemDinhTaiSan() {
    let url = API.TaiSan;
    return {
      GetNextSoQuyTrinh: () => {
        return this.http.get(`${url}BaoDuongTaiSan/GetNextQuyTrinhKiemDinh`, httpOptions);
      },
      GetList: (data) => {
        if (!data.IdDuAn)
          data.IdDuAn = this.store.getCurrent();
        return this.http.post(`${url}BaoDuongTaiSan/GetListQuyTrinhKiemDinh`, data, httpOptions);
      },
      Get: (Id) => {
        return this.http.get(`${url}BaoDuongTaiSan/GetQuyTrinhKiemDinhById?Id=${Id}`, httpOptions);
      },
      Set: (data) => {
        if (!data.IdDuAn)
          data.IdDuAn = this.store.getCurrent();
        return this.http.post(`${url}BaoDuongTaiSan/SetQuyTrinhKiemDinh`, data, httpOptions);
      },
      KhongDuyet: (data) => {
        return this.http.post(`${url}BaoDuongTaiSan/KhongDuyetQuyTrinhKiemDinh`, data, httpOptions);
      },
      ChuyenTiep: (data) => {
        return this.http.post(`${url}BaoDuongTaiSan/ChuyenTiepQuyTrinhKiemDinh`, data, httpOptions);
      },
      Delete: (Id) => {
        return this.http.get(`${url}BaoDuongTaiSan/DeleteQuyTrinhKiemDinhById?Id=${Id}`, httpOptions);
      },
      GetListTaiSanQuyTrinhKiemDinh: (data) => {
        if (!data.IdDuAn)
          data.IdDuAn = this.store.getCurrent();
        return this.http.post(`${url}BaoDuongTaiSan/GetListTaiSanQuyTrinhKiemDinh`, data, httpOptions);
      }
    };
  }

  QuyTrinhBaoHiem() {
    let url = API.TaiSan;
    return {
      GetNextSoQuyTrinh: () => {
        return this.http.get(`${url}BaoDuongTaiSan/GetNextQuyTrinhBaoHiem`, httpOptions);
      },
      GetList: (data) => {
        if (!data.IdDuAn)
          data.IdDuAn = this.store.getCurrent();
        return this.http.post(`${url}BaoDuongTaiSan/GetListQuyTrinhBaoHiem`, data, httpOptions);
      },
      Get: (Id) => {
        return this.http.get(`${url}BaoDuongTaiSan/GetQuyTrinhBaoHiemById?Id=${Id}`, httpOptions);
      },
      Set: (data) => {
        if (!data.IdDuAn)
          data.IdDuAn = this.store.getCurrent();
        return this.http.post(`${url}BaoDuongTaiSan/SetQuyTrinhBaoHiem`, data, httpOptions);
      },
      KhongDuyet: (data) => {
        return this.http.post(`${url}BaoDuongTaiSan/KhongDuyetQuyTrinhBaoHiem`, data, httpOptions);
      },
      ChuyenTiep: (data) => {
        return this.http.post(`${url}BaoDuongTaiSan/ChuyenTiepQuyTrinhBaoHiem`, data, httpOptions);
      },
      Delete: (Id) => {
        return this.http.get(`${url}BaoDuongTaiSan/DeleteQuyTrinhBaoHiemById?Id=${Id}`, httpOptions);
      },
      GetListTaiSanQuyTrinhBaoHiem: (data) => {
        if (!data.IdDuAn)
          data.IdDuAn = this.store.getCurrent();
        return this.http.post(`${url}BaoDuongTaiSan/GetListTaiSanQuyTrinhBaoHiem`, data, httpOptions);
      }
    };
  }

  BienDongTaiSan() {
    let url = API.TaiSan;
    return {
      GetList: (data) => {
        if (!data.IdDuAn)
          data.IdDuAn = this.store.getCurrent();
        return this.http.post(`${url}NhatKySuDung/GetListBienDong`, data, httpOptions);
      },
      Set: (data) => {
        if (!data.IdDuAn)
          data.IdDuAn = this.store.getCurrent();
        return this.http.post(`${url}NhatKySuDung/SetBienDongTaiSan`, data, httpOptions);
      },
    };
  }

  HieuXuatTaiSan() {
    let url = API.TaiSan;
    return {
      GetList: (data) => {
        return this.http.post(`${url}TaiSan/GetListHieuSuatTaiSanTheoThoiGian`, data, httpOptions);
      },
      GetListTaiSan: (IddmPhanXuong) => {
        return this.http.get(`${url}TaiSan/GetListTaiSanNhapHieuSuat?IdDuAn=${this.store.getCurrent()}&IddmPhanXuong=${IddmPhanXuong}`, httpOptions);
      },
      Get: (Id) => {
        return this.http.get(`${url}TaiSan/GetListHieuSuatTaiSanTheoThoiGianById?Id=${Id}`, httpOptions);
      },
      Set: (data) => {
        if (!data.IdDuAn)
          data.IdDuAn = this.store.getCurrent();
        return this.http.post(`${url}TaiSan/SetHieuSuatTaiSan`, data, httpOptions);
      },
      Delete: (Id) => {
        return this.http.get(`${url}TaiSan/DeleteHieuSuatTaiSanTheoThoiGianById?Id=${Id}`, httpOptions);
      },
    };
  }

  SuCoSuaChua() {
    let url = API.TaiSan;
    return {
      GetNextSoQuyTrinh: () => {
        return this.http.get(`${url}GetNextQuyTrinhSuCoSuaChuaTaiSan`, httpOptions);
      },
      GetList: (data) => {
        if (!data.IdDuAn)
          data.IdDuAn = this.store.getCurrent();
        return this.http.post(`${url}GetAllSuCoSuaChua`, data, httpOptions);
      },
      Get: (Id) => {
        return this.http.get(`${url}GetSuCoSuaChuaTaiSanById?Id=${Id}`, httpOptions);
      },
      Set: (data) => {
        if (!data.IdDuAn)
          data.IdDuAn = this.store.getCurrent();
        return this.http.post(`${url}SetQuyTrinhSuCoSuaChuaTaiSan`, data, httpOptions);
      },
      KhongDuyet: (data) => {
        return this.http.post(`${url}KhongDuyetQuyTrinhSuCoSuaChuaTaiSan`, data, httpOptions);
      },
      ChuyenTiep: (data) => {
        return this.http.post(`${url}ChuyenTiepQuyTrinhSuCoSuaChuaTaiSan`, data, httpOptions);
      },
      Delete: (Id) => {
        return this.http.get(`${url}DeleteSuCoSuaChuaTaiSanById?Id=${Id}`, httpOptions);
      },
    };
  }

  GetListTaiSanThuHoi() {
    let url = API.TaiSan;
    return {
      GetListTaiSan: (IddmPhanXuong) => {
        return this.http.get(`${url}TaiSan/GetListTaiSanThuHoi?IddmPhanXuong=${IddmPhanXuong}`, httpOptions);
      },
    };
  }

  GetListVatTuTheoLoaiTaiSan(IddmLoaiTaiSan: string) {
    return this.http.get(`${API.TaiSan}QuanLyTaiSan/GetListVatTuTheoLoaiTaiSan?IddmLoaiTaiSan=${IddmLoaiTaiSan}`, httpOptions);
  }
  GetListVatTuThuVienTaiSanTheoLoaiTaiSan(data: any) {
    return this.http.post(`${API.TaiSan}QuanLyTaiSan/GetListVatTuThuVienTaiSanTheoLoaiTaiSan`, data, httpOptions);
  }
  GetDanhSachCongViecByIddmLoaiBaoDuong(IddmLoaiBaoDuong: string, IdTaiSan: string) {
    return this.http.get(`${API.TaiSan}DanhMuc/GetDanhSachCongViecByIddmLoaiBaoDuong?IddmLoaiBaoDuong=${IddmLoaiBaoDuong}&IdTaiSan=${IdTaiSan}`, httpOptions);
  }

  GetQuyTrinhBaoDuongByIdTaiSan_BaoDuong(IdTaiSan_BaoDuong: string) {
    return this.http.get(`${API.TaiSan}BaoDuongTaiSan/GetQuyTrinhBaoDuongByIdTaiSan_BaoDuong?IdTaiSan_BaoDuong=${IdTaiSan_BaoDuong}`, httpOptions);
  }

  GetListVatTuByIdTaiSan_BaoDuong(IdTaiSan_LoaiBaoDuong: string) {
    return this.http.get(`${API.TaiSan}BaoDuongTaiSan/GetListVatTuByIdTaiSan_BaoDuong?IdTaiSan_LoaiBaoDuong=${IdTaiSan_LoaiBaoDuong}`, httpOptions);
  }
  SetYeuCauXuatKho(data: any) {
    return this.http.post(`${API.TaiSan}BaoDuongTaiSan/SetYeuCauXuatKho`, data, httpOptions);
  }

  GetListTaiSanDangSuDung(data: any) {
    return this.http.post(`${API.TaiSan}BaoDuongTaiSan/GetListTaiSanDangSuDung`, data, httpOptions);
  }

  GetListTaiSanForBaoHiem(idBoPhan?: string) {
    return this.http.get(`${API.TaiSan}NhatKySuDung/GetListTaiSanForBaoHiem?IdBoPhanSuDung=${idBoPhan || ""}`, httpOptions);
  }

  GetTieuHaoTaiSanForTheoDoiHoatDong(data: any) {
    return this.http.post(`${API.TaiSan}NhatKySuDung/GetTieuHaoTaiSanForTheoDoiHoatDong`, data, httpOptions);
  }

  GetSanLuongMay(id: string) {
    return this.http.get(`${API.TaiSan}QuanLyTaiSan/GetSanLuongMay?Id=${id}`, httpOptions);
  }

  SetYeuCauXuatKhoXulySuCo(data: any) {
    return this.http.post(`${API.TaiSan}BaoDuongTaiSan/SetYeuCauXuatKhoXulySuCo`, data, httpOptions);
  }

  GetListVatTuByIdTaiSan(IdTaiSan: string) {
    return this.http.get(`${API.TaiSan}BaoDuongTaiSan/GetListVatTuByIdTaiSan?IdTaiSan=${IdTaiSan}`, httpOptions);
  }

  ListDanhSachTaiSan() {
    let url = API.TaiSan;
    return {
      GetList: (data) => {
        if (!data.IdDuAn)
          data.IdDuAn = this.store.getCurrent();
        return this.http.post(`${url}QuanLyTaiSan/GetListTaiSan`, data, httpOptions);
      },

      Get: (Id) => {
        return this.http.get(`${url}QuanLyTaiSan/GetChiTietTaiSanById?Id=${Id}`, httpOptions);
      },
      // Get: (Id) => {
      //   return this.http.get(`${url}TaiSan/GetChiTietTaiSanById?IdTaiSan=${Id}`, httpOptions);
      // },
      // Get: (Id) => {
      //   return this.http.get(`${url}QuanLyTaiSan/GetQuyTrinhNhapTaiSanById?Id=${Id}`, httpOptions);
      // },
    }
  }

  ThuVienTaiSan() {
    let url = API.TaiSan;
    return {
      GetList: (data) => {
        if (!data.IdDuAn)
          data.IdDuAn = this.store.getCurrent();
        return this.http.post(`${url}QuanLyTaiSan/GetListThuVienTaiSan`, data, httpOptions);
      },
      Get: (Id) => {
        return this.http.get(`${url}QuanLyTaiSan/GetThuVienTaiSanById?Id=${Id}`, httpOptions);
      },
      Set: (data) => {
        if (!data.IdDuAn)
          data.IdDuAn = this.store.getCurrent();
        if (!data.IdDuAn)
          data.IdDuAn = this.store.getCurrent();
        return this.http.post(`${url}QuanLyTaiSan/UpdateThuVienTaiSan`, data, httpOptions);
      },
      Delete: (Id) => {
        return this.http.get(`${url}QuanLyTaiSan/DeleteThuVienTaiSanById?Id=${Id}`, httpOptions);
      },
    }
  }


  ListDanhSachBienDong() {
    let url = API.TaiSan;
    return {
      Get: (data) => {
        return this.http.post(`${url}NhatKySuDung/GetListBienDong`, data, httpOptions);
      },
    }
  }

  ListDanhSachSuCo() {
    let url = API.TaiSan;
    return {
      Get: (data) => {
        return this.http.post(`${url}TaiSan/GetListSuCoByIdTaiSan`, data, httpOptions);
      },
    }
  }
  ListDanhSachVatTu() {
    let url = API.TaiSan;
    return {
      GetListVatTuChuaBanGiao: (data) => {
        return this.http.post(`${url}NhatKySuDung/GetListVatTuChuaBanGiao`, data, httpOptions);
      },
      GetList: (data) => {
        return this.http.post(`${url}QuanLyVatTuDuTru/GetListVatTuCanThayThe`, data, httpOptions);
      },
      GetListVatTuTonTrongKho: (data) => {
        return this.http.post(`${url}NhatKySuDung/GetListVatTuTonTrongKho`, data, httpOptions);
      },
      KiemTraNCC: (data) => {
        return this.http.post(`${url}QuanLyVatTuDuTru/SelectTaiSanQuytrinhThoiHanCungCap`, data, httpOptions);
      },
      exportExcel: (data) => {
        return this.http.post(`${url}QuanLyVatTuDuTru/ExportdsVatTuThayThe`, data, httpOptions);
      },
      download: (url) => {
        window.open(API.imgURL + url);
      },
    };
  }

  PhieuNhapKho() {
    let url = API.CungUng;
    return {
      GetNextSoQuyTrinh: () => {
        return this.http.get(`${url}QuanLyKho/GetNextSoQuyTrinhPhieuNhapKho `, httpOptions);
      },
      GetList: (data) => {
        if (!data.IdDuAn)
          data.IdDuAn = this.store.getCurrent();
        return this.http.post(`${url}QuanLyKho/GetListPhieuNhapKho`, data, httpOptions);
      },
      Get: (Id) => {
        return this.http.get(`${url}QuanLyKho/GetPhieuNhapKho?Id=${Id}`, httpOptions);
      },
      Set: (data) => {
        if (!data.IdDuAn)
          data.IdDuAn = this.store.getCurrent();
        return this.http.post(`${url}QuanLyKho/SetPhieuNhapKho `, data, httpOptions);
      },
      KhongDuyet: (data) => {
        return this.http.post(`${url}QuanLyKho/KhongDuyetPhieuNhapKho`, data, httpOptions);
      },
      ChuyenTiep: (data) => {
        return this.http.post(`${url}QuanLyKho/ChuyenTiepPhieuNhapKho`, data, httpOptions);
      },
      Delete: (data) => {
        return this.http.post(`${url}QuanLyKho/DeletePhieuNhapKho`, data, httpOptions);
      }
    };
  }
  QuyTrinhNhapTu() {
    let url = API.TaiSan;
    return {
      GetNextSoQuyTrinh: () => {
        return this.http.get(`${url}QuanLyVatTuDuTru/GetNextNhapVatTuDuTru`, httpOptions);
      },
      GetList: (data) => {
        if (!data.IdDuAn)
          data.IdDuAn = this.store.getCurrent();
        return this.http.post(`${url}QuanLyVatTuDuTru/GetListNhapVatTuDuTru`, data, httpOptions);
      },
      Get: (Id) => {
        return this.http.get(`${url}QuanLyVatTuDuTru/GetNhapVatTuDuTruById?Id=${Id}`, httpOptions);
      },
      Set: (data) => {
        if (!data.IdDuAn)
          data.IdDuAn = this.store.getCurrent();
        return this.http.post(`${url}QuanLyVatTuDuTru/SetNhapVatTuDuTru`, data, httpOptions);
      },
      KhongDuyet: (data) => {
        return this.http.post(`${url}QuanLyVatTuDuTru/KhongDuyetNhapVatTuDuTru`, data, httpOptions);
      },
      ChuyenTiep: (data) => {
        return this.http.post(`${url}QuanLyVatTuDuTru/ChuyenTiepNhapVatTuDuTru`, data, httpOptions);
      },
      Delete: (Id) => {
        return this.http.get(`${url}QuanLyVatTuDuTru/DeleteNhapVatTuDuTruById?Id=${Id}`, httpOptions);
      },
      GetListVatTu: (data) => {
        // return this.http.post(`${url}NhatKySuDung/GetListVatTuChuaBanGiao`, data, httpOptions);
        return this.http.post(`${url}QuanLyVatTuDuTru/GetListVatTuQuyTrinhNhapVatTu`, data, httpOptions);
      },
    };
  }
  QuyTrinhDeNghiThayVatTu() {
    let url = API.TaiSan;
    return {
      GetNextSoQuyTrinh: () => {
        return this.http.get(`${url}QuanLyVatTuDuTru/GetNextDeNghiThayDoiVatTu`, httpOptions);
      },
      GetList: (data) => {
        if (!data.IdDuAn)
          data.IdDuAn = this.store.getCurrent();
        return this.http.post(`${url}QuanLyVatTuDuTru/GetListDeNghiThayDoiVatTu`, data, httpOptions);
      },
      Get: (Id) => {
        return this.http.get(`${url}QuanLyVatTuDuTru/GetDeNghiThayDoiVatTuById?Id=${Id}`, httpOptions);
      },
      Set: (data) => {
        if (!data.IdDuAn)
          data.IdDuAn = this.store.getCurrent();
        return this.http.post(`${url}QuanLyVatTuDuTru/SetDeNghiThayDoiVatTu`, data, httpOptions);
      },
      KhongDuyet: (data) => {
        return this.http.post(`${url}QuanLyVatTuDuTru/KhongDuyetDeNghiThayDoiVatTu`, data, httpOptions);
      },
      ChuyenTiep: (data) => {
        return this.http.post(`${url}QuanLyVatTuDuTru/ChuyenTiepDeNghiThayDoiVatTu`, data, httpOptions);
      },
      Delete: (Id) => {
        return this.http.get(`${url}QuanLyVatTuDuTru/DeleteDeNghiThayDoiVatTuById?Id=${Id}`, httpOptions);
      },
      GetListVatTu: (data) => {
        return this.http.post(`${url}QuanLyVatTuDuTru/GetListVatTuQuyTrinhNhapVatTu`, data, httpOptions);
      },
    };
  }
  GetListTaiSanThanhLy() {
    let url = API.TaiSan;
    return {
      GetList: (data) => {
        if (!data.IdDuAn)
          data.IdDuAn = this.store.getCurrent();
        return this.http.post(`${url}NhatKySuDung/GetListTaiSanThanhLy`, data, httpOptions);
      },
    };
  }

  NhomNhaCungUng() {
    let url = API.CungUng;
    return {
      GetListdmNhomNhaCungung: (data) => {
        if (!data.IdDuAn)
          data.IdDuAn = this.store.getCurrent();
        return this.http.post(`${url}DanhMuc/GetlistdmNhomNhaCungung`, data, httpOptions);
      },
      SetdmNhomNhaCungUng: (data) => {
        return this.http.post(`${url}DanhMuc/SetdmNhomNhaCungUng`, data, httpOptions);
      },
      GetdmNhomNhaCungUng: (Id) => {
        return this.http.get(`${url}DanhMuc/GetdmNhomNhaCungUng?Id=${Id}`, httpOptions)
      },
      DeleteListNhomCungUng: (data) => {
        return this.http.post(`${url}DanhMuc/DeleteListdmNhomNhaCungUng`, data, httpOptions)
      },
      ExportNhomNhaCungUng: (data) => {
        if (!data.IdDuAn)
          data.IdDuAn = this.store.getCurrent();
        return this.http.post(`${url}DanhMuc/ExportdmNhomNhaCungUng`, data, httpOptions)
      },
      ImportFile: (data) => {
        return this.http.get(`${url}DanhMuc/ImportdmNhomNhaCungUng?FileName=${data.Name}`, httpOptions)
      }
    }
  }

  NhaCungUng() {
    let url = API.CungUng;
    return {
      GetList: (data) => {
        if (!data.IdDuAn)
          data.IdDuAn = this.store.getCurrent();
        return this.http.post(`${url}DanhMuc/GetlistdmNhaCungUng`, data, httpOptions);
      },
      Set: (data) => {
        if (!data.IdDuAn)
          data.IdDuAn = this.store.getCurrent();
        return this.http.post(`${url}DanhMuc/SetdmNhaCungUng`, data, httpOptions);
      },
      Get: (Id) => {
        return this.http.get(`${url}DanhMuc/GetdmNhaCungUng?Id=${Id}`, httpOptions)
      },
      DeleteList: (data) => {
        return this.http.post(`${url}DanhMuc/DeleteListdmNhaCungUng`, data, httpOptions)
      },
      Export: (data) => {
        if (!data.IdDuAn)
          data.IdDuAn = this.store.getCurrent();
        return this.http.post(`${url}DanhMuc/ExportdmNhaCungUng`, data, httpOptions)
      },
      Import: (data) => {
        return this.http.get(`${url}DanhMuc/ImportdmNhaCungUng?FileName=${data.Name}`, httpOptions)
      },
      GetListItem: (data) => {
        if (!data.IdDuAn)
          data.IdDuAn = this.store.getCurrent();
        return this.http.post(`${url}DanhMuc/GetlistdmItem`, data, httpOptions);
      },
      SetItem: (data) => {
        return this.http.post(`${url}DanhMuc/SetdmItem`, data, httpOptions);
      },
      GetItem: (Id) => {
        return this.http.get(`${url}DanhMuc/GetdmItem?Id=${Id}`, httpOptions)
      },
      DeleteListItem: (data) => {
        return this.http.post(`${url}DanhMuc/DeleteListdmItem`, data, httpOptions)
      },
      ExportItem: (data) => {
        if (!data.IdDuAn)
          data.IdDuAn = this.store.getCurrent();
        return this.http.get(`${url}DanhMuc/ExportdmNhaCungUng_Item?Id=${data.IdNhaCungUng}`, httpOptions)
      },
      ImportItem: (data) => {
        return this.http.get(`${url}DanhMuc/ImportdmNhaCungUng_Item?FileName=${data.FileName}`, httpOptions)
      },
      GetListTinhTrang: () => {
        return this.http.get(`${url}DanhMuc/GetlistdmTinhTrangNhaCungUng`, httpOptions)
      },
      download: (url) => {
        window.open(API.imgURL + url);
      },
    }
  }

  DanhGiaNhaCungUng() {
    let url = API.CungUng;
    return {
      GetNextSoQuyTrinh: () => {
        return this.http.get(`${url}QuanLyNhaCungUng/GetNextSoQuyTrinhDanhGia`, httpOptions);
      },
      GetList: (data) => {
        if (!data.IdDuAn)
          data.IdDuAn = this.store.getCurrent();
        return this.http.post(`${url}QuanLyNhaCungUng/GetListQuyTrinhDanhGia`, data, httpOptions);
      },
      Get: (Id) => {
        // return this.http.get(`${url}NhatKySuDung/GetBanGiaoTaiSanById?Id=${Id}`, httpOptions);
        return this.http.get(`${url}QuanLyNhaCungUng/GetQuyTrinhDanhGia?Id=${Id}`, httpOptions);
      },
      Set: (data) => {
        if (!data.IdDuAn)
          data.IdDuAn = this.store.getCurrent();
        return this.http.post(`${url}QuanLyNhaCungUng/SetQuyTrinhDanhGia`, data, httpOptions);
      },
      KhongDuyet: (data) => {
        return this.http.post(`${url}QuanLyNhaCungUng/KhongDuyetQuyTrinhDanhGia`, data, httpOptions);
      },
      ChuyenTiep: (data) => {
        return this.http.post(`${url}QuanLyNhaCungUng/ChuyenTiepQuyTrinhDanhGia`, data, httpOptions);
      },
      Delete: (data) => {
        return this.http.post(`${url}QuanLyNhaCungUng/DeleteQuyTrinhDanhGia`, data, httpOptions);
      },
    };
  }

  TieuChiDanhGia() {
    let url = API.CungUng;
    return {
      GetList: (data) => {
        if (!data.IdDuAn)
          data.IdDuAn = this.store.getCurrent();
        return this.http.post(`${url}DanhMuc/GetlistdmTieuChiDanhGia`, data, httpOptions);
      },
      GetlistdmTieuChiDanhGiaDangHoatDong: (data) => {
        if (!data.IdDuAn)
          data.IdDuAn = this.store.getCurrent();
        return this.http.post(`${url}DanhMuc/GetlistdmTieuChiDanhGiaDangHoatDong`, data, httpOptions);
      },
      Set: (data) => {
        if (!data.IdDuAn)
          data.IdDuAn = this.store.getCurrent();
        return this.http.post(`${url}DanhMuc/SetdmTieuChiDanhGia`, data, httpOptions);
      },
      Get: (Id) => {
        return this.http.get(`${url}DanhMuc/GetdmTieuChiDanhGia?Id=${Id}`, httpOptions)
      },
      Delete: (data) => {
        return this.http.post(`${url}DanhMuc/DeleteListdmTieuChiDanhGia`, data, httpOptions)
      },
      Export: (data) => {
        if (!data.IdDuAn)
          data.IdDuAn = this.store.getCurrent();
        return this.http.post(`${url}DanhMuc/ExportdmTieuChiDanhGia`, data, httpOptions)
      },
      Import: (data) => {
        return this.http.get(`${url}DanhMuc/ImportdmTieuChiDanhGia?FileName=${data.Name}`, httpOptions)
      },
      download: (url) => {
        window.open(API.imgURL + url);
      },
    }
  }



  // SuCoSuaChua() {
  //   let url = API.TaiSan;
  //   return {
  //     GetNextSoQuyTrinh: () => {
  //       return this.http.get(`${url}SuCoSuaChua/GetNextQuyTrinhSuCoSuaChuaTaiSan`, httpOptions);
  //     },
  //     GetList: (data) => {
  //       return this.http.post(`${url}SuCoSuaChua/GetAllSuCoSuaChua`, data, httpOptions);
  //     },
  //     Get: (Id) => {
  //       return this.http.get(`${url}SuCoSuaChua/GetSuCoSuaChuaTaiSanById?Id=${Id}`, httpOptions);
  //     },
  //     Set: (data) => {
  //if (!data.IdDuAn)
  //        data.IdDuAn = this.store.getCurrent();
  //       return this.http.post(`${url}SuCoSuaChua/SetQuyTrinhSuCoSuaChuaTaiSan`, data, httpOptions);
  //     },
  //     KhongDuyet: (data) => {
  //       return this.http.post(`${url}SuCoSuaChua/KhongDuyetQuyTrinhSuCoSuaChuaTaiSan`, data, httpOptions);
  //     },
  //     ChuyenTiep: (data) => {
  //       return this.http.post(`${url}SuCoSuaChua/ChuyenTiepQuyTrinhSuCoSuaChuaTaiSan`, data, httpOptions);
  //     },
  //     Delete: (Id) => {
  //       return this.http.get(`${url}SuCoSuaChua/DeleteSuCoSuaChuaTaiSanById?Id=${Id}`, httpOptions);
  //     },
  //   };
  // }



  GetOptions() {
    let url = API.TaiSan;
    return {
      // GetListTaiSanChuaBanGiao: () => {
      //   return this.http.get(`${url}TaiSan/GetListTaiSanChuaBanGiao`, httpOptions);
      // },
      GetListTaiSanChuaBanGiao: () => {
        return this.http.get(`${url}NhatKySuDung/GetListTaiSanChuaBanGiao`, httpOptions);
      },
      GetListTaiSanDaBanGiao: (IddmPhanXuong) => {
        return this.http.get(`${url}TaiSan/GetListTaiSanDaBanGiao?IddmPhanXuong=${IddmPhanXuong}`, httpOptions);
      },
      ListBaoDuongTaiSan: (IdTaiSan, IddmDonViTinh) => {
        return this.http.get(`${url}TaiSan/ListBaoDuongTaiSan?IdTaiSan=${IdTaiSan}&IddmDonViTinh=${IddmDonViTinh}`, httpOptions);
      },
      GetListVatTuForBaoDuong: (data) => {
        return this.http.post(`${url}BaoDuongTaiSan/GetListVatTuByIdTaiSanForBaoDuong`, data, httpOptions);
      },
      GetListTaiSan: (IddmPhanXuong) => {
        return this.http.get(`${url}TaiSan/GetListTaiSanNhapHieuSuat?IdDuAn=${this.store.getCurrent()}&IddmPhanXuong=${IddmPhanXuong}`, httpOptions);
      }
    }
  }
  GetTaiSanTheoLoai() {
    let url = API.TaiSan;
    return {
      GetListTaiSanDaBanGiao: (IdBoPhanSuDung) => {
        let data = {
          CurrentPage: 0,
          PageSize: 0,
          Keyword: '',
          IddmLoaiTaiSan: '',
          IdBoPhanSuDung: IdBoPhanSuDung
        }
        return this.http.post(`${url}NhatKySuDung/GetListTaiSanDaBanGiao`, data, httpOptions)
      },
      GetListTaiSanChuaBanGiao: (CurrentPage: number, PageSize: number, KeyWord, IddmLoaiTaiSan, IdBoPhanSuDung) => {
        let data = {
          CurrentPage: CurrentPage,
          PageSize: PageSize,
          Keyword: KeyWord,
          IddmLoaiTaiSan: IddmLoaiTaiSan,
          IdBoPhanSuDung: IdBoPhanSuDung
        }
        return this.http.post(`${url}NhatKySuDung/GetListTaiSanChuaBanGiao`, data, httpOptions)
      },
      GetListTaiSanKhauHao: (IdDuAn, IdBoPhanSuDung, CurrentPage: number, PageSize: number, Keyword, Ngay: number) => {
        let data = {
          IdDuAn: IdDuAn || this.store.getCurrent(),
          IdBoPhanSuDung: IdBoPhanSuDung,
          CurrentPage: CurrentPage,
          PageSize: PageSize,
          Keyword: Keyword,
          Ngay: Ngay,
        }
        return this.http.post(`${url}NhatKySuDung/GetListTaiSanKhauHao`, data, httpOptions)
      },
      GetListTaiSanDieuChuyen: (CurrentPage: number, PageSize: number, KeyWord, IddmLoaiTaiSan, IdBoPhanSuDung) => {
        let data = {
          CurrentPage: CurrentPage,
          PageSize: PageSize,
          Keyword: KeyWord,
          IddmLoaiTaiSan: IddmLoaiTaiSan,
          IdBoPhanSuDung: IdBoPhanSuDung
        }
        return this.http.post(`${url}NhatKySuDung/GetListTaiSanDieuChuyen`, data, httpOptions)
      },
      // GetListTaiSanThuHoi: (IdBoPhanSuDung) => {
      //   let data = {
      //     CurrentPage: 0,
      //     PageSize: 0,
      //     Keyword: '',
      //     IddmLoaiTaiSan: '',
      //     IdBoPhanSuDung: IdBoPhanSuDung
      //   }
      //   return this.http.post(`${url}NhatKySuDung/GetListTaiSanThuHoi`, data, httpOptions)
      // },
      GetListTaiSanThuHoi: (data) => {
        return this.http.post(`${url}NhatKySuDung/GetListTaiSanThuHoi`, data, httpOptions)
      },
    }
  }

  getDataBaoCao() {
    let url = API.TaiSan;
    return {

      GetDataTongHop: (data) => {
        return this.http.post(
          `${url}BaoCao/BieuDoSoGioDungMay_TongHop`, data, httpOptions
        );
      },

      GetDataLoaiSuCo: (data) => {

        return this.http.post(
          `${url}BaoCao/BieuDoSoGioDungMay_LoaiSuCo`, data, httpOptions
        );
      },

      GetDataTheoNgay: (data) => {

        return this.http.post(
          `${url}BaoCao/BieuDoSoGioDungMay_TheoNgay`, data, httpOptions
        );
      },

      GetDataTheoMay: (data) => {

        return this.http.post(
          `${url}BaoCao/BieuDoSoGioDungMay_TheoTungMay`, data, httpOptions
        );
      },

      GetDataNganSach: (data) => {

        return this.http.post(
          `${url}BaoCao/BieuDoNganSach`, data, httpOptions
        );
      }
    };
  }
  BaoCaoTaiSan() {
    let url = API.TaiSan;
    return {
      GetListChiPhiVatTu: (data) => {
        return this.http.post(`${url}BaoCao/GetListChiPhiVatTu`, data, httpOptions);
      },
      GetListChiPhiPhatSinh: (data) => {
        return this.http.post(`${url}BaoCao/GetListChiPhiPhatSinh`, data, httpOptions);
      },
    }
  }

  GetlistdmItem(data: any) {
    return this.http.post(`${API.CungUng}DanhMuc/GetlistdmItem`, data, httpOptions);
  }

  GetListDanhSachVatTuTrongKhoByIdTaiSan(IdTaiSan: any) {
    return this.http.get(`${API.TaiSan}QuanLyTaiSan/GetListDanhSachVatTuTrongKhoByIdTaiSan?IdTaiSan=${IdTaiSan}`, httpOptions);
  }

  GetListTaiSanBaoDuong(data: any) {
    return this.http.post(`${API.TaiSan}BaoDuongTaiSan/GetListTaiSanBaoDuong`, data, httpOptions);
  }

  GetDanhSachVatTuThayTheForLichXichNam(data: any) {
    return this.http.post(`${API.TaiSan}BaoDuongTaiSan/GetDanhSachVatTuThayTheForLichXichNam`, data, httpOptions);
  }

  GetLuuKho(data: any) {
    return this.http.post(`${API.CungUng}QuanLyKho/GetLuuKho`, data, httpOptions);
  }

  GetTheKho(data: any) {
    return this.http.post(`${API.CungUng}QuanLyKho/GetTheKho`, data, httpOptions);
  }

  DongBoTaiSanBylistIdFromSCM(data: any) {
    return this.http.post(`${API.TaiSan}QuanLyTaiSan/DongBoTaiSanBylistIdFromSCM`, data, httpOptions);
  }

  ImportMauVatTuQuyTrinh(FileName, IdQuyTrinh) {
    return this.http.get(`${API.TaiSan}QuanLyTaiSan/ImportMauVatTuQuyTrinh?FileName=${FileName}&IdDuAn=${this.store.getCurrent()}&IdQuyTrinh=${IdQuyTrinh}`, httpOptions);
  }
  ExportFileMauVatTuQuyTrinh() {
    return this.http.get(`${API.TaiSan}QuanLyTaiSan/ExportFileMauVatTuQuyTrinh`, httpOptions);
  }
  ImportDanhMucVatTu(FileName) {
    return this.http.get(`${API.TaiSan}QuanLyTaiSan/ImportDanhMucVatTu?FileName=${FileName}`, httpOptions);
  }
  ExportFileMauNhapTaiSan() {
    return this.http.get(`${API.TaiSan}QuanLyTaiSan/ExportFileMauNhapTaiSan`, httpOptions);
  }
  ExportFileMauNhapVatTu() {
    return this.http.get(`${API.TaiSan}QuanLyTaiSan/ExportFileMauNhapVatTu`, httpOptions);
  }

  ImportKiemKeVatTu(FileName) {
    return this.http.get(`${API.CungUng}QuanLyKho/ImportKiemKeVatTu?FileName=${FileName}`, httpOptions);
  }
  ExportFileMauNhapVatTuCungUng() {
    return this.http.get(`${API.CungUng}QuanLyKho/ExportFileMauNhapVatTu`, httpOptions);
  }

  GetlistdmKho(IdDuAn) {
    return this.http.get(`${API.CungUng}DanhMuc/GetlistdmKho?IdDuAn=${IdDuAn}`, httpOptions);
  }

  //Quan Ly Thu Mua
  GetListPhieuDNCU(data: any) {
    return this.http.post(`${API.CungUng}QuanLyThuMua/GetListPhieuDNCU`, data, httpOptions);
  }

  SetPhieuDNCU(data: any) {
    return this.http.post(`${API.CungUng}QuanLyThuMua/SetPhieuDNCU`, data, httpOptions);
  }

  PhieuDNCU() {
    return this.QuyTrinhBase("PhieuDNCU", "QuanLyThuMua");
  }
  DonDatHang() {
    return this.QuyTrinhBase("DonDatHang", "QuanLyThuMua");
  }

  PheDuyetGia() {
    return this.QuyTrinhBase("PheDuyetGia", "QuanLyNhaCungUng");
  }

  PhieuKiemHang() {
    return this.QuyTrinhBase("PhieuKiemHang", "QuanLyThuMua");
  }

  GetALLdmNhaCungUng(data: any) {
    return this.http.post(`${API.CungUng}DanhMuc/GetALLdmNhaCungUng`, data, httpOptions);
  }

  GetlistdmItemByIddmNhaCungUng(Id: any) {
    return this.http.get(`${API.CungUng}DanhMuc/GetlistdmItemByIddmNhaCungUng?IddmNhaCungUng=${Id}`, httpOptions);
  }

  ImportPhieuDNCU(FileName: any, IddmKho: any) {
    return this.http.get(`${API.CungUng}QuanLyThuMua/ImportPhieuDNCU?FileName=${FileName}&IddmKho=${IddmKho}`, httpOptions);
  }

  PhieuDNCU_Item(data: any) {
    return this.http.post(`${API.CungUng}QuanLyThuMua/PhieuDNCU_Item`, data, httpOptions);
  }

  GetChiTietDonDatHang(data) {
    return this.http.post(`${API.CungUng}QuanLyThuMua/GetChiTietDonDatHang`, data, httpOptions);
  }

  GetListHangPhaiMua(data) {
    return this.http.post(`${API.CungUng}QuanLyThuMua/GetListHangPhaiMua`, data, httpOptions);
  }

  GetListChiTietHangPhaiMua(data) {
    return this.http.post(`${API.CungUng}QuanLyThuMua/GetListChiTietHangPhaiMua`, data, httpOptions);
  }

  SetTongHopDonHang(data) {
    return this.http.post(`${API.CungUng}QuanLyThuMua/SetTongHopDonHang`, data, httpOptions);
  }
  TaoDonHang(data) {
    return this.http.post(`${API.CungUng}QuanLyThuMua/TaoDonHang`, data, httpOptions);
  }

  GetListdmNhaCungPhuHopTheoNgay(data) {
    return this.http.post(`${API.CungUng}QuanLyThuMua/GetListdmNhaCungPhuHopTheoNgay`, data, httpOptions);
  }

  // Công tác kỹ thuật
  GetLisChiPhiSuaChuaPhuongTien(data) {
    return this.http.post(`${API.TaiSanBaoCao}GetLisChiPhiSuaChuaPhuongTien`, data, httpOptions);
  }
  GetListChiTietChiPhiSuaChua(data) {
    return this.http.post(`${API.TaiSanBaoCao}GetListChiTietChiPhiSuaChua`, data, httpOptions);
  }
  ExportChiTietChiPhiSuaChua(data) {
    return this.http.post(`${API.TaiSanBaoCao}ExportChiTietChiPhiSuaChua`, data, httpOptions);
  }
  GetListBaoCaoThanhLy(data) {
    return this.http.post(`${API.TaiSanBaoCao}GetListBaoCaoThanhLy`, data, httpOptions);
  }
  GetListBaoCaoKetQuaDauTu(data) {
    return this.http.post(`${API.CungUng}BaoCao/GetListBaoCaoKetQuaDauTu`, data, httpOptions);
  }
  GetListHieuQuaXeMay(data) {
    return this.http.post(`${API.TaiSanBaoCao}GetListHieuQuaXeMay`, data, httpOptions);
  }
  ExportHieuQuaXeMay(data) {
    return this.http.post(`${API.TaiSanBaoCao}ExportHieuQuaXeMay`, data, httpOptions);
  }


  //  báo cáo thu mua
  BaoCaoNhapHang(data) {
    return this.http.post(`${API.CungUng}BaoCao/BaoCaoNhapHang`, data, httpOptions);
  }
  BaoCaoNhapXuatTon(data) {
    return this.http.post(`${API.CungUng}BaoCao/BaoCaoNhapXuatTonNew`, data, httpOptions);
  }
  TongHopGiaMuaHang(data) {
    return this.http.post(`${API.CungUng}BaoCao/TongHopGiaMuaHangNew`, data, httpOptions);
  }
  TongHopDatHang(data) {
    return this.http.post(`${API.CungUng}BaoCao/TongHopDatHang`, data, httpOptions);
  }
  ExportBaoCaoNhapHang(data) {
    return this.http.post(`${API.CungUng}BaoCao/ExportBaoCaoNhapHang`, data, httpOptions);
  }
  ExportBaoCaoNhapXuatTon(data) {
    return this.http.post(`${API.CungUng}BaoCao/ExportBaoCaoNhapXuatTon`, data, httpOptions);
  }
  ExportTongHopGiaMuaHang(data) {
    return this.http.post(`${API.CungUng}BaoCao/ExportTongHopGiaMuaHang`, data, httpOptions);
  }
  ExportTongHopDatHang(data) {
    return this.http.post(`${API.CungUng}BaoCao/ExportTongHopDatHang`, data, httpOptions);
  }
  TongHopDatHang_ChiTiet(data) {
    return this.http.post(`${API.CungUng}BaoCao/TongHopDatHang_ChiTiet`, data, httpOptions);
  }

  BaoCaoNhapHangNew(data) {
    return this.http.post(`${API.CungUng}BaoCao/BaoCaoNhapHangNew`, data, httpOptions);
  }

  QuyTrinhBase(endpoint, middleName) {
    let url = `${API.CungUng}${middleName}/`;
    return {
      GetNextSo: () => {
        return this.http.get(`${url}GetNextSoQuyTrinh${endpoint}`, httpOptions);
      },
      GetList: (data) => {
        return this.http
          .post(`${url}GetList${endpoint}`, data, httpOptions);
      },
      GetById: (id) => {
        return this.http
          .get(`${url}Get${endpoint}?Id=${id}`, httpOptions);
      },
      Set: (data: any) => {
        return this.http
          .post(`${url}Set${endpoint}`, data, httpOptions);
      },
      Delete: (data) => {
        return this.http
          .post(`${url}Delete${endpoint}`, data, httpOptions);
      },
      ChuyenTiep: (data: any) => {
        return this.http
          .post(`${url}ChuyenTiep${endpoint}`, data, httpOptions);
      },
      KhongDuyet: (data: any) => {
        return this.http
          .post(`${url}KhongDuyet${endpoint}`, data, httpOptions);
      }
      ,
      Export: (data: any) => {
        return this.http
          .post(`${url}Export${endpoint}`, data, httpOptions);
      },
      Import: (FileName) => {
        return this.http
          .get(`${url}Import${endpoint}?FileName=${FileName}`, httpOptions);
      },
      ExportId: (Id) => {
        return this.http
          .get(`${url}Export${endpoint}?Id=${Id}`, httpOptions);
      },
    };
  }

  GetLietKeQuyTrinh(data) {
    return this.http.post(`${API.auth}QuyTrinh/GetLietKeQuyTrinh`, data, httpOptions);
  }

  GetListUserXuLy(IdTable: any, IdTrangThai?: string) {
    let url = `${API.auth}//QuyTrinh/GetListUserXuLy`;
    return this.http.get(`${url}?IdTable=${IdTable}&IdTrangThai=${IdTrangThai ? IdTrangThai : null}`, httpOptions).toPromise();
  }

  GetTrangThaiChuyenTiep_listUser(IdDuAn: string, IdTrangThai: string) {
    return this.http.get(
      `${API.auth}QuanTriQuyTrinh/GetTrangThaiChuyenTiep_listUser?IdDuAn=${IdDuAn}&IdTrangThai=${IdTrangThai}`
    );
  }

  QuyTrinhBaseAll(endpoint: any, middleName: any) {
    let url = `${API.TaiSan}${middleName}/`;
    return {
      GetNextSo: () => {
        return this.http.get(`${url}GetNext${endpoint}`, httpOptions);
      },
      GetList: (data: any) => {
        if (!data.IdDuAn)
          data.IdDuAn = this.store.getCurrent();
        return this.http
          .post(`${url}GetList${endpoint}`, data, httpOptions);
      },
      Get: (id: any) => {
        return this.http
          .get(`${url}Get${endpoint}ById?Id=${id}`, httpOptions);
      },
      SetQuyTrinh: (data: any) => {
        return this.http
          .post(`${url}Set${endpoint}`, data, httpOptions);
      },
      Delete: (id: any) => {
        return this.http
          .get(`${url}Delete${endpoint}ById?Id=${id}`, httpOptions);
      },
      ChuyenTiep: (data: any) => {
        return this.http
          .post(`${url}ChuyenTiep${endpoint}`, data, httpOptions);
      },
      KhongDuyet: (data: any) => {
        return this.http
          .post(`${url}KhongDuyet${endpoint}`, data, httpOptions);
      },
      DeleteDM: (id: any) => {
        return this.http
          .get(`${url}Delete${endpoint}?Id=${id}`, httpOptions);
      },
      DeleteAll: (data: any) => {
        return this.http
          .post(`${url}Delete${endpoint}`, data, httpOptions);
      },
    };
  }

  KiemDinh() {
    return this.QuyTrinhBaseAll("QuyTrinhKiemDinhTaiSan", "NhatKySuDung");
  }
  BaoHiemTaiSan() {
    return this.QuyTrinhBaseAll("QuyTrinhBaoHiemTaiSan", "NhatKySuDung");
  }
  TieuHaoNhienLieu() {
    return this.QuyTrinhBaseAll("QuyTrinhTieuHaoNhienLieu", "NhatKySuDung");
  }
  TheoDoiHoatDong() {
    return this.QuyTrinhBaseAll("QuyTrinhTheoDoiHoatDong", "NhatKySuDung");
  }


  ImportBaoHiemTaiSan(FileName: string) {
    return this.http.get(`${API.TaiSan}NhatKySuDung/ImportBaoHiemTaiSan?FileName=${FileName}`, httpOptions);
  }
  ExportBaoHiemTaiSan(data: any) {
    return this.http.post(`${API.TaiSan}NhatKySuDung/ExportBaoHiemTaiSan`, data, httpOptions);
  }

  ImportKiemDinhTaiSan(FileName: string) {
    return this.http.get(`${API.TaiSan}NhatKySuDung/ImportKiemDinhTaiSan?FileName=${FileName}`, httpOptions);
  }
  ExportKiemDinhTaiSan(data: any) {
    return this.http.post(`${API.TaiSan}NhatKySuDung/ExportKiemDinhTaiSan`, data, httpOptions);
  }

  GetListTheoDoiHoatDongXe_May(data: any) {
    return this.http.post(`${API.TaiSan}NhatKySuDung/GetListTheoDoiHoatDongXe_May`, data, httpOptions);
  }
  ExportTheoDoiHoatDongXe_May(data: any) {
    return this.http.post(`${API.TaiSan}NhatKySuDung/ExportTheoDoiHoatDongXe_May`, data, httpOptions);
  }

  GetListdmPhanXuongForIdDuAn_QLTS(IdDuAn?: any) {
    let id = IdDuAn ? IdDuAn : this.store.getCurrent();
    if (!id) {
      return of([]);
    }
    return this.http.get(`${API.TaiSan}DanhMuc/GetListdmPhanXuongForIdDuAn?IdDuAn=${id}`, httpOptions);
  }

  GetlistdmLoaiVatTu(data: any) {
    return this.http.post(`${API.CungUng}DanhMuc/GetlistdmLoaiVatTu`, data, httpOptions);
  }

  ImportdsTaiSan(FileName: any, IdDuAn: any) {
    return this.http.get(`${API.TaiSan}QuanLyTaiSan/ImportdsTaiSan?FileName=${FileName}&IdDuAn=${IdDuAn}`, httpOptions);
  }
  ImportQuyTrinhNhapTaiSan(FileName: any, IdDuAn: any) {
    return this.http.get(`${API.TaiSan}QuanLyTaiSan/ImportQuyTrinhNhapTaiSan?FileName=${FileName}&IdDuAn=${IdDuAn}`, httpOptions);
  }

  GetGiaVatTuThayTheForLichXichNam(data: any) {
    return this.http.post(`${API.TaiSan}BaoDuongTaiSan/GetGiaVatTuThayTheForLichXichNam`, data, httpOptions);
  }

  GetGiaVatTuThayThe(data: any) {
    return this.http.post(`${API.TaiSan}BaoDuongTaiSan/GetGiaVatTuThayThe`, data, httpOptions);
  }

  GetListdmNhomTaiLieu(data: any) {
    return this.http.post(`${API.auth}DanhMuc/GetListdmNhomTaiLieu`, data, httpOptions);
  }

  ExportLichXichLoaiTaiSan(data: any) {
    return this.http.post(`${API.TaiSan}BaoDuongTaiSan/ExportLichXichLoaiTaiSan`, data, httpOptions);
  }

  GetlistFileDinhKemForPhanCongCongViec(Id: any, eAction: any) {
    return this.http.get(`${API.auth}QuyTrinh/GetlistFileDinhKemForPhanCongCongViec?Id=${Id}&eAction=${eAction}`, httpOptions);
  }

  GetBaoCaoPhanCapMay(data: any) {
    return this.http.post(`${host1}/QLTS_Vinatex/BaoCao/GetBaoCaoPhanCapMay`, data, httpOptions);
  }

  BaoCao() {
    return {
      GetBaoCaoPhanCapMay: (data: any) => {
        return this.http.post(`${host1}/QLTS_Vinatex/BaoCao/GetBaoCaoPhanCapMay`, data, httpOptions);
      }
    };
  }

}
