import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { Book, BookRole, BookSummary, EntryType } from '../models';
import { AuthService } from './auth.service';
import { MemberService } from './member.service';
import { StorageService } from './storage.service';

@Injectable({ providedIn: 'root' })
export class BookService {
  private booksSubject = new BehaviorSubject<Book[]>([]);
  books$ = this.booksSubject.asObservable();

  constructor(
    private storage: StorageService,
    private auth: AuthService,
    private memberService: MemberService
  ) {
    this.refresh();
  }

  refresh(): void {
    this.booksSubject.next(this.storage.getState().books);
  }

  getBooksForCurrentUser(): Book[] {
    const user = this.auth.currentUser;
    if (!user) return [];
    const state = this.storage.getState();
    if (user.globalRole === 'admin') {
      return state.books;
    }
    const bookIds = state.members
      .filter(m => m.userId === user.id && m.status === 'active')
      .map(m => m.bookId);
    return state.books.filter(b => bookIds.includes(b.id));
  }

  getBookById(id: string): Book | undefined {
    return this.storage.getState().books.find(b => b.id === id);
  }

  getMemberRole(bookId: string, userId: string): BookRole | null {
    const member = this.storage.getState().members.find(
      m => m.bookId === bookId && m.userId === userId && m.status === 'active'
    );
    return member?.role ?? null;
  }

  getBookSummary(bookId: string): BookSummary | null {
    const book = this.getBookById(bookId);
    if (!book) return null;
    const entries = this.storage.getState().entries.filter(e => e.bookId === bookId);
    const totalIn = entries
      .filter(e => e.type === EntryType.CashIn)
      .reduce((sum, e) => sum + e.amount, 0);
    const totalOut = entries
      .filter(e => e.type === EntryType.CashOut)
      .reduce((sum, e) => sum + e.amount, 0);

    const lastEntryUpdate = entries.reduce((latest, e) => {
      const t = new Date(e.updatedAt).getTime();
      return t > latest ? t : latest;
    }, 0);
    const bookUpdated = new Date(book.updatedAt).getTime();
    const lastUpdatedAt =
      lastEntryUpdate > bookUpdated
        ? new Date(lastEntryUpdate).toISOString()
        : book.updatedAt;

    return {
      book,
      totalIn,
      totalOut,
      netBalance: totalIn - totalOut,
      entryCount: entries.length,
      memberCount: this.memberService.getMemberCount(bookId),
      lastUpdatedAt
    };
  }

  touchBookUpdated(bookId: string): void {
    const state = this.storage.getState();
    const book = state.books.find(b => b.id === bookId);
    if (book) {
      book.updatedAt = new Date().toISOString();
      this.storage.saveState(state);
      this.refresh();
    }
  }

  createBook(book: Omit<Book, 'id' | 'createdAt' | 'updatedAt' | 'createdBy'>): Book {
    const state = this.storage.getState();
    const user = this.auth.currentUser!;
    const now = new Date().toISOString();
    const newBook: Book = {
      ...book,
      id: `b${Date.now()}`,
      createdAt: now,
      updatedAt: now,
      createdBy: user.id
    };
    state.books.push(newBook);
    state.members.push({
      id: `m${Date.now()}`,
      bookId: newBook.id,
      userId: user.id,
      role: BookRole.BookAdmin,
      invitedAt: now,
      joinedAt: now,
      status: 'active'
    });
    this.storage.saveState(state);
    this.refresh();
    return newBook;
  }

  updateBook(book: Book): void {
    const state = this.storage.getState();
    const idx = state.books.findIndex(b => b.id === book.id);
    if (idx >= 0) {
      state.books[idx] = { ...book, updatedAt: new Date().toISOString() };
      this.storage.saveState(state);
      this.refresh();
    }
  }

  deleteBook(bookId: string): void {
    const state = this.storage.getState();
    state.books = state.books.filter(b => b.id !== bookId);
    state.entries = state.entries.filter(e => e.bookId !== bookId);
    state.members = state.members.filter(m => m.bookId !== bookId);
    this.storage.saveState(state);
    this.refresh();
  }

  getCategories(): string[] {
    return [...this.storage.getState().categories];
  }

  addCategory(category: string): void {
    const state = this.storage.getState();
    const trimmed = category.trim();
    if (trimmed && !state.categories.includes(trimmed)) {
      state.categories.push(trimmed);
      this.storage.saveState(state);
    }
  }
}
