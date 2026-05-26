import { Injectable } from '@angular/core';
import { AlertController, Platform } from '@ionic/angular';
import { DUMMY_DEVICE_CONTACTS } from '../data/dummy-contacts';
import { DeviceContact } from '../models/contact.model';

const PERMISSION_KEY = 'cashbook_contacts_permission';

@Injectable({ providedIn: 'root' })
export class ContactsService {
  private contacts: DeviceContact[] = [];

  constructor(
    private platform: Platform,
    private alertCtrl: AlertController
  ) {}

  hasPermission(): boolean {
    return localStorage.getItem(PERMISSION_KEY) === 'granted';
  }

  async requestPermission(): Promise<boolean> {
    if (this.hasPermission()) {
      await this.loadContacts();
      return true;
    }

    const alert = await this.alertCtrl.create({
      header: 'Contact Access',
      message:
        'CashBook needs access to your contacts so you can quickly pick contacts for entries and invites. ' +
        'On this demo build, sample contacts will be loaded after you allow access.',
      buttons: [
        { text: 'Not Now', role: 'cancel' },
        {
          text: 'Allow Access',
          handler: () => {
            localStorage.setItem(PERMISSION_KEY, 'granted');
          }
        }
      ]
    });
    await alert.present();
    const { role } = await alert.onDidDismiss();
    if (role !== 'cancel') {
      await this.loadContacts();
      return true;
    }
    return false;
  }

  async loadContacts(): Promise<DeviceContact[]> {
    if (!this.hasPermission()) {
      this.contacts = [];
      return [];
    }

    if (this.platform.is('capacitor') && !this.platform.is('mobileweb')) {
      this.contacts = await this.tryNativeContacts();
    } else {
      this.contacts = [...DUMMY_DEVICE_CONTACTS];
    }
    return this.contacts;
  }

  getContacts(): DeviceContact[] {
    return this.contacts;
  }

  searchContacts(query: string): DeviceContact[] {
    const q = query.trim().toLowerCase();
    if (!q) return this.contacts;
    return this.contacts.filter(
      c =>
        c.name.toLowerCase().includes(q) ||
        c.email?.toLowerCase().includes(q) ||
        c.phone?.includes(q)
    );
  }

  revokePermission(): void {
    localStorage.removeItem(PERMISSION_KEY);
    this.contacts = [];
  }

  private async tryNativeContacts(): Promise<DeviceContact[]> {
    try {
      // Placeholder for @capacitor-community/contacts — falls back to demo data
      return [...DUMMY_DEVICE_CONTACTS];
    } catch {
      return [...DUMMY_DEVICE_CONTACTS];
    }
  }
}
