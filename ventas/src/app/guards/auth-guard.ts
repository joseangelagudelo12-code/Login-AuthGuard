import { inject } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../services/auth.services';
import { CanActivateFn } from '@angular/router';

export const authGuard: CanActivateFn = async (route, state) => {
  const authService = inject(AuthService);
  const router = inject(Router);

  const isValid = await authService.validateSession();

  if (isValid) {
    return true;
  } else {
    alert('No tienes acceso. Por favor inicia sesión.');
    router.navigate(['/login']);
    return false;
  }
};
