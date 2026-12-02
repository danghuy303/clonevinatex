import { Component, OnDestroy, OnInit } from '@angular/core';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { ToastrService } from 'ngx-toastr';
import { Subscription } from 'rxjs';
import { vn } from 'src/app/services/const';
import { DateToUnix } from 'src/app/services/globalfunction';
import { API } from 'src/app/services/host';
import { StoreService } from 'src/app/services/store.service';
import { TaisanService } from 'src/app/services/Taisan/taisan.service';
import { ModaldenghixulisucoComponent } from '../taisan/modaldenghixulisuco/modaldenghixulisuco.component';
import { COST_TYPES, CostRow, filterCostTree, readCostTree } from './chi-phi-sua-chua.model';

@Component({
  selector: 'app-tonghopchiphisua',
  templateUrl: './tonghopchiphisua.component.html',
  styleUrls: ['./tonghopchiphisua.component.css']
})
export class TonghopchiphisuaComponent implements OnInit, OnDestroy {
  filter = {
    IddmNhaMay: null,
    TuNgay: new Date(new Date().getFullYear(), new Date().getMonth(), 1),
    DenNgay: new Date(new Date().getFullYear(), new Date().getMonth() + 1, 0),
    listIdTaiSan: [] as string[]
  };
  lang = vn;
  yearRange = `${new Date().getFullYear() - 60}:${new Date().getFullYear() + 60}`;
  listTaiSan: any[] = [];
  costOptions = [{ label: 'Tất cả loại chi phí', value: null }, ...COST_TYPES];
  costType: string = null;
  keyword = '';
  loading = false;
  exporting = false;
  errorMessage = '';
  sourceRoots: CostRow[] = [];
  apiSummary: any = null;
  roots: CostRow[] = [];
  visibleRows: CostRow[] = [];
  collapsed = new Set<string>();
  summary = { total: 0, amount: 0, tax: 0, receipts: 0, assets: 0 };
  categories = COST_TYPES.map(type => ({ ...type, total: 0, percent: 0 }));
  private subscriptions = new Subscription();
  private reportRequest: Subscription;
  private assetRequest: Subscription;
  private keywordTimer: ReturnType<typeof setTimeout>;

  constructor(private taisanService: TaisanService, private store: StoreService,
    private toastr: ToastrService, private modal: NgbModal) {}

  ngOnInit() {
    this.subscriptions.add(this.store.getNhaMay().subscribe(() => this.changeProject()));
    this.changeProject();
  }

  changeProject() {
    clearTimeout(this.keywordTimer);
    if (this.reportRequest) this.reportRequest.unsubscribe();
    if (this.assetRequest) this.assetRequest.unsubscribe();
    this.filter.listIdTaiSan = [];
    this.listTaiSan = [];
    this.sourceRoots = [];
    this.apiSummary = null;
    this.filterData();
    this.loading = false;
    this.errorMessage = '';
    if (!this.store.getCurrent()) return;
    this.assetRequest = this.taisanService.GetListTaiSanDangSuDung({
      IdDuAn: this.store.getCurrent(), CurrentPage: 0, PageSize: 0
    }).subscribe((res: any) => {
      const items = res?.Data?.Items ?? res?.Data ?? [];
      this.listTaiSan = (Array.isArray(items) ? items : []).map(item => ({
        label: [item.Ma || item.MaTaiSan, item.Ten || item.TenTaiSan].filter(Boolean).join(' - '),
        value: item.IdTaiSan || item.Id
      }));
    }, () => this.toastr.error('Không tải được danh sách xe máy'));
    this.getDataBaoCao();
  }

  getPayload() {
    if (!this.store.getCurrent()) return null;
    if (!this.filter.TuNgay || !this.filter.DenNgay || this.filter.TuNgay > this.filter.DenNgay) {
      this.toastr.warning('Vui lòng chọn khoảng ngày hợp lệ');
      return null;
    }
    const start = new Date(this.filter.TuNgay);
    const end = new Date(this.filter.DenNgay);
    start.setHours(0, 0, 0, 0);
    end.setHours(23, 59, 59, 0);
    return {
      IddmNhaMay: this.filter.IddmNhaMay,
      IdDuAn: this.store.getCurrent(), TuNgay: DateToUnix(start), DenNgay: DateToUnix(end),
      listIdTaiSan: [...this.filter.listIdTaiSan]
    };
  }

  onFilterChange() {
    clearTimeout(this.keywordTimer);
    this.filterData();
    if (!this.filter.TuNgay || !this.filter.DenNgay || this.filter.TuNgay > this.filter.DenNgay) return;
    this.getDataBaoCao();
  }

  onKeywordChange() {
    clearTimeout(this.keywordTimer);
    this.filterData();
    this.keywordTimer = setTimeout(() => this.onFilterChange(), 350);
  }

