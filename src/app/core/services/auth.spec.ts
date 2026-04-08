import { TestBed } from '@angular/core/testing';
import { provideFirebaseApp } from '@angular/fire/app';
import { provideAuth } from '@angular/fire/auth';
import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';

import { AuthService } from './auth';

const testFirebaseConfig = {
  apiKey: 'unit-test',
  authDomain: 'unit-test.firebaseapp.com',
  projectId: 'unit-test-storeapp',
  storageBucket: 'unit-test.appspot.com',
  messagingSenderId: '0',
  appId: '1:0:web:unit-test',
};

describe('AuthService', () => {
  let service: AuthService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        provideFirebaseApp(() => initializeApp(testFirebaseConfig)),
        provideAuth(() => getAuth()),
        AuthService,
      ],
    });
    service = TestBed.inject(AuthService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
