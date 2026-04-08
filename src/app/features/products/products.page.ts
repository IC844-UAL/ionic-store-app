import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule } from '@ionic/angular';
import { Router } from '@angular/router';
import { AuthService } from '../../core/services/auth';
import { ProductService } from '../../core/services/products.service';
import { add, logOutOutline } from 'ionicons/icons';
import { addIcons } from 'ionicons';

@Component({
  selector: 'app-products',
  standalone: true,
  templateUrl: './products.page.html',
  styleUrls: ['./products.page.scss'],
  imports: [IonicModule, CommonModule]
})
export class ProductsPage {
  private clearFocus() {
    (document.activeElement as HTMLElement | null)?.blur();
  }

  // Inject the services to access product data and auth state [cite: 295, 296]
  public productService = inject(ProductService);
  private authService = inject(AuthService);
  private router = inject(Router);

  constructor() {
    addIcons({ add, logOutOutline });
  }

  goToAddProduct() {
    this.clearFocus();
    this.router.navigate(['/add-product']); 
  }

  openProduct(id: string) {
    this.clearFocus();
    this.router.navigate(['/products', id]);
  }

  logout() {
    this.clearFocus();
    this.authService.logout(); 
    this.router.navigate(['/login']); 
  }
}