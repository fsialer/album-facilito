export interface User {
  id: string;
  email: string;
  name: string;
  passwordHash: string;
  onboarding: boolean | null;
  createdAt: number;
  onboardingCompletedAt: number | null;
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
