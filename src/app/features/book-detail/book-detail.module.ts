import { NgModule } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterModule, Routes } from '@angular/router';
import { SharedModule } from '../../shared/shared.module';
import { BookDetailPage } from './book-detail.page';
import { AddContactManualModalComponent } from './add-contact-manual-modal/add-contact-manual-modal.component';
import { EntryActionsPopoverComponent } from './entry-actions-popover/entry-actions-popover.component';
import { EntryDetailPage } from './entry-detail/entry-detail.page';
import { EntryFormModalComponent } from './entry-form-modal/entry-form-modal.component';
import { PickDeviceContactModalComponent } from './pick-device-contact-modal/pick-device-contact-modal.component';

const routes: Routes = [
  { path: '', component: BookDetailPage },
  { path: 'entry/:entryId', component: EntryDetailPage }
];

@NgModule({
  imports: [SharedModule, FormsModule, RouterModule.forChild(routes)],
  declarations: [
    BookDetailPage,
    EntryDetailPage,
    EntryFormModalComponent,
    AddContactManualModalComponent,
    PickDeviceContactModalComponent,
    EntryActionsPopoverComponent
  ]
})
export class BookDetailPageModule {}
