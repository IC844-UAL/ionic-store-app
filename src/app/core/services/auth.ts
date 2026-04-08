import { Injectable, inject } from '@angular/core';
import { Auth, signInWithEmailAndPassword, signOut } from '@angular/fire/auth'; // [cite: 152, 153]
import { toSignal } from '@angular/core/rxjs-interop';
import { onAuthStateChanged, type User } from 'firebase/auth';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root' 
})
export class AuthService {

  private auth = inject(Auth);

  public user$: Observable<User | null> = new Observable<User | null>((observer) => {
    const unsubscribe = onAuthStateChanged(
      this.auth,
      (currentUser) => observer.next(currentUser),
      (error) => observer.error(error)
    );
    return unsubscribe;
  });

  public currentUser = toSignal(this.user$);

  async login(email: string, password: string) {
    return signInWithEmailAndPassword(this.auth, email, password);
  }

  async logout() {
    return signOut(this.auth);
  }

  getUID() {
    return this.auth.currentUser?.uid;
  }
}