export type Gender = 'male' | 'female';
export type Role = 'user' | 'ngo_admin'|'admin';

export interface User {
  user_id: string;
  user_name: string;
  user_email: string;
  user_gender: Gender;
  user_mobile: string;
  user_role: Role;
  user_profile_photo?: string; 
}
