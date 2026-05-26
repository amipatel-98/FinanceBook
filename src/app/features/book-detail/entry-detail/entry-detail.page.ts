import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { AlertController, ModalController, PopoverController } from '@ionic/angular';
import { getRouteParam } from '../../../core/utils/route.utils';
import { Book, Entry, EntryType } from '../../../core/models';
import { BusinessContact } from '../../../core/models/business-contact.model';
import { AuthService } from '../../../core/services/auth.service';
import { BookService } from '../../../core/services/book.service';
import { BusinessContactService } from '../../../core/services/business-contact.service';
import { EntryService } from '../../../core/services/entry.service';
import { PermissionService } from '../../../core/services/permission.service';
import { EntryActionsPopoverComponent } from '../entry-actions-popover/entry-actions-popover.component';
import { EntryFormModalComponent } from '../entry-form-modal/entry-form-modal.component';

@Component({
  selector: 'app-entry-detail',
  templateUrl: './entry-detail.page.html',
  styleUrls: ['./entry-detail.page.scss']
})
export class EntryDetailPage implements OnInit {
  bookId = '';
  entryId = '';
  book?: Book;
  entry?: Entry;
  linkedContact?: BusinessContact;
  EntryType = EntryType;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private entryService: EntryService,
    private bookService: BookService,
    private businessContactService: BusinessContactService,
    private auth: AuthService,
    public permissions: PermissionService,
    private modalCtrl: ModalController,
    private popoverCtrl: PopoverController,
    private alertCtrl: AlertController
  ) {}

  ngOnInit(): void {
    this.bookId = getRouteParam(this.route, 'bookId');
    this.entryId = getRouteParam(this.route, 'entryId');
    this.load();
  }

  ionViewWillEnter(): void {
    this.load();
  }

  load(): void {
    this.book = this.bookService.getBookById(this.bookId);
    this.entry = this.entryService.getEntryById(this.entryId);
    this.linkedContact = this.entry?.contactId
      ? this.businessContactService.getById(this.entry.contactId)
      : undefined;
    if (!this.entry || this.entry.bookId !== this.bookId) {
      this.router.navigate(['/book', this.bookId]);
    }
  }

  getUserName(userId: string): string {
    return this.auth.getUserById(userId)?.name ?? 'Unknown';
  }

  get wasEdited(): boolean {
    if (!this.entry) return false;
    return (
      !!this.entry.updatedBy &&
      (this.entry.updatedBy !== this.entry.createdBy ||
        this.entry.updatedAt !== this.entry.createdAt)
    );
  }

  get canEdit(): boolean {
    return this.permissions.canEditEntry(this.bookId);
  }

  async openActions(ev: Event): Promise<void> {
    if (!this.canEdit) return;

    const popover = await this.popoverCtrl.create({
      component: EntryActionsPopoverComponent,
      event: ev,
      translucent: true,
      dismissOnSelect: true,
      alignment: 'end',
      side: 'bottom',
      arrow: false
    });
    await popover.present();

    const { data } = await popover.onDidDismiss<'move' | 'delete'>();
    if (data === 'move') await this.moveEntry();
    if (data === 'delete') await this.deleteEntry();
  }

  async editEntry(): Promise<void> {
    if (!this.entry || !this.canEdit) return;
    const modal = await this.modalCtrl.create({
      component: EntryFormModalComponent,
      componentProps: { bookId: this.bookId, entry: this.entry }
    });
    await modal.present();
    const { data } = await modal.onDidDismiss();
    if (data?.saved) {
      this.load();
    }
  }

  async deleteEntry(): Promise<void> {
    const alert = await this.alertCtrl.create({
      header: 'Delete Entry',
      message: 'Are you sure you want to delete this transaction?',
      buttons: [
        { text: 'Cancel', role: 'cancel' },
        {
          text: 'Delete',
          role: 'destructive',
          handler: () => {
            this.entryService.deleteEntry(this.entryId);
            this.router.navigate(['/book', this.bookId]);
          }
        }
      ]
    });
    await alert.present();
  }

  async moveEntry(): Promise<void> {
    const books = this.bookService
      .getBooksForCurrentUser()
      .filter(b => b.id !== this.bookId);

    if (!books.length) {
      const alert = await this.alertCtrl.create({
        header: 'No Other Books',
        message: 'You do not have access to any other book to move this entry.',
        buttons: ['OK']
      });
      await alert.present();
      return;
    }

    const alert = await this.alertCtrl.create({
      header: 'Move Entry',
      message: 'Select the book to move this entry to:',
      inputs: books.map(b => ({
        type: 'radio',
        label: b.name,
        value: b.id
      })),
      buttons: [
        { text: 'Cancel', role: 'cancel' },
        {
          text: 'Move',
          handler: (targetBookId: string) => {
            if (!targetBookId) return;
            const userId = this.auth.currentUser!.id;
            const ok = this.entryService.moveEntry(this.entryId, targetBookId, userId);
            if (ok) {
              this.router.navigate(['/book', targetBookId, 'entry', this.entryId]);
            }
          }
        }
      ]
    });
    await alert.present();
  }
}
