import { Injectable } from '@angular/core';
import { environment } from '../../../environments/environment';
import { InviteMemberDetails, InviteMemberResult } from '../models/contact.model';
import { BookMember, BookRole, GlobalRole, MemberWithUser, User } from '../models';
import { StorageService } from './storage.service';

@Injectable({ providedIn: 'root' })
export class MemberService {
  constructor(private storage: StorageService) {}

  getMemberCount(bookId: string): number {
    return this.storage.getState().members.filter(m => m.bookId === bookId).length;
  }

  getMembersByBook(bookId: string): MemberWithUser[] {
    const state = this.storage.getState();
    return state.members
      .filter(m => m.bookId === bookId)
      .map(m => {
        const user = state.users.find(u => u.id === m.userId);
        return {
          ...m,
          userName: user?.name ?? 'Unknown',
          userEmail: user?.email ?? '',
          userPhone: user?.phone
        };
      });
  }

  inviteMember(bookId: string, details: InviteMemberDetails, role: BookRole): InviteMemberResult {
    const state = this.storage.getState();
    const book = state.books.find(b => b.id === bookId);
    let user: User;

    if (details.source === 'existing' && details.existingUserId) {
      user = state.users.find(u => u.id === details.existingUserId)!;
    } else {
      user = this.findOrCreateUser(state, details);
    }

    const existing = state.members.find(m => m.bookId === bookId && m.userId === user.id);
    const token = `inv_${Date.now()}_${Math.random().toString(36).slice(2, 9)}`;
    const now = new Date().toISOString();

    let member: BookMember;
    if (existing) {
      existing.role = role;
      existing.inviteToken = token;
      existing.status = 'pending';
      existing.invitedAt = now;
      existing.inviteSource = details.source;
      member = existing;
    } else {
      member = {
        id: `m${Date.now()}`,
        bookId,
        userId: user.id,
        role,
        invitedAt: now,
        inviteToken: token,
        status: 'pending',
        inviteSource: details.source
      };
      state.members.push(member);
    }

    this.storage.saveState(state);
    const inviteLink = this.buildInviteLink(member);
    const shareMessage = this.buildShareMessage(book?.name ?? 'CashBook', inviteLink, user.name);

    return {
      member,
      inviteLink,
      userName: user.name,
      userEmail: user.email,
      userPhone: user.phone,
      shareMessage
    };
  }

  /** @deprecated Use inviteMember instead */
  addMember(bookId: string, userId: string, role: BookRole): { member: BookMember; inviteLink: string } {
    const result = this.inviteMember(
      bookId,
      { name: '', source: 'existing', existingUserId: userId },
      role
    );
    return { member: result.member, inviteLink: result.inviteLink };
  }

  removeMember(memberId: string): void {
    const state = this.storage.getState();
    state.members = state.members.filter(m => m.id !== memberId);
    this.storage.saveState(state);
  }

  updateMemberRole(memberId: string, role: BookRole): void {
    const state = this.storage.getState();
    const member = state.members.find(m => m.id === memberId);
    if (member) {
      member.role = role;
      this.storage.saveState(state);
    }
  }

  acceptInvite(token: string): boolean {
    const state = this.storage.getState();
    const member = state.members.find(m => m.inviteToken === token);
    if (!member) return false;
    member.status = 'active';
    member.joinedAt = new Date().toISOString();
    this.storage.saveState(state);
    return true;
  }

  buildInviteLink(member: BookMember): string {
    const token = member.inviteToken ?? member.id;
    return `${environment.inviteBaseUrl}/${token}?signup=1`;
  }

  buildShareMessage(bookName: string, inviteLink: string, inviteeName: string): string {
    return (
      `Hi ${inviteeName},\n\n` +
      `You are invited to join "${bookName}" on CashBook.\n\n` +
      `1. Sign up on CashBook: ${environment.inviteBaseUrl.replace('/invite', '')}/signup\n` +
      `2. Open your invite link: ${inviteLink}\n\n` +
      `See you on CashBook!`
    );
  }

  getUsersNotInBook(bookId: string): User[] {
    const state = this.storage.getState();
    const memberUserIds = state.members.filter(m => m.bookId === bookId).map(m => m.userId);
    return state.users.filter(u => !memberUserIds.includes(u.id) && u.active);
  }

  isAlreadyMember(bookId: string, email?: string, phone?: string): boolean {
    const state = this.storage.getState();
    const memberUserIds = state.members.filter(m => m.bookId === bookId).map(m => m.userId);
    return state.users.some(u => {
      if (!memberUserIds.includes(u.id)) return false;
      if (email && u.email.toLowerCase() === email.toLowerCase()) return true;
      if (phone && u.phone && this.normalizePhone(u.phone) === this.normalizePhone(phone)) return true;
      return false;
    });
  }

  private findOrCreateUser(state: ReturnType<StorageService['getState']>, details: InviteMemberDetails): User {
    const email = details.email?.trim().toLowerCase();
    const phone = details.phone?.trim();

    let user = state.users.find(u => {
      if (email && u.email.toLowerCase() === email) return true;
      if (phone && u.phone && this.normalizePhone(u.phone) === this.normalizePhone(phone)) return true;
      return false;
    });

    if (!user) {
      user = {
        id: `u${Date.now()}`,
        name: details.name.trim(),
        email: email || `${this.phoneToEmail(phone!)}@invite.cashbook.local`,
        password: 'invite_pending',
        phone: phone || undefined,
        globalRole: GlobalRole.Accountant,
        active: true
      };
      state.users.push(user);
    } else {
      user.name = details.name.trim() || user.name;
      if (phone && !user.phone) user.phone = phone;
      if (email && user.email.includes('@invite.cashbook.local')) user.email = email;
    }

    return user;
  }

  private normalizePhone(phone: string): string {
    return phone.replace(/\D/g, '');
  }

  private phoneToEmail(phone: string): string {
    return `user_${this.normalizePhone(phone)}`;
  }
}
