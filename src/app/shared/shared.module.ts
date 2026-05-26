import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import { IonicModule } from '@ionic/angular';
import { CurrencyInrPipe } from './pipes/currency-inr.pipe';
import { DatetimeDisplayPipe } from './pipes/datetime-display.pipe';
import { TimeAgoPipe } from './pipes/time-ago.pipe';
import { ContactTypeLabelPipe } from './pipes/contact-type-label.pipe';
import { PaymentModeLabelPipe } from './pipes/payment-mode-label.pipe';
import { RoleLabelPipe } from './pipes/role-label.pipe';
import { StatCardComponent } from './components/stat-card/stat-card.component';
import { EmptyStateComponent } from './components/empty-state/empty-state.component';
import {
  AttachmentListComponent,
  AttachmentPreviewModalComponent
} from './components/attachment-list/attachment-list.component';

@NgModule({
  declarations: [
    CurrencyInrPipe,
    RoleLabelPipe,
    PaymentModeLabelPipe,
    DatetimeDisplayPipe,
    TimeAgoPipe,
    ContactTypeLabelPipe,
    StatCardComponent,
    EmptyStateComponent,
    AttachmentListComponent,
    AttachmentPreviewModalComponent
  ],
  imports: [CommonModule, IonicModule],
  exports: [
    CommonModule,
    IonicModule,
    CurrencyInrPipe,
    RoleLabelPipe,
    PaymentModeLabelPipe,
    DatetimeDisplayPipe,
    TimeAgoPipe,
    ContactTypeLabelPipe,
    StatCardComponent,
    EmptyStateComponent,
    AttachmentListComponent
  ]
})
export class SharedModule {}
