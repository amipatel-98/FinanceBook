import { Injectable } from '@angular/core';
import { BookRole, GlobalRole } from '../models';
import { AuthService } from './auth.service';
import { BookService } from './book.service';

@Injectable({ providedIn: 'root' })
export class PermissionService {
  constructor(
    private auth: AuthService,
    private bookService: BookService
  ) {}

  isGlobalAdmin(): boolean {
    return this.auth.currentUser?.globalRole === GlobalRole.Admin;
  }

  isGlobalAccountant(): boolean {
    return this.auth.currentUser?.globalRole === GlobalRole.Accountant;
  }

  canManageAllBooks(): boolean {
    return this.isGlobalAdmin();
  }

  /** Only global Admin can create new books. Accountants & data operators cannot. */
  canCreateBook(): boolean {
    return this.isGlobalAdmin();
  }

  getBookRole(bookId: string): BookRole | null {
    const user = this.auth.currentUser;
    if (!user) return null;
    if (this.isGlobalAdmin()) return BookRole.BookAdmin;
    return this.bookService.getMemberRole(bookId, user.id);
  }

  canViewBook(bookId: string): boolean {
    if (this.isGlobalAdmin()) return true;
    return !!this.getBookRole(bookId);
  }

  canManageBook(bookId: string): boolean {
    if (this.isGlobalAdmin()) return true;
    const role = this.getBookRole(bookId);
    return role === BookRole.BookAdmin;
  }

  canAddEntry(bookId: string): boolean {
    if (this.isGlobalAdmin()) return true;
    const role = this.getBookRole(bookId);
    return role === BookRole.BookAdmin || role === BookRole.DataOperator;
  }

  canEditEntry(bookId: string): boolean {
    return this.canAddEntry(bookId);
  }

  canManageMembers(bookId: string): boolean {
    return this.canManageBook(bookId);
  }

  canExportReports(bookId: string): boolean {
    return this.canViewBook(bookId);
  }

  canManageUsers(): boolean {
    return this.isGlobalAdmin();
  }
}
