import { Component, OnInit } from '@angular/core';
import { ModalController } from '@ionic/angular';
import { DeviceContact } from '../../../core/models/contact.model';
import { BusinessContact, ContactType } from '../../../core/models/business-contact.model';
import { BusinessContactService } from '../../../core/services/business-contact.service';
import { ContactsService } from '../../../core/services/contacts.service';

@Component({
  selector: 'app-pick-device-contact-modal',
  templateUrl: './pick-device-contact-modal.component.html',
  styleUrls: ['./pick-device-contact-modal.component.scss']
})
export class PickDeviceContactModalComponent implements OnInit {
  contactsPermissionGranted = false;
  deviceContacts: DeviceContact[] = [];
  filteredContacts: DeviceContact[] = [];
  search = '';
  selectedContact: DeviceContact | null = null;
  contactType: ContactType = ContactType.Customer;
  contactTypes = [
    { value: ContactType.Customer, label: 'Customer' },
    { value: ContactType.Supplier, label: 'Supplier' }
  ];

  constructor(
    private modalCtrl: ModalController,
    private contactsService: ContactsService,
    private businessContactService: BusinessContactService
  ) {}

  ngOnInit(): void {
    this.contactsPermissionGranted = this.contactsService.hasPermission();
    if (this.contactsPermissionGranted) {
      this.loadContacts();
    }
  }

  dismiss(contact: BusinessContact | null = null): void {
    this.modalCtrl.dismiss({ contact });
  }

  async requestPermission(): Promise<void> {
    const granted = await this.contactsService.requestPermission();
    this.contactsPermissionGranted = granted;
    if (granted) await this.loadContacts();
  }

  async loadContacts(): Promise<void> {
    this.deviceContacts = await this.contactsService.loadContacts();
    this.filterContacts();
  }

  filterContacts(): void {
    this.filteredContacts = this.contactsService.searchContacts(this.search);
  }

  selectDeviceContact(c: DeviceContact): void {
    this.selectedContact = c;
  }

  confirm(): void {
    if (!this.selectedContact) return;
    const contact = this.businessContactService.createFromDevice(this.selectedContact, this.contactType);
    this.dismiss(contact);
  }
}
