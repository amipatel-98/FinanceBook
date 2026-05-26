import { Component, Input, OnInit } from '@angular/core';
import { ModalController, ToastController } from '@ionic/angular';
import { DeviceContact } from '../../../core/models/contact.model';
import { BookRole } from '../../../core/models';
import { ContactsService } from '../../../core/services/contacts.service';
import { MemberService } from '../../../core/services/member.service';

type AddMethod = 'manual' | 'mobile' | 'contacts' | 'existing';

@Component({
  selector: 'app-invite-member-modal',
  templateUrl: './invite-member-modal.component.html',
  styleUrls: ['./invite-member-modal.component.scss']
})
export class InviteMemberModalComponent implements OnInit {
  @Input() bookId = '';
  @Input() bookName = '';

  addMethod: AddMethod = 'manual';
  selectedRole: BookRole = BookRole.DataOperator;

  name = '';
  email = '';
  phone = '';
  selectedUserId = '';
  contactSearch = '';
  selectedContact: DeviceContact | null = null;

  contactsPermissionGranted = false;
  deviceContacts: DeviceContact[] = [];
  filteredContacts: DeviceContact[] = [];
  availableUsers: { id: string; name: string; email: string; phone?: string }[] = [];
  inviting = false;

  bookRoles = [
    { value: BookRole.BookAdmin, label: 'Book Admin', desc: 'Full control of this book' },
    { value: BookRole.DataOperator, label: 'Data Operator', desc: 'Add & edit entries' },
    { value: BookRole.Viewer, label: 'Viewer', desc: 'View only' }
  ];

  constructor(
    private modalCtrl: ModalController,
    private memberService: MemberService,
    private contactsService: ContactsService,
    private toast: ToastController
  ) {}

  ngOnInit(): void {
    this.availableUsers = this.memberService.getUsersNotInBook(this.bookId).map(u => ({
      id: u.id,
      name: u.name,
      email: u.email,
      phone: u.phone
    }));
    this.contactsPermissionGranted = this.contactsService.hasPermission();
    if (this.contactsPermissionGranted) {
      this.loadContacts();
    }
  }

  dismiss(invited = false): void {
    this.modalCtrl.dismiss({ invited });
  }

  onMethodChange(): void {
    this.clearSelection();
  }

  async requestContactPermission(): Promise<void> {
    const granted = await this.contactsService.requestPermission();
    this.contactsPermissionGranted = granted;
    if (granted) {
      await this.loadContacts();
      await this.showToast('Contact access granted');
    }
  }

  async loadContacts(): Promise<void> {
    this.deviceContacts = await this.contactsService.loadContacts();
    this.filterContacts();
  }

  filterContacts(): void {
    this.filteredContacts = this.contactsService.searchContacts(this.contactSearch);
  }

  selectContact(contact: DeviceContact): void {
    this.selectedContact = contact;
    this.name = contact.name;
    this.email = contact.email ?? '';
    this.phone = contact.phone ?? '';
  }

  clearContactSelection(): void {
    this.selectedContact = null;
    this.name = '';
    this.email = '';
    this.phone = '';
  }

  onExistingUserChange(): void {
    const user = this.availableUsers.find(u => u.id === this.selectedUserId);
    if (user) {
      this.name = user.name;
      this.email = user.email;
      this.phone = user.phone ?? '';
    }
  }

  canInvite(): boolean {
    if (!this.selectedRole) return false;
    switch (this.addMethod) {
      case 'manual':
        return !!(this.name.trim() && this.email.trim());
      case 'mobile':
        return !!(this.name.trim() && this.phone.trim());
      case 'contacts':
        return !!(this.selectedContact && this.name.trim());
      case 'existing':
        return !!this.selectedUserId;
      default:
        return false;
    }
  }

  async sendInvite(): Promise<void> {
    if (!this.canInvite()) return;

    const email = this.email.trim();
    const phone = this.phone.trim();

    if (this.addMethod === 'existing') {
      const already = this.memberService.getMembersByBook(this.bookId).some(m => m.userId === this.selectedUserId);
      if (already) {
        await this.showToast('This user is already a member of this book', 'warning');
        return;
      }
    } else if (this.memberService.isAlreadyMember(this.bookId, email || undefined, phone || undefined)) {
      await this.showToast('This person is already a member of this book', 'warning');
      return;
    }

    this.inviting = true;
    try {
      const result = this.memberService.inviteMember(
        this.bookId,
        {
          name: this.name.trim(),
          email: email || undefined,
          phone: phone || undefined,
          source: this.addMethod,
          existingUserId: this.addMethod === 'existing' ? this.selectedUserId : undefined
        },
        this.selectedRole
      );

      await this.shareInvite(result.shareMessage, result.inviteLink);
      this.dismiss(true);
    } finally {
      this.inviting = false;
    }
  }

  private async shareInvite(message: string, link: string): Promise<void> {
    const shareData = {
      title: `Join ${this.bookName} on CashBook`,
      text: message,
      url: link
    };

    if (navigator.share) {
      try {
        await navigator.share(shareData);
        return;
      } catch {
        // User cancelled or share failed — fall through to copy
      }
    }

    await navigator.clipboard?.writeText(message);
    await this.showToast('Invite copied! Share it and ask them to sign up on CashBook.');
  }

  private clearSelection(): void {
    this.name = '';
    this.email = '';
    this.phone = '';
    this.selectedUserId = '';
    this.selectedContact = null;
    this.contactSearch = '';
    if (this.contactsPermissionGranted) {
      this.filterContacts();
    }
  }

  private async showToast(message: string, color = 'success'): Promise<void> {
    const t = await this.toast.create({ message, duration: 3000, color, position: 'bottom' });
    await t.present();
  }
}
