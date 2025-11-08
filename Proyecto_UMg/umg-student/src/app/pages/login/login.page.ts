import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { IonicModule, LoadingController, ToastController } from '@ionic/angular';
import { RouterModule, Router } from '@angular/router';
import { AuthService } from '../../core/services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule, ReactiveFormsModule, IonicModule, RouterModule],
  templateUrl: './login.page.html',
  styleUrls: ['./login.page.scss'],
})
export class LoginPage {
  form = this.fb.group({
    username: ['', [Validators.required, Validators.email]],   // correo
    password: ['', [Validators.required, Validators.minLength(4)]],
  });

  submitting = false;

  constructor(
    private fb: FormBuilder,
    private auth: AuthService,
    private router: Router,
    private loadingCtrl: LoadingController,
    private toastCtrl: ToastController
  ) {}

  async submit() {
    if (this.form.invalid || this.submitting) return;
    this.submitting = true;

    const loading = await this.loadingCtrl.create({ message: 'Ingresando...' });
    await loading.present();

    const v = this.form.value as any;
    const payload = {
      correo: (v.username || '').trim().toLowerCase(),
      contrasena: (v.password || '').trim(),
    };

    this.auth.login(payload).subscribe({
      next: async () => {
        await loading.dismiss();
        this.submitting = false;
        this.router.navigateByUrl('/courses', { replaceUrl: true });
      },
      error: async (err) => {
        await loading.dismiss();
        this.submitting = false;
        console.error('LOGIN ERROR', err?.status, err?.error);
        const msg =
          err?.status === 0
            ? 'Sin conexión con el backend (URL/CORS/HTTP).'
            : (err?.error?.message || 'Usuario/contraseña inválidos');
        const toast = await this.toastCtrl.create({ message: msg, duration: 2800, color: 'danger' });
        await toast.present();
      }
    });
  }
}
