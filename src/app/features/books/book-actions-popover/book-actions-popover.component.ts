import { Component, Input } from '@angular/core';
import { PopoverController } from '@ionic/angular';

export type BookAction = 'rename' | 'add_members' | 'delete';

@Component({
  selector: 'app-book-actions-popover',
  template: `
    <ion-list lines="none" class="book-actions-menu">
      <ion-item button detail="false" (click)="select('rename')">
        <ion-icon name="create-outline" slot="start"></ion-icon>
        <ion-label>Rename</ion-label>
      </ion-item>
      <ion-item button detail="false" (click)="select('add_members')">
        <ion-icon name="people-outline" slot="start"></ion-icon>
        <ion-label>Add Members</ion-label>
      </ion-item>
      <ion-item button detail="false" (click)="select('delete')">
        <ion-icon name="trash-outline" slot="start" color="danger"></ion-icon>
        <ion-label color="danger">Delete Book</ion-label>
      </ion-item>
    </ion-list>
  `,
  styles: [
    `
      .book-actions-menu {
        margin: 0;
        min-width: 200px;
        padding: 4px 0;
      }
      ion-item {
        --min-height: 44px;
        font-size: 14px;
      }
    `
  ]
})
export class BookActionsPopoverComponent {
  @Input() bookId = '';

  constructor(private popoverCtrl: PopoverController) {}

  select(action: BookAction): void {
    this.popoverCtrl.dismiss(action);
  }
}
