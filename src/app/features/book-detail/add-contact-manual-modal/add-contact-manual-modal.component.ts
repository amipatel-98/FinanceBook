import { Component } from '@angular/core';
import { ModalController } from '@ionic/angular';
import { COUNTRY_CODES, DEFAULT_COUNTRY_CODE } from '../../../core/data/country-codes';
import { BusinessContact, ContactType } from '../../../core/models/business-contact.model';
import { BusinessContactService } from '../../../core/services/business-contact.service';

@Component({
  selector: 'app-add-contact-manual-modal',
  templateUrl: './add-contact-manual-modal.component.html',
  styleUrls: ['./add-contact-manual-modal.component.scss']
})
export class AddContactManualModalComponent {
  name = '';
  countryCode = DEFAULT_COUNTRY_CODE;
  phone = '';
  contactType: ContactType = ContactType.Customer;
  countryCodes = COUNTRY_CODES;
  contactTypes = [
    { value: ContactType.Customer, label: 'Customer' },
    { value: ContactType.Supplier, label: 'Supplier' }
  ];
  ContactType = ContactType;

  constructor(
    private modalCtrl: ModalController,
    private contactService: BusinessContactService
  ) {}

  dismiss(contact: BusinessContact | null = null): void {
    this.modalCtrl.dismiss({ contact });
  }

  save(): void {
    if (!this.name.trim() || !this.phone.trim()) return;
    const contact = this.contactService.create({
      name: this.name.trim(),
      countryCode: this.countryCode,
      phone: this.phone.replace(/\D/g, ''),
      type: this.contactType,
      source: 'manual'
    });
    this.dismiss(contact);
  }
}
