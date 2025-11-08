import { Component } from '@angular/core';
import { IonicModule, Platform, ToastController } from '@ionic/angular';
import { RouterModule } from '@angular/router';
import { AuthService } from './core/services/auth.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [IonicModule, RouterModule],
  templateUrl: 'app.component.html',
  styleUrls: ['app.component.scss'],
})
export class AppComponent {
  constructor(
    private platform: Platform,
    private toastCtrl: ToastController,
    public auth: AuthService
  ) {
    this.initializeApp();
  }

  async initializeApp() {
    if (this.platform.is('capacitor')) {
      console.log('App running on device - push notifications disabled for now');

    }
  }
}
