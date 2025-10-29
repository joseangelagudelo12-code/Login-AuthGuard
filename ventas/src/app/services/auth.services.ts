import { Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { delay, Observable, of, switchMap } from 'rxjs';
import { SignJWT, jwtVerify } from 'jose';

export interface LoginI {
  username: string;
  password: string;
}

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  private keyJWT: string = 'llaveSecretaSemilleroQuipux2025*#';
  private secretKey = new TextEncoder().encode(this.keyJWT);
  private isLoggedIn = false;

  constructor(private router: Router) { }

  login(login: LoginI): Observable<string> {
    return of(login).pipe(
      delay(3000),
      switchMap(async (credentials) => {
        const jwt = await new SignJWT({
          user: login.username
        })
          .setProtectedHeader({
            alg: 'HS256'
          })
          .setIssuedAt()
          .setExpirationTime('1h')
          .sign(this.secretKey);

        this.isLoggedIn = true;
        localStorage.setItem('token', jwt);
        return jwt;
      })
    );
  }

  async validateSession(): Promise<boolean> {
    const token = localStorage.getItem('token');

    if (!token) {
      this.isLoggedIn = false;
      return false;
    }

    try {
      await jwtVerify(token, this.secretKey);
      this.isLoggedIn = true;
      return true;
    } catch (error) {
      this.isLoggedIn = false;
      localStorage.removeItem('token');
      return false;
    }
  }
  async getCurrentUser(): Promise<any> {
    const token = localStorage.getItem('token');

    if (!token) return null;

    try {
      const { payload } = await jwtVerify(token, this.secretKey);
      return payload;
    } catch (error) {
      return null;
    }
  }

  isLoggedInSync(): boolean {
    return this.isLoggedIn;
  }

  logout(): void {
    this.isLoggedIn = false;
    localStorage.removeItem('token');
    this.router.navigate(['/login']);
  }
}