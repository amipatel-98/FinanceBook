import { Component } from '@angular/core';
import { PermissionService } from '../../core/services/permission.service';

@Component({
  selector: 'app-tabs',
  templateUrl: './tabs.page.html',
  styleUrls: ['./tabs.page.scss']
})
export class TabsPage {
  constructor(public permissions: PermissionService) {}
}
