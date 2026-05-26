import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { getRouteParam } from '../../core/utils/route.utils';
import { AlertController, ModalController, ToastController } from '@ionic/angular';
import { BookRole, MemberWithUser } from '../../core/models';
import { BookService } from '../../core/services/book.service';
import { MemberService } from '../../core/services/member.service';
import { PermissionService } from '../../core/services/permission.service';
import { InviteMemberModalComponent } from './invite-member-modal/invite-member-modal.component';

@Component({
  selector: 'app-members',
  templateUrl: './members.page.html',
  styleUrls: ['./members.page.scss']
})
export class MembersPage implements OnInit {
  bookId = '';
  bookName = '';
  members: MemberWithUser[] = [];

  constructor(
    private route: ActivatedRoute,
    private memberService: MemberService,
    private bookService: BookService,
    public permissions: PermissionService,
    private modalCtrl: ModalController,
    private alertCtrl: AlertController,
    private toast: ToastController
  ) {}

  ngOnInit(): void {
    this.bookId = getRouteParam(this.route, 'bookId');
    this.bookName = this.bookService.getBookById(this.bookId)?.name ?? '';
    this.load();
  }

  ionViewWillEnter(): void {
    this.load();
  }

  load(): void {
    this.members = this.memberService.getMembersByBook(this.bookId);
  }

  async openInviteModal(): Promise<void> {
    const modal = await this.modalCtrl.create({
      component: InviteMemberModalComponent,
      componentProps: {
        bookId: this.bookId,
        bookName: this.bookName
      },
      breakpoints: [0, 0.75, 1],
      initialBreakpoint: 0.92
    });
    await modal.present();
    const { data } = await modal.onDidDismiss();
    if (data?.invited) {
      this.load();
    }
  }

  async changeRole(member: MemberWithUser): Promise<void> {
    const bookRoles = [
      { value: BookRole.BookAdmin, label: 'Book Admin' },
      { value: BookRole.DataOperator, label: 'Data Operator' },
      { value: BookRole.Viewer, label: 'Viewer' }
    ];
    const alert = await this.alertCtrl.create({
      header: 'Change Role',
      inputs: bookRoles.map(r => ({
        type: 'radio',
        label: r.label,
        value: r.value,
        checked: member.role === r.value
      })),
      buttons: [
        { text: 'Cancel', role: 'cancel' },
        {
          text: 'Save',
          handler: (role: BookRole) => {
            this.memberService.updateMemberRole(member.id, role);
            this.load();
          }
        }
      ]
    });
    await alert.present();
  }

  async removeMember(member: MemberWithUser): Promise<void> {
    const alert = await this.alertCtrl.create({
      header: 'Remove Member',
      message: `Remove ${member.userName} from this book?`,
      buttons: [
        { text: 'Cancel', role: 'cancel' },
        {
          text: 'Remove',
          role: 'destructive',
          handler: () => {
            this.memberService.removeMember(member.id);
            this.load();
          }
        }
      ]
    });
    await alert.present();
  }

  async resendInvite(member: MemberWithUser): Promise<void> {
    const link = this.memberService.buildInviteLink(member);
    const message = this.memberService.buildShareMessage(this.bookName, link, member.userName);

    if (navigator.share) {
      try {
        await navigator.share({
          title: `Join ${this.bookName} on CashBook`,
          text: message,
          url: link
        });
        return;
      } catch {
        // cancelled
      }
    }

    await navigator.clipboard?.writeText(message);
    await this.showToast('Invite link copied — ask them to sign up on CashBook');
  }

  private async showToast(message: string): Promise<void> {
    const t = await this.toast.create({ message, duration: 2500, position: 'bottom' });
    await t.present();
  }
}
