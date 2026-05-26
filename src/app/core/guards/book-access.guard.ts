import { Injectable } from '@angular/core';
import { ActivatedRouteSnapshot, CanActivate, Router, UrlTree } from '@angular/router';
import { PermissionService } from '../services/permission.service';

@Injectable({ providedIn: 'root' })
export class BookAccessGuard implements CanActivate {
  constructor(private permissions: PermissionService, private router: Router) {}

  canActivate(route: ActivatedRouteSnapshot): boolean | UrlTree {
    const bookId = route.paramMap.get('bookId') ?? route.parent?.paramMap.get('bookId');
    if (bookId && this.permissions.canViewBook(bookId)) {
      return true;
    }
    return this.router.createUrlTree(['/tabs/books']);
  }
}
