import { NgModule } from '@angular/core';
import { PreloadAllModules, RouterModule, Routes } from '@angular/router';
import { AuthGuard } from './core/guards/auth.guard';
import { BookAccessGuard } from './core/guards/book-access.guard';

const routes: Routes = [
  { path: '', redirectTo: 'login', pathMatch: 'full' },
  {
    path: 'login',
    loadChildren: () => import('./features/auth/login/login.module').then(m => m.LoginPageModule)
  },
  {
    path: 'tabs',
    canActivate: [AuthGuard],
    loadChildren: () => import('./features/tabs/tabs.module').then(m => m.TabsPageModule)
  },
  {
    path: 'book/:bookId',
    canActivate: [AuthGuard, BookAccessGuard],
    loadChildren: () => import('./features/book-detail/book-detail.module').then(m => m.BookDetailPageModule)
  },
  {
    path: 'book/:bookId/reports',
    canActivate: [AuthGuard, BookAccessGuard],
    loadChildren: () => import('./features/reports/reports.module').then(m => m.ReportsPageModule)
  },
  {
    path: 'book/:bookId/members',
    canActivate: [AuthGuard, BookAccessGuard],
    loadChildren: () => import('./features/members/members.module').then(m => m.MembersPageModule)
  },
  { path: '**', redirectTo: 'login' }
];

@NgModule({
  imports: [RouterModule.forRoot(routes, { preloadingStrategy: PreloadAllModules })],
  exports: [RouterModule]
})
export class AppRoutingModule {}
