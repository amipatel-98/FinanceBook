import { NgModule } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterModule, Routes } from '@angular/router';
import { SharedModule } from '../../shared/shared.module';
import { InviteMemberModalComponent } from './invite-member-modal/invite-member-modal.component';
import { MembersPage } from './members.page';

const routes: Routes = [{ path: '', component: MembersPage }];

@NgModule({
  imports: [SharedModule, FormsModule, RouterModule.forChild(routes)],
  declarations: [MembersPage, InviteMemberModalComponent]
})
export class MembersPageModule {}
