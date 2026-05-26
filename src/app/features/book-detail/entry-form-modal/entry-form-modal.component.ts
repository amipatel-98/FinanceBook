import { Component, Input } from '@angular/core';
import { ModalController } from '@ionic/angular';
import { MORE_PAYMENT_MODES, PRIMARY_PAYMENT_MODES } from '../../../core/data/payment-modes';
import { BusinessContact } from '../../../core/models/business-contact.model';
import { CustomField, Entry, EntryAttachment, EntryType, PaymentMode } from '../../../core/models';
import { AuthService } from '../../../core/services/auth.service';
import { BookService } from '../../../core/services/book.service';
import { BusinessContactService } from '../../../core/services/business-contact.service';
import { EntryService } from '../../../core/services/entry.service';
import { AddContactManualModalComponent } from '../add-contact-manual-modal/add-contact-manual-modal.component';
import { PickDeviceContactModalComponent } from '../pick-device-contact-modal/pick-device-contact-modal.component';

@Component({
  selector: 'app-entry-form-modal',
  templateUrl: './entry-form-modal.component.html',
  styleUrls: ['./entry-form-modal.component.scss']
})
export class EntryFormModalComponent {
  @Input() bookId = '';
  @Input() entry: Entry | null = null;
  @Input() defaultType: EntryType = EntryType.CashIn;

  type: EntryType = EntryType.CashIn;
  amount: number | null = null;
  contact = '';
  contactId = '';
  selectedContact: BusinessContact | null = null;
  savedContacts: BusinessContact[] = [];
  remark = '';
  category = '';
  paymentMode: PaymentMode = PaymentMode.Cash;
  showMorePaymentModes = false;
  date = new Date().toISOString().split('T')[0];
  attachments: EntryAttachment[] = [];
  customFields: CustomField[] = [];
  categories: string[] = [];
  newCategory = '';
  newFieldKey = '';
  newFieldValue = '';

  primaryPaymentModes = PRIMARY_PAYMENT_MODES;
  morePaymentModes = MORE_PAYMENT_MODES;
  EntryType = EntryType;

  constructor(
    private modalCtrl: ModalController,
    private entryService: EntryService,
    private bookService: BookService,
    private auth: AuthService,
    private contactService: BusinessContactService
  ) {}

  ngOnInit(): void {
    this.categories = this.bookService.getCategories();
    this.savedContacts = this.contactService.getAll();
    if (this.entry) {
      this.type = this.entry.type;
      this.amount = this.entry.amount;
      this.contact = this.entry.contact;
      this.contactId = this.entry.contactId ?? '';
      if (this.contactId) {
        this.selectedContact = this.contactService.getById(this.contactId) ?? null;
      }
      this.remark = this.entry.remark ?? '';
      this.category = this.entry.category;
      this.paymentMode = this.entry.paymentMode ?? PaymentMode.Cash;
      this.date = this.entry.date;
      this.attachments = [...this.entry.attachments];
      this.customFields = [...this.entry.customFields];
      this.showMorePaymentModes = this.morePaymentModes.some(m => m.value === this.paymentMode);
    } else {
      this.type = this.defaultType;
      this.category = this.categories[0] ?? 'Other';
    }
  }

  get isCashIn(): boolean {
    return this.type === EntryType.CashIn;
  }

  get hasContact(): boolean {
    return !!(this.selectedContact || this.contact.trim());
  }

  dismiss(saved = false): void {
    this.modalCtrl.dismiss({ saved });
  }

  applyContact(contact: BusinessContact): void {
    this.selectedContact = contact;
    this.contactId = contact.id;
    this.contact = this.contactService.getDisplayName(contact);
    this.savedContacts = this.contactService.getAll();
  }

  clearContact(): void {
    this.selectedContact = null;
    this.contactId = '';
    this.contact = '';
  }

  onSavedContactChange(contactId: string): void {
    const c = this.contactService.getById(contactId);
    if (c) this.applyContact(c);
  }

  async openAddManualContact(): Promise<void> {
    const modal = await this.modalCtrl.create({
      component: AddContactManualModalComponent
    });
    await modal.present();
    const { data } = await modal.onDidDismiss();
    if (data?.contact) this.applyContact(data.contact);
  }

  async openPickFromContacts(): Promise<void> {
    const modal = await this.modalCtrl.create({
      component: PickDeviceContactModalComponent
    });
    await modal.present();
    const { data } = await modal.onDidDismiss();
    if (data?.contact) this.applyContact(data.contact);
  }

  selectPaymentMode(mode: PaymentMode): void {
    this.paymentMode = mode;
  }

  toggleMorePaymentModes(): void {
    this.showMorePaymentModes = !this.showMorePaymentModes;
  }

  onFileSelected(event: Event): void {
    const input = event.target as HTMLInputElement;
    const file = input.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const isPdf = file.type === 'application/pdf';
      this.attachments.push({
        id: `att${Date.now()}`,
        name: file.name,
        type: isPdf ? 'pdf' : 'image',
        dataUrl: reader.result as string
      });
    };
    reader.readAsDataURL(file);
    input.value = '';
  }

  removeAttachment(id: string): void {
    this.attachments = this.attachments.filter(a => a.id !== id);
  }

  addCustomField(): void {
    if (!this.newFieldKey.trim()) return;
    this.customFields.push({ key: this.newFieldKey.trim(), value: this.newFieldValue.trim() });
    this.newFieldKey = '';
    this.newFieldValue = '';
  }

  removeCustomField(index: number): void {
    this.customFields.splice(index, 1);
  }

  addNewCategory(): void {
    if (this.newCategory.trim()) {
      this.bookService.addCategory(this.newCategory.trim());
      this.categories = this.bookService.getCategories();
      this.category = this.newCategory.trim();
      this.newCategory = '';
    }
  }

  save(): void {
    if (!this.amount || this.amount <= 0) return;
    const userId = this.auth.currentUser!.id;
    const payload = {
      bookId: this.bookId,
      type: this.type,
      amount: this.amount,
      contact: this.selectedContact
        ? this.contactService.getDisplayName(this.selectedContact)
        : this.contact.trim(),
      contactId: this.contactId || undefined,
      remark: this.remark.trim(),
      category: this.category?.trim() || 'Other',
      paymentMode: this.paymentMode,
      date: this.date,
      attachments: this.attachments,
      customFields: this.customFields,
      createdBy: this.entry?.createdBy ?? userId
    };
    if (this.entry) {
      this.entryService.updateEntry({ ...this.entry, ...payload }, userId);
    } else {
      this.entryService.createEntry(payload, userId);
    }
    this.dismiss(true);
  }
}
