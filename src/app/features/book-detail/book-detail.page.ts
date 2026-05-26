import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { getRouteParam } from '../../core/utils/route.utils';
import { ModalController } from '@ionic/angular';
import { Book, BookSummary, Entry, EntryType } from '../../core/models';
import { BookService } from '../../core/services/book.service';
import { EntryService } from '../../core/services/entry.service';
import { PermissionService } from '../../core/services/permission.service';
import { EntryFormModalComponent } from './entry-form-modal/entry-form-modal.component';

@Component({
  selector: 'app-book-detail',
  templateUrl: './book-detail.page.html',
  styleUrls: ['./book-detail.page.scss']
})
export class BookDetailPage implements OnInit {
  bookId = '';
  book?: Book;
  summary?: BookSummary;
  entries: Entry[] = [];
  filterType: 'all' | EntryType = 'all';
  EntryType = EntryType;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private bookService: BookService,
    private entryService: EntryService,
    public permissions: PermissionService,
    private modalCtrl: ModalController
  ) {}

  ngOnInit(): void {
    this.bookId = getRouteParam(this.route, 'bookId');
    this.loadData();
  }

  ionViewWillEnter(): void {
    this.loadData();
  }

  loadData(): void {
    this.book = this.bookService.getBookById(this.bookId);
    this.summary = this.bookService.getBookSummary(this.bookId) ?? undefined;
    this.entries = this.entryService.getEntriesByBook(this.bookId);
  }

  get filteredEntries(): Entry[] {
    if (this.filterType === 'all') return this.entries;
    return this.entries.filter(e => e.type === this.filterType);
  }

  goBack(): void {
    this.router.navigate(['/tabs/books']);
  }

  goToReports(): void {
    this.router.navigate(['/book', this.bookId, 'reports']);
  }

  goToMembers(): void {
    this.router.navigate(['/book', this.bookId, 'members']);
  }

  addEntry(type: EntryType): void {
    this.openEntryForm(type);
  }

  private async openEntryForm(type: EntryType): Promise<void> {
    const modal = await this.modalCtrl.create({
      component: EntryFormModalComponent,
      componentProps: { bookId: this.bookId, entry: null, defaultType: type }
    });
    await modal.present();
    const { data } = await modal.onDidDismiss();
    if (data?.saved) this.loadData();
  }

  openEntryDetail(entry: Entry): void {
    this.router.navigate(['/book', this.bookId, 'entry', entry.id]);
  }
}
