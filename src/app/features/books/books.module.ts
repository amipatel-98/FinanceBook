import { NgModule } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterModule, Routes } from '@angular/router';
import { SharedModule } from '../../shared/shared.module';
import { BookActionsPopoverComponent } from './book-actions-popover/book-actions-popover.component';
import { BookFormModalComponent } from './book-form-modal/book-form-modal.component';
import { BooksPage } from './books.page';

const routes: Routes = [{ path: '', component: BooksPage }];

@NgModule({
  imports: [SharedModule, FormsModule, RouterModule.forChild(routes)],
  declarations: [BooksPage, BookFormModalComponent, BookActionsPopoverComponent]
})
export class BooksPageModule {}
