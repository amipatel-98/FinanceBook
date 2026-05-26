import { Injectable } from '@angular/core';
import { PaymentMode } from '../models';
import { Entry, EntryType } from '../models';
import { BookService } from './book.service';
import { StorageService } from './storage.service';

@Injectable({ providedIn: 'root' })
export class EntryService {
  constructor(
    private storage: StorageService,
    private bookService: BookService
  ) {}

  getEntriesByBook(bookId: string): Entry[] {
    return this.storage
      .getState()
      .entries.filter(e => e.bookId === bookId)
      .map(e => this.normalizeEntry(e))
      .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
  }

  getEntryById(id: string): Entry | undefined {
    const entry = this.storage.getState().entries.find(e => e.id === id);
    return entry ? this.normalizeEntry(entry) : undefined;
  }

  createEntry(entry: Omit<Entry, 'id' | 'createdAt' | 'updatedAt'>, userId: string): Entry {
    const state = this.storage.getState();
    const now = new Date().toISOString();
    const newEntry: Entry = {
      ...entry,
      paymentMode: entry.paymentMode ?? PaymentMode.Cash,
      id: `e${Date.now()}`,
      createdAt: now,
      updatedAt: now,
      updatedBy: userId
    };
    state.entries.push(newEntry);
    this.storage.saveState(state);
    this.bookService.touchBookUpdated(entry.bookId);
    return newEntry;
  }

  updateEntry(entry: Entry, userId: string): void {
    const state = this.storage.getState();
    const idx = state.entries.findIndex(e => e.id === entry.id);
    if (idx >= 0) {
      const now = new Date().toISOString();
      state.entries[idx] = {
        ...entry,
        paymentMode: entry.paymentMode ?? PaymentMode.Cash,
        updatedAt: now,
        updatedBy: userId
      };
      this.storage.saveState(state);
      this.bookService.touchBookUpdated(entry.bookId);
    }
  }

  deleteEntry(id: string): void {
    const state = this.storage.getState();
    const entry = state.entries.find(e => e.id === id);
    state.entries = state.entries.filter(e => e.id !== id);
    this.storage.saveState(state);
    if (entry) this.bookService.touchBookUpdated(entry.bookId);
  }

  moveEntry(entryId: string, targetBookId: string, userId: string): boolean {
    const state = this.storage.getState();
    const entry = state.entries.find(e => e.id === entryId);
    if (!entry || entry.bookId === targetBookId) return false;
    const sourceBookId = entry.bookId;
    entry.bookId = targetBookId;
    entry.updatedAt = new Date().toISOString();
    entry.updatedBy = userId;
    this.storage.saveState(state);
    this.bookService.touchBookUpdated(sourceBookId);
    this.bookService.touchBookUpdated(targetBookId);
    return true;
  }

  getContacts(bookId: string): string[] {
    const contacts = this.getEntriesByBook(bookId).map(e => e.contact);
    return [...new Set(contacts)].sort();
  }

  normalizeEntry(entry: Entry): Entry {
    return {
      ...entry,
      paymentMode: (entry.paymentMode as PaymentMode) ?? PaymentMode.Cash
    };
  }
}
