import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { GlobalRole, User } from '../models';
import { StorageService } from './storage.service';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private currentUserSubject = new BehaviorSubject<User | null>(this.loadSession());
  currentUser$ = this.currentUserSubject.asObservable();

  constructor(private storage: StorageService) {}

  get currentUser(): User | null {
    return this.currentUserSubject.value;
  }

  get isLoggedIn(): boolean {
    return !!this.currentUser;
  }

  login(email: string, password: string): { success: boolean; message?: string } {
    const user = this.storage.getState().users.find(
      u => u.email.toLowerCase() === email.toLowerCase() && u.password === password && u.active
    );
    if (!user) {
      return { success: false, message: 'Invalid email or password' };
    }
    sessionStorage.setItem('cashbook_user_id', user.id);
    this.currentUserSubject.next(user);
    return { success: true };
  }

  logout(): void {
    sessionStorage.removeItem('cashbook_user_id');
    this.currentUserSubject.next(null);
  }

  getAllUsers(): User[] {
    return this.storage.getState().users;
  }

  getUserById(id: string): User | undefined {
    return this.storage.getState().users.find(u => u.id === id);
  }

  updateUser(user: User): void {
    const state = this.storage.getState();
    const idx = state.users.findIndex(u => u.id === user.id);
    if (idx >= 0) {
      state.users[idx] = user;
      this.storage.saveState(state);
      if (this.currentUser?.id === user.id) {
        this.currentUserSubject.next(user);
      }
    }
  }

  createUser(user: Omit<User, 'id'>): User {
    const state = this.storage.getState();
    const newUser: User = { ...user, id: this.generateId('u') };
    state.users.push(newUser);
    this.storage.saveState(state);
    return newUser;
  }

  private loadSession(): User | null {
    const id = sessionStorage.getItem('cashbook_user_id');
    if (!id) return null;
    return this.storage.getState().users.find(u => u.id === id) ?? null;
  }

  private generateId(prefix: string): string {
    return `${prefix}${Date.now()}`;
  }
}
