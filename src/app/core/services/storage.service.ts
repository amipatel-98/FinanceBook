import { Injectable } from '@angular/core';
import { BusinessContact } from '../models/business-contact.model';
import { Book, BookMember, Entry, User } from '../models';
import { DUMMY_BUSINESS_CONTACTS } from '../data/dummy-business-contacts';
import {
  DEFAULT_CATEGORIES,
  DUMMY_BOOKS,
  DUMMY_ENTRIES,
  DUMMY_MEMBERS,
  DUMMY_USERS
} from '../data/dummy-data';

const STORAGE_KEY = 'cashbook_app_state';

export interface AppState {
  users: User[];
  books: Book[];
  entries: Entry[];
  members: BookMember[];
  categories: string[];
  contacts: BusinessContact[];
}

@Injectable({ providedIn: 'root' })
export class StorageService {
  private state: AppState;

  constructor() {
    this.state = this.load();
  }

  getState(): AppState {
    return this.state;
  }

  saveState(state: AppState): void {
    this.state = state;
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }

  resetToDummy(): void {
    this.state = this.getInitialState();
    this.saveState(this.state);
  }

  private load(): AppState {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      try {
        const parsed = JSON.parse(raw) as AppState;
        if (!parsed.contacts) {
          parsed.contacts = structuredClone(DUMMY_BUSINESS_CONTACTS);
        }
        return parsed;
      } catch {
        return this.getInitialState();
      }
    }
    return this.getInitialState();
  }

  private getInitialState(): AppState {
    return {
      users: structuredClone(DUMMY_USERS),
      books: structuredClone(DUMMY_BOOKS),
      entries: structuredClone(DUMMY_ENTRIES),
      members: structuredClone(DUMMY_MEMBERS),
      categories: [...DEFAULT_CATEGORIES],
      contacts: structuredClone(DUMMY_BUSINESS_CONTACTS)
    };
  }
}
