export enum UserRole {
    Admin = "ADMIN",
    Editor = "EDITOR",
    Viewer = "VIEWER"
  }
  
  export interface User {
    id: number;
    name: string;
    email: string;
    role: UserRole;
    isActive: boolean;
  }

export type PublicUser = Omit<User, 'email'>;

export type UserUpdate = Partial<User>;