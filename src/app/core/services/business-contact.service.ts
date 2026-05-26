import { Injectable } from '@angular/core';
import { DeviceContact } from '../models/contact.model';
import { BusinessContact, ContactType } from '../models/business-contact.model';
import { StorageService } from './storage.service';

@Injectable({ providedIn: 'root' })
export class BusinessContactService {
  constructor(private storage: StorageService) {}

  getAll(): BusinessContact[] {
    return [...(this.storage.getState().contacts ?? [])].sort((a, b) =>
      a.name.localeCompare(b.name)
    );
  }

  getById(id: string): BusinessContact | undefined {
    return this.getAll().find(c => c.id === id);
  }

  create(contact: Omit<BusinessContact, 'id' | 'createdAt'>): BusinessContact {
    const state = this.storage.getState();
    if (!state.contacts) state.contacts = [];
    const newContact: BusinessContact = {
      ...contact,
      id: `ct${Date.now()}`,
      createdAt: new Date().toISOString()
    };
    state.contacts.push(newContact);
    this.storage.saveState(state);
    return newContact;
  }

  createFromDevice(device: DeviceContact, type: ContactType): BusinessContact {
    const { countryCode, phone } = this.parsePhone(device.phone ?? '');
    return this.create({
      name: device.name,
      countryCode,
      phone,
      type,
      source: 'device'
    });
  }

  getDisplayName(contact: BusinessContact): string {
    return contact.name;
  }

  getFullLabel(contact: BusinessContact): string {
    const phone = contact.phone ? `${contact.countryCode} ${contact.phone}` : '';
    const typeLabel = contact.type === ContactType.Customer ? 'Customer' : 'Supplier';
    return phone ? `${contact.name} · ${phone} (${typeLabel})` : `${contact.name} (${typeLabel})`;
  }

  search(query: string): BusinessContact[] {
    const q = query.trim().toLowerCase();
    if (!q) return this.getAll();
    return this.getAll().filter(
      c =>
        c.name.toLowerCase().includes(q) ||
        c.phone.includes(q) ||
        c.countryCode.includes(q)
    );
  }

  parsePhone(raw: string): { countryCode: string; phone: string } {
    const cleaned = raw.replace(/\s/g, '');
    if (cleaned.startsWith('+91')) {
      return { countryCode: '+91', phone: cleaned.slice(3).replace(/\D/g, '') };
    }
    if (cleaned.startsWith('+')) {
      const match = cleaned.match(/^(\+\d{1,3})(\d+)$/);
      if (match) return { countryCode: match[1], phone: match[2] };
    }
    return { countryCode: '+91', phone: cleaned.replace(/\D/g, '') };
  }
}
