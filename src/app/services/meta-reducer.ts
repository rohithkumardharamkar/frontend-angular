import { ActionReducer, MetaReducer } from '@ngrx/store';
import { localStorageSync } from 'ngrx-store-localstorage'; // ✅ Correct package

export function localStorageSyncReducer(reducer: ActionReducer<any>): ActionReducer<any> {
  return localStorageSync({
    keys: ['user'],     
    rehydrate: true     
  })(reducer);
}

export const metaReducers: MetaReducer[] = [localStorageSyncReducer];
