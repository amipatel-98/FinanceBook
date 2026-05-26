import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { AlertController, ModalController, PopoverController } from '@ionic/angular';
import { Book, BookSummary } from '../../core/models';
import { BookService } from '../../core/services/book.service';
import { PermissionService } from '../../core/services/permission.service';
import {
  BookAction,
  BookActionsPopoverComponent
} from './book-actions-popover/book-actions-popover.component';
import { BookFormModalComponent } from './book-form-modal/book-form-modal.component';

@Component({
  selector: 'app-books',
  templateUrl: './books.page.html',
  styleUrls: ['./books.page.scss']
})
export class BooksPage {
  summaries: BookSummary[] = [];

  constructor(
    private bookService: BookService,
    public permissions: PermissionService,
    private modalCtrl: ModalController,
    private popoverCtrl: PopoverController,
    private alertCtrl: AlertController,
    private router: Router
  ) {}

  ionViewWillEnter(): void {
    this.loadBooks();
  }

  loadBooks(): void {
    const books = this.bookService.getBooksForCurrentUser();
    this.summaries = books.map(b => this.bookService.getBookSummary(b.id)!).filter(Boolean);
  }

  openBook(id: string): void {
    this.router.navigate(['/book', id]);
  }

  async openBookActions(ev: Event, book: Book): Promise<void> {
    ev.stopPropagation();
    ev.preventDefault();

    const popover = await this.popoverCtrl.create({
      component: BookActionsPopoverComponent,
      componentProps: { bookId: book.id },
      event: ev,
      translucent: true,
      dismissOnSelect: true,
      alignment: 'end',
      side: 'bottom',
      arrow: false
    });
    await popover.present();

    const { data } = await popover.onDidDismiss<BookAction>();
    if (!data) return;

    switch (data) {
      case 'rename':
        await this.renameBook(book);
        break;
      case 'add_members':
        this.router.navigate(['/book', book.id, 'members']);
        break;
      case 'delete':
        await this.deleteBook(book);
        break;
    }
  }

  async addBook(): Promise<void> {
    const modal = await this.modalCtrl.create({
      component: BookFormModalComponent,
      componentProps: { book: null }
    });
    await modal.present();
    const { data } = await modal.onDidDismiss();
    if (data?.saved) {
      this.loadBooks();
    }
  }

  async renameBook(book: Book): Promise<void> {
    const modal = await this.modalCtrl.create({
      component: BookFormModalComponent,
      componentProps: { book }
    });
    await modal.present();
    const { data } = await modal.onDidDismiss();
    if (data?.saved) {
      this.loadBooks();
    }
  }

  async deleteBook(book: Book): Promise<void> {
    const summary = this.bookService.getBookSummary(book.id);
    const alert = await this.alertCtrl.create({
      header: 'Delete Book',
      message:
        `Delete "${book.name}"? This will permanently remove all entries` +
        (summary ? ` (${summary.entryCount})` : '') +
        ` and member assignments.`,
      buttons: [
        { text: 'Cancel', role: 'cancel' },
        {
          text: 'Delete',
          role: 'destructive',
          handler: () => {
            this.bookService.deleteBook(book.id);
            this.loadBooks();
          }
        }
      ]
    });
    await alert.present();
  }
}
