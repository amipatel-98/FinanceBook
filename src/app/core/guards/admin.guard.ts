import { Injectable } from '@angular/core';
import { CanActivate, Router, UrlTree } from '@angular/router';
import { PermissionService } from '../services/permission.service';

@Injectable({ providedIn: 'root' })
export class AdminGuard implements CanActivate {
  constructor(private permissions: PermissionService, private router: Router) {}

  canActivate(): boolean | UrlTree {
    if (this.permissions.canManageUsers()) {
      return true;
    }
    return this.router.createUrlTree(['/tabs/dashboard']);
  }
}
