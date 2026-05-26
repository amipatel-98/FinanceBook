import { NgModule } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterModule, Routes } from '@angular/router';
import { SharedModule } from '../../shared/shared.module';
import { AdminPage } from './admin.page';

const routes: Routes = [{ path: '', component: AdminPage }];

@NgModule({
  imports: [SharedModule, FormsModule, RouterModule.forChild(routes)],
  declarations: [AdminPage]
})
export class AdminPageModule {}
