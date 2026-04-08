import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule, FormGroup, FormControl, Validators } from '@angular/forms';
import { IonicModule, LoadingController, ToastController } from '@ionic/angular';
import { ProductService } from '../../core/services/products.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-add-product',
  standalone: true,
  templateUrl: './add-product.page.html',
  imports: [IonicModule, CommonModule, FormsModule, ReactiveFormsModule]
})
export class AddProductPage {
  private clearFocus() {
    (document.activeElement as HTMLElement | null)?.blur();
  }

  private productService = inject(ProductService);
  private router = inject(Router);
  private loadingController = inject(LoadingController);
  private toastController = inject(ToastController);

  // Form to capture product details
  productForm = new FormGroup({
    name: new FormControl('', [Validators.required]),
    description: new FormControl('', [Validators.required]),
    imageUrl: new FormControl('', [Validators.required]) // Use a URL for an image
  });

  async addProduct() {
    if (this.productForm.invalid) return;

    const loading = await this.loadingController.create({ message: 'Guardando...' });
    let loadingDismissed = false;
    await loading.present();

    try {
      // We pass the form value (casted to any or Product) to the service
      await this.productService.addProduct(this.productForm.value as any);
      
      const toast = await this.toastController.create({
        message: 'Producto añadido correctamente',
        duration: 2000,
        color: 'success'
      });
      await toast.present();
      this.clearFocus();
      await loading.dismiss();
      loadingDismissed = true;
      await this.router.navigate(['/products']); // Go back to the list
    } catch (error) {
      console.error(error);
      await loading.dismiss();
      loadingDismissed = true;
    } finally {
      if (!loadingDismissed) {
        await loading.dismiss();
      }
    }
  }
}