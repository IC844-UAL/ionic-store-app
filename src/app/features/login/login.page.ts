import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule, FormGroup, FormControl, Validators } from '@angular/forms';
import { IonicModule, ToastController, LoadingController } from '@ionic/angular';
import { AuthService } from '../../core/services/auth';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  templateUrl: './login.page.html',
  styleUrls: ['./login.page.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule, FormsModule, ReactiveFormsModule]
})
export class LoginPage {
  private clearFocus() {
    (document.activeElement as HTMLElement | null)?.blur();
  }

  private authService = inject(AuthService); 
  private toastController = inject(ToastController); 
  private loadingController = inject(LoadingController); 
  private router = inject(Router); 

  loginForm = new FormGroup({
    email: new FormControl('', [Validators.required, Validators.email]), 
    password: new FormControl('', [Validators.required, Validators.minLength(6)]) 
  });

  async login() {
    if (this.loginForm.invalid) {
      this.showErrorMessage('Por favor, completa los campos correctamente.'); // [cite: 261, 263]
      return;
    }

    const loading = await this.loadingController.create({
      message: 'Iniciando sesión...',
      spinner: 'crescent'
    });
    await loading.present(); 

    const { email, password } = this.loginForm.value;

    try {
      await this.authService.login(email!, password!); 
      this.showInfoMessage('Inicio de sesión realizado. Redirigiendo...');
      setTimeout(() => {
        this.clearFocus();
        this.router.navigate(["/products"]); 
      }, 2000);
    } catch (error) {
      this.showErrorMessage(this.getLoginErrorMessage(error));
    } finally {
      await loading.dismiss(); 
    }
  }

  /**
   * Mensajes en español según el código de error de Firebase Auth.
   */
  private getLoginErrorMessage(error: unknown): string {
    const code =
      typeof error === 'object' &&
      error !== null &&
      'code' in error &&
      typeof (error as { code: unknown }).code === 'string'
        ? (error as { code: string }).code
        : '';

    const messages: Record<string, string> = {
      'auth/user-not-found': 'No existe una cuenta con este correo electrónico.',
      'auth/wrong-password': 'La contraseña es incorrecta.',
      'auth/invalid-email': 'El correo electrónico no es válido.',
      'auth/user-disabled': 'Esta cuenta ha sido deshabilitada. Contacta con soporte.',
      'auth/too-many-requests':
        'Demasiados intentos fallidos. Espera unos minutos e inténtalo de nuevo.',
      'auth/network-request-failed':
        'Error de red. Comprueba tu conexión e inténtalo de nuevo.',
      // Firebase unifica a veces credenciales incorrectas en un solo código:
      'auth/invalid-credential': 'Correo o contraseña incorrectos.',
      'auth/invalid-login-credentials': 'Correo o contraseña incorrectos.',
      'auth/operation-not-allowed':
        'Este método de inicio de sesión no está habilitado en el proyecto.',
    };

    if (code && messages[code]) {
      return messages[code];
    }

    return 'No se pudo iniciar sesión. Verifica tus datos e inténtalo de nuevo.';
  }

  async showErrorMessage(message: string) {
    const toast = await this.toastController.create({
      message,
      duration: 3000,
      color: 'danger',
      position: 'bottom'
    });
    toast.present(); 
  }

  async showInfoMessage(message: string) {
    const toast = await this.toastController.create({
      message,
      duration: 2000,
      color: 'success',
      position: 'bottom'
    });
    toast.present(); 
  }
}