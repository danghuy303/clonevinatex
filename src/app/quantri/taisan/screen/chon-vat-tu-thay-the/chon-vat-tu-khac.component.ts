import { Component, OnDestroy, OnInit } from '@angular/core';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { ToastrService } from 'ngx-toastr';
import { Subscription } from 'rxjs';
import { DanhmuctaisanService } from 'src/app/services/Taisan/danhmuctaisan.service';

@Component({
  selector: 'app-chon-vat-tu-khac',
  templateUrl: './chon-vat-tu-khac.component.html'
})
export class ChonVatTuKhacComponent implements OnInit, OnDestroy {
  listDaChon: any[] = [];
  listVatTu: any[] = [];
  selected = new Map<string, any>();
  keyword = '';
  first = 0;
  pageSize = 25;
  totalRecords = 0;
  loading = false;
  private request: Subscription;

  constructor(public activeModal: NgbActiveModal,
    private danhMuc: DanhmuctaisanService, private toastr: ToastrService) {}

  ngOnInit() { this.loadPage(); }

  loadPage() {
    if (this.request) this.request.unsubscribe();
    this.loading = true;
    this.request = this.danhMuc.GetListdmVatTu({
      IdDuAn: 48, CurrentPage: Math.floor(this.first / this.pageSize) + 1,
      PageSize: this.pageSize, Keyword: this.keyword.trim()
    }).subscribe((res: any) => {
      this.loading = false;
      if (res?.StatusCode !== 200) {
        this.listVatTu = [];
        this.totalRecords = 0;
        this.toastr.error(res?.Message || 'Không tải được danh mục vật tư');
        return;
      }
      const items = res?.Data?.Items ?? res?.Data;
      this.listVatTu = (Array.isArray(items) ? items : []).map(vt => ({
        ...vt, checked: this.selected.has(vt.Id), disabled: this.listDaChon.includes(vt.Id)
      }));
      this.totalRecords = res?.Data?.TotalCount ?? this.listVatTu.length;
    }, () => {
      this.loading = false;
      this.listVatTu = [];
      this.totalRecords = 0;
      this.toastr.error('Không tải được danh mục vật tư');
    });
  }

  search() { this.first = 0; this.loadPage(); }

  changePage(event: any) {
    this.first = event.first;
    this.pageSize = event.rows;
    this.loadPage();
  }

  toggle(vatTu: any) {
    if (vatTu.disabled) return;
    if (vatTu.checked) this.selected.set(vatTu.Id, vatTu);
    else this.selected.delete(vatTu.Id);
  }

  ChapNhan() { this.activeModal.close(Array.from(this.selected.values())); }

  ngOnDestroy() { if (this.request) this.request.unsubscribe(); }
}
