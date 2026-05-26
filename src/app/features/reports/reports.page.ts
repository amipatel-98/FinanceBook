import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { getRouteParam } from '../../core/utils/route.utils';
import { ToastController } from '@ionic/angular';
import { ExportFormat, ReportType } from '../../core/models';
import { BookService } from '../../core/services/book.service';
import { PermissionService } from '../../core/services/permission.service';
import { ReportData, ReportService } from '../../core/services/report.service';

@Component({
  selector: 'app-reports',
  templateUrl: './reports.page.html',
  styleUrls: ['./reports.page.scss']
})
export class ReportsPage implements OnInit {
  bookId = '';
  reportType: ReportType = ReportType.AllEntries;
  dateFrom = '';
  dateTo = '';
  report: ReportData | null = null;
  reportTypes = [
    { value: ReportType.DayWise, label: 'Day Wise' },
    { value: ReportType.ContactWise, label: 'Contact Wise' },
    { value: ReportType.CategoryWise, label: 'Category Wise' },
    { value: ReportType.AllEntries, label: 'All Entries' }
  ];
  bookName = '';
  ExportFormat = ExportFormat;

  constructor(
    private route: ActivatedRoute,
    private reportService: ReportService,
    private bookService: BookService,
    public permissions: PermissionService,
    private toast: ToastController
  ) {}

  ngOnInit(): void {
    this.bookId = getRouteParam(this.route, 'bookId');
    this.bookName = this.bookService.getBookById(this.bookId)?.name ?? '';
    const today = new Date();
    const firstDay = new Date(today.getFullYear(), today.getMonth(), 1);
    this.dateFrom = firstDay.toISOString().split('T')[0];
    this.dateTo = today.toISOString().split('T')[0];
    this.generate();
  }

  generate(): void {
    this.report = this.reportService.generateReport(
      this.bookId,
      this.reportType,
      this.dateFrom || undefined,
      this.dateTo || undefined
    );
  }

  async export(format: ExportFormat): Promise<void> {
    if (!this.report) return;
    if (!this.permissions.canExportReports(this.bookId)) {
      await this.showToast('You do not have permission to export', 'warning');
      return;
    }
    this.reportService.export(this.report, format);
    await this.showToast(`Report downloaded as ${format.toUpperCase()}`, 'success');
  }

  private async showToast(message: string, color: string): Promise<void> {
    const t = await this.toast.create({ message, duration: 2000, color, position: 'bottom' });
    await t.present();
  }
}
