export interface DeviceContact {
  id: string;
  name: string;
  email?: string;
  phone?: string;
}

export type InviteSource = 'manual' | 'mobile' | 'contacts' | 'existing';

export interface InviteMemberDetails {
  name: string;
  email?: string;
  phone?: string;
  source: InviteSource;
  existingUserId?: string;
}

import { BookMember } from './member.model';

export interface InviteMemberResult {
  member: BookMember;
  inviteLink: string;
  userName: string;
  userEmail: string;
  userPhone?: string;
  shareMessage: string;
}
