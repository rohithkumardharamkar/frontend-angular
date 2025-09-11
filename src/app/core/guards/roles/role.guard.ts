import { inject } from '@angular/core';
import { CanActivateFn, Router, ActivatedRouteSnapshot, RouterStateSnapshot } from '@angular/router';

export const roleGuard: CanActivateFn = (route: ActivatedRouteSnapshot, state: RouterStateSnapshot) => {
  const router = inject(Router);
  const userString = localStorage.getItem('user');
  if (!userString) {
    return router.createUrlTree(['/auth/login']);
  }
  let userRole = '';
  try {
    const userObj = JSON.parse(userString);
    userRole = userObj.user_role; 
  } catch (err) {
    console.error('Error parsing user from localStorage', err);
    localStorage.clear();
    return router.createUrlTree(['/auth/login']);

  }
  const expectedRoles: string[] = route.data['roles'];
  if (expectedRoles.includes(userRole)) {
    return true;
  } else {
        localStorage.clear();

    return router.createUrlTree(['/auth/register']);
  }
};
