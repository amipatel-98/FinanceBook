import { Component } from '@angular/core';
import { PopoverController } from '@ionic/angular';

@Component({
  selector: 'app-entry-actions-popover',
  template: `
    <ion-list lines="none" class="entry-actions-menu">
      <ion-item button detail="false" (click)="select('move')">
        <ion-icon name="swap-horizontal-outline" slot="start"></ion-icon>
        <ion-label>Move to Another Book</ion-label>
      </ion-item>
      <ion-item button detail="false" (click)="select('delete')">
        <ion-icon name="trash-outline" slot="start" color="danger"></ion-icon>
        <ion-label color="danger">Delete Entry</ion-label>
      </ion-item>
    </ion-list>
  `,
  styles: [
    `
      .entry-actions-menu {
        margin: 0;
        min-width: 220px;
        padding: 4px 0;
      }
      ion-item {
        --min-height: 44px;
        font-size: 14px;
      }
    `
  ]
})
export class EntryActionsPopoverComponent {
  constructor(private popoverCtrl: PopoverController) {}

  select(action: 'move' | 'delete'): void {
    this.popoverCtrl.dismiss(action);
  }
}
