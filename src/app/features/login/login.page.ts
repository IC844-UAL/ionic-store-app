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
      this.showErrorMessage('Error en la autenticación: ' + (error as any).message); 
    } finally {
      await loading.dismiss(); 
    }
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