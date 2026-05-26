import { NgModule } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterModule, Routes } from '@angular/router';
import { SharedModule } from '../../shared/shared.module';
import { ReportsPage } from './reports.page';

const routes: Routes = [{ path: '', component: ReportsPage }];

@NgModule({
  imports: [SharedModule, FormsModule, RouterModule.forChild(routes)],
  declarations: [ReportsPage]
})
export class ReportsPageModule {}
