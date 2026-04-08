import { Injectable, inject } from '@angular/core';
import {
  Firestore,
  collection,
  query,
  where,
  addDoc,
  collectionData,
  doc,
  deleteDoc,
} from '@angular/fire/firestore';
import { toSignal } from '@angular/core/rxjs-interop'; 
import { AuthService } from './auth';
import { Product } from '../models/product.model'; 
import { switchMap, of, Observable } from 'rxjs'; 

@Injectable({
  providedIn: 'root' 
})
export class ProductService {
  private authService = inject(AuthService); 
  private firestore = inject(Firestore);

  private productsCollection = collection(this.firestore, 'products'); 

  private products$ = this.authService.user$.pipe(
    switchMap(user => {
      if (user) {
        const q = query(
          this.productsCollection, 
          where('userId', '==', user.uid)
        );
        return collectionData(q, { idField: 'id' }) as Observable<Product[]>;
      } else {
        return of([] as Product[]);
      }
    })
  );

  public products = toSignal(this.products$, { initialValue: [] });

  async addProduct(product: Product) {
    const uid = this.authService.getUID(); 
    
    if (!uid) throw new Error('No hay usuario autenticado'); 

    return addDoc(this.productsCollection, {
      ...product,
      userId: uid
    });
  }

  async deleteProduct(productId: string): Promise<void> {
    const uid = this.authService.getUID();
    if (!uid) throw new Error('No hay usuario autenticado');
    await deleteDoc(doc(this.firestore, 'products', productId));
  }
}