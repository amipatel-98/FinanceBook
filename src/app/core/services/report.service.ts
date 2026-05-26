import { Injectable } from '@angular/core';
import { saveAs } from 'file-saver';
import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';
import * as XLSX from 'xlsx';
import { getPaymentModeLabel } from '../data/payment-modes';
import { Entry, EntryType, ExportFormat, ReportType } from '../models';
import { BookService } from './book.service';
import { EntryService } from './entry.service';

export interface ReportRow {
  label: string;
  cashIn: number;
  cashOut: number;
  net: number;
  count: number;
}

export interface ReportData {
  bookName: string;
  reportType: ReportType;
  dateFrom?: string;
  dateTo?: string;
  totalIn: number;
  totalOut: number;
  netBalance: number;
  rows: ReportRow[];
  entries: Entry[];
}

@Injectable({ providedIn: 'root' })
export class ReportService {
  constructor(
    private entryService: EntryService,
    private bookService: BookService
  ) {}

  generateReport(
    bookId: string,
    reportType: ReportType,
    dateFrom?: string,
    dateTo?: string
  ): ReportData {
    const book = this.bookService.getBookById(bookId)!;
    let entries = this.entryService.getEntriesByBook(bookId);

    if (dateFrom) {
      entries = entries.filter(e => e.date >= dateFrom);
    }
    if (dateTo) {
      entries = entries.filter(e => e.date <= dateTo);
    }

    const totalIn = entries.filter(e => e.type === EntryType.CashIn).reduce((s, e) => s + e.amount, 0);
    const totalOut = entries.filter(e => e.type === EntryType.CashOut).reduce((s, e) => s + e.amount, 0);

    let rows: ReportRow[] = [];

    switch (reportType) {
      case ReportType.DayWise:
        rows = this.groupBy(entries, e => e.date);
        break;
      case ReportType.ContactWise:
        rows = this.groupBy(entries, e => e.contact);
        break;
      case ReportType.CategoryWise:
        rows = this.groupBy(entries, e => e.category);
        break;
      case ReportType.AllEntries:
        rows = [{
          label: 'All Entries',
          cashIn: totalIn,
          cashOut: totalOut,
          net: totalIn - totalOut,
          count: entries.length
        }];
        break;
    }

    return {
      bookName: book.name,
      reportType,
      dateFrom,
      dateTo,
      totalIn,
      totalOut,
      netBalance: totalIn - totalOut,
      rows,
      entries
    };
  }

  export(report: ReportData, format: ExportFormat): void {
    if (format === ExportFormat.Excel) {
      this.exportExcel(report);
    } else {
      this.exportPdf(report);
    }
  }

  private groupBy(entries: Entry[], keyFn: (e: Entry) => string): ReportRow[] {
    const map = new Map<string, Entry[]>();
    entries.forEach(e => {
      const key = keyFn(e);
      if (!map.has(key)) map.set(key, []);
      map.get(key)!.push(e);
    });
    return Array.from(map.entries())
      .map(([label, group]) => {
        const cashIn = group.filter(e => e.type === EntryType.CashIn).reduce((s, e) => s + e.amount, 0);
        const cashOut = group.filter(e => e.type === EntryType.CashOut).reduce((s, e) => s + e.amount, 0);
        return { label, cashIn, cashOut, net: cashIn - cashOut, count: group.length };
      })
      .sort((a, b) => a.label.localeCompare(b.label));
  }

  private exportExcel(report: ReportData): void {
    const wb = XLSX.utils.book_new();

    const summaryData = [
      ['CashBook Report'],
      ['Book', report.bookName],
      ['Report Type', this.reportTypeLabel(report.reportType)],
      ['Period', `${report.dateFrom ?? 'Start'} to ${report.dateTo ?? 'End'}`],
      [],
      ['Total Cash In', report.totalIn],
      ['Total Cash Out', report.totalOut],
      ['Net Balance', report.netBalance]
    ];
    XLSX.utils.book_append_sheet(wb, XLSX.utils.aoa_to_sheet(summaryData), 'Summary');

    const rowsSheet = [
      ['Group', 'Cash In', 'Cash Out', 'Net', 'Entries'],
      ...report.rows.map(r => [r.label, r.cashIn, r.cashOut, r.net, r.count])
    ];
    XLSX.utils.book_append_sheet(wb, XLSX.utils.aoa_to_sheet(rowsSheet), 'Grouped');

    const entriesSheet = [
      ['Date', 'Type', 'Amount', 'Contact', 'Category', 'Payment Mode', 'Remark'],
      ...report.entries.map(e => [
        e.date,
        e.type === EntryType.CashIn ? 'Cash In' : 'Cash Out',
        e.amount,
        e.contact,
        e.category,
        getPaymentModeLabel(e.paymentMode),
        e.remark ?? ''
      ])
    ];
    XLSX.utils.book_append_sheet(wb, XLSX.utils.aoa_to_sheet(entriesSheet), 'Entries');

    const buffer = XLSX.write(wb, { bookType: 'xlsx', type: 'array' });
    saveAs(new Blob([buffer]), `${report.bookName}-report.xlsx`);
  }

  private exportPdf(report: ReportData): void {
    const doc = new jsPDF();
    doc.setFontSize(18);
    doc.text('CashBook Report', 14, 20);
    doc.setFontSize(11);
    doc.text(`Book: ${report.bookName}`, 14, 30);
    doc.text(`Type: ${this.reportTypeLabel(report.reportType)}`, 14, 37);
    doc.text(`Total In: ${this.formatCurrency(report.totalIn)}`, 14, 44);
    doc.text(`Total Out: ${this.formatCurrency(report.totalOut)}`, 14, 51);
    doc.text(`Net Balance: ${this.formatCurrency(report.netBalance)}`, 14, 58);

    autoTable(doc, {
      startY: 65,
      head: [['Group', 'Cash In', 'Cash Out', 'Net', 'Count']],
      body: report.rows.map(r => [
        r.label,
        this.formatCurrency(r.cashIn),
        this.formatCurrency(r.cashOut),
        this.formatCurrency(r.net),
        String(r.count)
      ])
    });

    const finalY = (doc as jsPDF & { lastAutoTable?: { finalY: number } }).lastAutoTable?.finalY ?? 100;
    autoTable(doc, {
      startY: finalY + 10,
      head: [['Date', 'Type', 'Amount', 'Contact', 'Category', 'Payment']],
      body: report.entries.slice(0, 50).map(e => [
        e.date,
        e.type === EntryType.CashIn ? 'In' : 'Out',
        this.formatCurrency(e.amount),
        e.contact,
        e.category,
        getPaymentModeLabel(e.paymentMode)
      ])
    });

    doc.save(`${report.bookName}-report.pdf`);
  }

  reportTypeLabel(type: ReportType): string {
    const labels: Record<ReportType, string> = {
      [ReportType.DayWise]: 'Day Wise',
      [ReportType.ContactWise]: 'Contact Wise',
      [ReportType.CategoryWise]: 'Category Wise',
      [ReportType.AllEntries]: 'All Entries'
    };
    return labels[type];
  }

  formatCurrency(amount: number): string {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(amount);
  }
}
