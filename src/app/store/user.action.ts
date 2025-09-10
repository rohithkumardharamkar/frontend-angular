import { createAction, props } from '@ngrx/store';

export type Gender = 'male' | 'female';
export type Role = 'user' | 'ngo_admin'|'admin';

export interface User {
  user_id: string;
  user_name: string;
  user_email: string;
  user_gender: Gender;
  user_mobile: string;
  user_role: Role;
  user_profile_photo?: Uint8Array | string;
}

export const addUser = createAction(
  '[User] Add User',
  props<{ user: any }>()
);

export const loadUserSuccess = createAction(
  '[User] Load User Success',
  props<{ user: any }>()
);

export const loadUserFailure = createAction(
  '[User] Load User Failure',
  props<{ error: any }>()
);

export const logoutUser = createAction(
  '[User] Logout User'
);

export const updateUserRole = createAction(
  '[User] Update User Role',
  props<{ role: Role }>()
);

