import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { AlertController } from '@ionic/angular';
import { AuthService } from '../../core/services/auth.service';
import { PermissionService } from '../../core/services/permission.service';
import { StorageService } from '../../core/services/storage.service';

@Component({
  selector: 'app-profile',
  templateUrl: './profile.page.html',
  styleUrls: ['./profile.page.scss']
})
export class ProfilePage {
  constructor(
    public auth: AuthService,
    public permissions: PermissionService,
    private storage: StorageService,
    private router: Router,
    private alertCtrl: AlertController
  ) {}

  logout(): void {
    this.auth.logout();
    this.router.navigate(['/login']);
  }

  async resetData(): Promise<void> {
    const alert = await this.alertCtrl.create({
      header: 'Reset Demo Data',
      message: 'This will restore all books, entries and members to the original dummy data. Continue?',
      buttons: [
        { text: 'Cancel', role: 'cancel' },
        {
          text: 'Reset',
          role: 'destructive',
          handler: () => {
            this.storage.resetToDummy();
            window.location.reload();
          }
        }
      ]
    });
    await alert.present();
  }

  goToAdmin(): void {
    this.router.navigate(['/tabs/admin']);
  }
}
