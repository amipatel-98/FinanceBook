import { Component } from '@angular/core';
import { AlertController } from '@ionic/angular';
import { GlobalRole, User } from '../../core/models';
import { AuthService } from '../../core/services/auth.service';

@Component({
  selector: 'app-admin',
  templateUrl: './admin.page.html',
  styleUrls: ['./admin.page.scss']
})
export class AdminPage {
  users: User[] = [];
  showForm = false;
  newUser = { name: '', email: '', password: '', phone: '', globalRole: GlobalRole.Accountant };

  constructor(
    private auth: AuthService,
    private alertCtrl: AlertController
  ) {}

  ionViewWillEnter(): void {
    this.users = this.auth.getAllUsers();
  }

  toggleActive(user: User): void {
    this.auth.updateUser({ ...user, active: !user.active });
    this.users = this.auth.getAllUsers();
  }

  createUser(): void {
    if (!this.newUser.name || !this.newUser.email || !this.newUser.password) return;
    this.auth.createUser({
      ...this.newUser,
      active: true
    });
    this.users = this.auth.getAllUsers();
    this.showForm = false;
    this.newUser = { name: '', email: '', password: '', phone: '', globalRole: GlobalRole.Accountant };
  }
}
