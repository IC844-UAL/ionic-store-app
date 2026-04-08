import { Component, computed, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { toSignal } from '@angular/core/rxjs-interop';
import { map } from 'rxjs';
import {
  IonicModule,
  AlertController,
  LoadingController,
  ToastController,
} from '@ionic/angular';
import { ProductService } from '../../core/services/products.service';
import { trashOutline } from 'ionicons/icons';
import { addIcons } from 'ionicons';

@Component({
  selector: 'app-product-detail',
  standalone: true,
  templateUrl: './product-detail.page.html',
  styleUrls: ['./product-detail.page.scss'],
  imports: [CommonModule, IonicModule],
})
export class ProductDetailPage {
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private productService = inject(ProductService);
  private alertController = inject(AlertController);
  private loadingController = inject(LoadingController);
  private toastController = inject(ToastController);

  private productId = toSignal(
    this.route.paramMap.pipe(map((p) => p.get('id'))),
    { initialValue: null }
  );

  product = computed(() => {
    const id = this.productId();
    if (!id) return undefined;
    return this.productService.products().find((p) => p.id === id);
  });

  constructor() {
    addIcons({ trashOutline });
  }

  async confirmDelete() {
    const prod = this.product();
    if (!prod) return;

    const alert = await this.alertController.create({
      header: 'Eliminar producto',
      message: `¿Seguro que quieres eliminar "${prod.name}"? Esta acción no se puede deshacer.`,
      buttons: [
        { text: 'Cancelar', role: 'cancel' },
        {
          text: 'Eliminar',
          role: 'destructive',
          cssClass: 'alert-button-delete',
          handler: () => {
            void this.performDelete(prod.id);
          },
        },
      ],
    });
    await alert.present();
  }

  private async performDelete(productId: string) {
    const loading = await this.loadingController.create({
      message: 'Eliminando…',
    });
    await loading.present();

    try {
      await this.productService.deleteProduct(productId);
      const toast = await this.toastController.create({
        message: 'Producto eliminado',
        duration: 2000,
        color: 'success',
        position: 'bottom',
      });
      await toast.present();
      await this.router.navigate(['/products']);
    } catch (err) {
      const toast = await this.toastController.create({
        message: 'No se pudo eliminar el producto',
        duration: 3000,
        color: 'danger',
        position: 'bottom',
      });
      await toast.present();
    } finally {
      await loading.dismiss();
    }
  }

  goBack() {
    void this.router.navigate(['/products']);
  }
}
