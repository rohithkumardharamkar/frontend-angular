// import { inject } from '@angular/core';
// import { CanActivateFn, Router } from '@angular/router';

// export const roleGuard: CanActivateFn = (route, state) => {
//   const authService = inject(AuthService);
//   const router = inject(Router);

//   const expectedRoles: string[] = route.data['roles'];

//   const userRole = authService.getUserRole(); // e.g., 'admin', 'user'

//   if (expectedRoles.includes(userRole)) {
//     return true;
//   } else {
//     return router.createUrlTree(['/unauthorized']);
//   }
// };
