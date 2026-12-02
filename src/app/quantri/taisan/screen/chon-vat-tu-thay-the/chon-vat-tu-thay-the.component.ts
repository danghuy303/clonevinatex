import { Component, OnInit } from '@angular/core';
import { NgbActiveModal, NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { ToastrService } from 'ngx-toastr';
import { ModalthongbaoComponent } from 'src/app/quantri/modal/modalthongbao/modalthongbao.component';
import { ChonVatTuKhacComponent } from './chon-vat-tu-khac.component';
import { TaisanService } from 'src/app/services/Taisan/taisan.service';
import { mapArrayForDropDown } from 'src/app/services/globalfunction';

@Component({
  selector: 'app-chon-vat-tu-thay-the',
  templateUrl: './chon-vat-tu-thay-the.component.html',
  styleUrls: ['./chon-vat-tu-thay-the.component.css']
})
export class ChonVatTuThayTheComponent implements OnInit {

  title: string = '';
  IdTaiSan: string = '';
  listVatTu: any = [];
  listVatTuKhac: any[] = [];
  listNoiDungVatTu: any = [];
  listNoiDungVatTuDeep: any = [];

  constructor(
    public activeModal: NgbActiveModal,
    public toastr: ToastrService,
    private _modal: NgbModal,
    private _serviceTaiSan: TaisanService,) { }

  ngOnInit(): void {
    // Move rows saved by the previous combined-list implementation to their own list.
    const vatTuKhacDaLuu = (this.listVatTu || []).filter(vt => !!vt.IddmVatTu);
    this.listVatTuKhac = (this.listVatTuKhac || []).map(vt => this.normalizeVatTuKhac(vt));
    vatTuKhacDaLuu.forEach(vt => {
      const item = this.normalizeVatTuKhac(vt);
      if (!this.listVatTuKhac.some(saved => saved.IddmTaiSan === item.IddmTaiSan)) {
        this.listVatTuKhac.push(item);
      }
    });
    this.listVatTu = (this.listVatTu || []).filter(vt => !vt.IddmVatTu);
    if (Array.isArray(this.listVatTu)) {
      this.listVatTu.forEach(ele => {
        const idVt = ele.IdVatTuCanThayThe || ele.IdVatTuThayThe;
        if (idVt) {
          ele.IdVatTuCanThayThe = ele.IdVatTuCanThayThe || idVt;
          ele.IdVatTuThayThe = ele.IdVatTuThayThe || idVt;
        }
      });
    }
    this.GetListVatTuByIdTaiSan(this.IdTaiSan);

  }

  GetListVatTuByIdTaiSan(IdTaiSan) {
    this._serviceTaiSan.GetListVatTuByIdTaiSan(IdTaiSan).subscribe((vattu: any) => {
      this.listNoiDungVatTuDeep = vattu.Data;
      this.listNoiDungVatTu = mapArrayForDropDown(vattu.Data, 'TenTaiSan', 'IdVatTuThayThe');
    })
  }

  ChonVatTu(value, idx) {
    let check = this.Check(this.listVatTu, value);
    if (check < 2) {
      const found = this.listNoiDungVatTuDeep.find(ele => ele.IdVatTuThayThe === value);
      this.listVatTu[idx] = {
        ...this.listVatTu[idx],
        ...found,
        DonGia: found?.DonGia ?? found?.GiaTri ?? found?.NguyenGia ?? this.listVatTu[idx]?.DonGia ?? 0,
        IdVatTuCanThayThe: found?.IdVatTuThayThe || value,
        IdVatTuThayThe: found?.IdVatTuThayThe || value
      };
    } else {
      this.listVatTu[idx] = {
        ...this.listVatTu[idx],
        IdVatTuCanThayThe: null
      };
    }
    this.listVatTu = [...this.listVatTu]
  }

  ThemVatTuKhac() {
    const modalRef = this._modal.open(ChonVatTuKhacComponent, { backdrop: 'static', size: 'lg' });
    modalRef.componentInstance.listDaChon = this.listVatTuKhac.map(vt => vt.IddmTaiSan);
    modalRef.result.then((items: any[]) => {
      items.forEach(vt => {
        if (this.listVatTuKhac.some(existing => existing.IddmTaiSan === vt.Id)) return;
        this.listVatTuKhac.push(this.normalizeVatTuKhac({
          ...vt, Id: '', IddmTaiSan: vt.Id,
          TenTaiSan: vt.TenVatTu || vt.Ten || '', SoLuong: 1,
          DonGia: vt.DonGia ?? vt.GiaTri ?? vt.NguyenGia ?? 0
        }));
      });
    }, () => {});
  }

  Check(list: any, value: any) {
    let count = list.filter(ele => ele.IdVatTuCanThayThe === value).length;
    return count;
  }

  add() {
    this.listVatTu.push({})
  }

  delete(index: any) {
    let modalRef = this._modal.open(ModalthongbaoComponent, {
      backdrop: 'static'
    });
    modalRef.componentInstance.message = 'Bạn có chắc chắn muốn xóa?';
    modalRef.result.then(res => {
      this.listVatTu.splice(index, 1)
    })
  }

  ChapNhan() {
    this.activeModal.close({
      listVatTu: this.listVatTu,
      listVatTuKhac: this.listVatTuKhac.map(vt => this.normalizeVatTuKhac(vt)).filter(vt => !!vt.IddmTaiSan)
    });
  }

  private normalizeVatTuKhac(vt: any) {
    const { IdVatTuThayThe, IdVatTuCanThayThe, IddmVatTu, checked, disabled, ...item } = vt;
    return {
      ...item,
      IddmTaiSan: vt.IddmTaiSan || IddmVatTu || IdVatTuThayThe || IdVatTuCanThayThe,
      TenTaiSan: vt.TenTaiSan || vt.TenVatTu || vt.Ten || '',
      DonGia: vt.DonGia ?? vt.GiaTri ?? vt.NguyenGia ?? 0
    };
  }

}
