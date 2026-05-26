import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { ToastController } from '@ionic/angular';
import { DEMO_CREDENTIALS_HINT } from '../../../core/data/dummy-data';
import { AuthService } from '../../../core/services/auth.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.page.html',
  styleUrls: ['./login.page.scss']
})
export class LoginPage {
  email = '';
  password = '';
  showPassword = false;
  loading = false;
  demoUsers = DEMO_CREDENTIALS_HINT;

  constructor(
    private auth: AuthService,
    private router: Router,
    private toast: ToastController
  ) {
    if (this.auth.isLoggedIn) {
      this.router.navigate(['/tabs/dashboard']);
    }
  }

  async login(): Promise<void> {
    if (!this.email || !this.password) {
      await this.showToast('Please enter email and password', 'warning');
      return;
    }
    this.loading = true;
    const result = this.auth.login(this.email, this.password);
    this.loading = false;
    if (result.success) {
      this.router.navigate(['/tabs/dashboard']);
    } else {
      await this.showToast(result.message ?? 'Login failed', 'danger');
    }
  }

  fillDemo(email: string, password: string): void {
    this.email = email;
    this.password = password;
  }

  private async showToast(message: string, color: string): Promise<void> {
    const t = await this.toast.create({ message, duration: 2500, color, position: 'top' });
    await t.present();
  }
}
