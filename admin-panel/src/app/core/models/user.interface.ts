import { Role } from "./role.interface";

export interface User {
  id: number;
  name: string;
  email: string;
  role: Role;
}

export interface createUserDto {
  name?: string | null;
  email?: string | null;
  role?: Role | null;
}
