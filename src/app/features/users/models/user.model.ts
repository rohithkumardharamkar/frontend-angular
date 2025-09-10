export type Gender = 'male' | 'female' | 'other';
export type Role = 'user' | 'admin';

export interface User {
  user_id?: string;
  user_name: string;
  user_email: string;
  user_password: string;
  user_mobile?: string;
  user_gender?: Gender;
  user_role?: Role;
  is_deleted?: boolean;
  user_photo?:string;
  created_at?: string;
  updated_at?: string;
}