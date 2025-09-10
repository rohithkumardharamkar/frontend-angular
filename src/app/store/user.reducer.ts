import { createReducer, on } from '@ngrx/store';
import * as UserActions from './user.action';
import { User } from './user.action';

export interface UserState extends Partial<User> {
  error?: any;
}

export const initialState: UserState = {
  user_id: undefined,
  user_name: undefined,
  user_email: undefined,
  user_gender: undefined,
  user_mobile: undefined,
  user_role: undefined,
  user_profile_photo: undefined,
  error: null
};

export const userReducer = createReducer(
  initialState,

  on(UserActions.addUser, (state, { user }) => ({
    ...state,
    ...user,
    error: null
  })),

  on(UserActions.loadUserSuccess, (state, { user }) => ({
    ...state,
    ...user,
    error: null
  })),

  on(UserActions.loadUserFailure, (state, { error }) => ({
    ...state,
    error
  })),

  on(UserActions.logoutUser, () => ({
    ...initialState
  })),
  on(UserActions.updateUserRole, (state, { role }) => ({
  ...state,
  user_role: role,
  error: null
})),

);
