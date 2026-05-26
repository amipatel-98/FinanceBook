import { Component, Input } from '@angular/core';
import { ModalController } from '@ionic/angular';
import { Book } from '../../../core/models';
import { BookService } from '../../../core/services/book.service';

@Component({
  selector: 'app-book-form-modal',
  templateUrl: './book-form-modal.component.html'
})
export class BookFormModalComponent {
  @Input() book: Book | null = null;
  name = '';
  description = '';
  currency = 'INR';

  constructor(
    private modalCtrl: ModalController,
    private bookService: BookService
  ) {}

  ngOnInit(): void {
    if (this.book) {
      this.name = this.book.name;
      this.description = this.book.description ?? '';
      this.currency = this.book.currency;
    }
  }

  dismiss(saved = false): void {
    this.modalCtrl.dismiss({ saved });
  }

  save(): void {
    if (!this.name.trim()) return;
    if (this.book) {
      this.bookService.updateBook({
        ...this.book,
        name: this.name.trim(),
        description: this.description.trim(),
        currency: this.currency
      });
    } else {
      this.bookService.createBook({
        name: this.name.trim(),
        description: this.description.trim(),
        currency: this.currency
      });
    }
    this.dismiss(true);
  }
}
