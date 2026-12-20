export interface User {
  id: string;
  email: string;
  name: string;
  passwordHash: string;
}

export interface CreateUserDto {
  email: string;
  name: string;
  password: string;
}

export interface LoginDto {
  email: string;
  password: string;
}
