import { inject, Injectable } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { catchError, map, mergeMap, tap } from 'rxjs/operators';
import { of } from 'rxjs';
import * as UserActions from './user.action';
import { UsersService } from '../services/users.service';

@Injectable()
export class UserEffects {
  private api = inject(UsersService);
  private actions$ = inject(Actions);

  loadUser$ = createEffect(() =>
    this.actions$.pipe(
      ofType(UserActions.addUser),
      tap(action => console.log('User email:', action.user.email)), 
      mergeMap(action =>
        this.api.getUserDetails(action.user.email).pipe(
          map(user => UserActions.loadUserSuccess({ user })),
          catchError(error => of(UserActions.loadUserFailure({ error })))
        )
      )
    )
  );
}