  getDataBaoCao() {
    const payload = this.getPayload();
    if (!payload) return;
    if (this.reportRequest) this.reportRequest.unsubscribe();
    this.loading = true;
    this.errorMessage = '';
    this.reportRequest = this.taisanService.GetListChiTietChiPhiSuaChua(payload).subscribe((res: any) => {
      this.loading = false;
      if (res?.StatusCode && res.StatusCode !== 200) {
        this.reportFailed(res.Message);
        return;
      }
      const data = res?.Data ?? res;
      this.sourceRoots = readCostTree(data?.ChiTiet);
      this.apiSummary = data?.TongHop || null;
      this.collapsed.clear();
      this.filterData();
    }, () => this.reportFailed('Không tải được báo cáo chi phí sửa chữa'));
  }

  private reportFailed(message: string) {
    this.loading = false;
    this.errorMessage = message || 'Không tải được báo cáo';
    this.sourceRoots = [];
    this.apiSummary = null;
    this.filterData();
    this.toastr.error(this.errorMessage);
  }

  filterData() {
    this.roots = filterCostTree(this.sourceRoots, this.costType, this.keyword);
    const rows: CostRow[] = [];
    const visit = (nodes: CostRow[]) => nodes.forEach(row => { rows.push(row); visit(row.children); });
    visit(this.roots);
    const isFiltered = !!this.costType || !!this.keyword.trim();
    const api = !isFiltered ? this.apiSummary : null;
    this.summary = {
      amount: this.roots.reduce((sum, row) => sum + row.amount, 0),
      tax: this.roots.reduce((sum, row) => sum + row.tax, 0),
      total: api?.TongChiPhi ?? this.roots.reduce((sum, row) => sum + row.total, 0),
      receipts: api?.SoPhieu ?? new Set(rows.filter(row => row.kind === 'QUYTRINH').map(row => row.details.receiptId)).size,
      assets: api?.SoXe ?? new Set(rows.filter(row => row.kind === 'TAISAN').map(row => row.details.assetId)).size
    };
    this.categories = COST_TYPES.map(type => {
      const total = api?.[type.value]?.TongCong ?? rows.filter(row => row.kind === 'NHOMCHIPHI' && row.details.type === type.value)
        .reduce((sum, row) => sum + row.total, 0);
      return { ...type, total, percent: api?.[type.value]?.TyLe ?? (this.summary.total ? total / this.summary.total * 100 : 0) };
    });
    this.updateVisibleRows();
  }

  updateVisibleRows() {
    const rows: CostRow[] = [];
    const visit = (nodes: CostRow[]) => nodes.forEach(row => {
      rows.push(row);
      if (!this.collapsed.has(row.key)) visit(row.children);
    });
    visit(this.roots);
    this.visibleRows = rows;
  }

  toggle(row: CostRow) {
    if (!row.children.length) return;
    if (this.collapsed.has(row.key)) this.collapsed.delete(row.key);
    else this.collapsed.add(row.key);
    this.updateVisibleRows();
  }

  get allCollapsed() { return this.roots.length > 0 && this.roots.every(row => this.collapsed.has(row.key)); }

  toggleAll() {
    if (this.allCollapsed) this.collapsed.clear();
    else this.roots.forEach(row => this.collapsed.add(row.key));
    this.updateVisibleRows();
  }

  trackRow(index: number, row: CostRow) { return row.key; }

  exportExcel() {
    const payload = this.getPayload();
    if (!payload || this.exporting) return;
    this.exporting = true;
    this.subscriptions.add(this.taisanService.ExportChiTietChiPhiSuaChua(payload).subscribe((res: any) => {
      this.exporting = false;
      if (res?.StatusCode !== 200 || typeof res.Data !== 'string' || !res.Data) {
        this.toastr.error(res?.Message || 'Không xuất được báo cáo');
        return;
      }
      window.open(/^https?:\/\//i.test(res.Data) ? res.Data : `${API.imgURL}${res.Data}`, '_blank', 'noopener');
    }, () => {
      this.exporting = false;
      this.toastr.error('Không xuất được báo cáo');
    }));
  }

  openReceipt(row: CostRow) {
    if (!row.details.receiptId || row.details.receiptType !== 'XULYSUCO') return;
    this.subscriptions.add(this.taisanService.QuyTrinhXuLySuCo().Get(row.details.receiptId).subscribe((res: any) => {
      if (!res?.Data || (res.StatusCode && res.StatusCode !== 200)) {
        this.toastr.error(res?.Message || 'Không mở được phiếu sửa chữa');
        return;
      }
      const modalRef = this.modal.open(ModaldenghixulisucoComponent, { size: 'fullscreen-100', backdrop: 'static', keyboard: false });
      modalRef.componentInstance.opt = 'edit';
      modalRef.componentInstance.type = 'capnhat';
      modalRef.componentInstance.item = JSON.parse(JSON.stringify(res.Data));
      modalRef.result.then(() => this.getDataBaoCao(), () => this.getDataBaoCao());
    }, () => this.toastr.error('Không mở được phiếu sửa chữa')));
  }

  ngOnDestroy() {
    clearTimeout(this.keywordTimer);
    this.subscriptions.unsubscribe();
    if (this.reportRequest) this.reportRequest.unsubscribe();
    if (this.assetRequest) this.assetRequest.unsubscribe();
  }
}
