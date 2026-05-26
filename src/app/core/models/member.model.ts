import { BookRole } from './enums';

export interface BookMember {
  id: string;
  bookId: string;
  userId: string;
  role: BookRole;
  invitedAt: string;
  joinedAt?: string;
  inviteToken?: string;
  status: 'active' | 'pending';
  inviteSource?: 'manual' | 'mobile' | 'contacts' | 'existing';
}

export interface MemberWithUser extends BookMember {
  userName: string;
  userEmail: string;
  userPhone?: string;
}
