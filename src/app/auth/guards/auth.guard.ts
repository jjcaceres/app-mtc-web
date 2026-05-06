import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';

export const authGuard: CanActivateFn = () => {
  const router = inject(Router);
  const username = sessionStorage.getItem('username');
  const password = sessionStorage.getItem('password');

  if (username && password) {
    return true;
  }

  return router.createUrlTree(['/login']);
};
