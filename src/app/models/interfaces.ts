export interface LoginDto {
  email: string;
  password: string;
}

export interface RegisterDto {
  name: string;
  lastName: string;
  age: number;
  gender: string;
  phone: string;
  email: string;
  password: string;
  roleId?: string;
}

export interface AuthResponse {
  access_token: string;
  user: AuthUser;
}

export interface AuthUser {
  id: string;
  email: string;
  role: string | null;
  permissions: string[];
}

export interface User {
  id: string;
  name: string;
  lastName: string;
  age: number;
  gender: string;
  phone: string;
  email: string;
  roleId: string;
  role: Role;
  createdAt: string;
  updatedAt: string;
}

export interface Role {
  id: string;
  name: string;
  description: string;
  permissions: string[];
  createdAt: string;
  updatedAt: string;
}

export interface CreateRoleDto {
  name: string;
  description?: string;
  permissions?: string[];
}

export interface Account {
  id: string;
  name: string;
  type: 'BANK' | 'CASH' | 'CREDIT_CARD';
  balance: number;
  createdAt: string;
  updatedAt: string;
}

export interface CreateAccountDto {
  name: string;
  type: 'BANK' | 'CASH' | 'CREDIT_CARD';
  balance?: number;
}

export interface Category {
  id: string;
  name: string;
  type: 'INCOME' | 'EXPENSE';
  createdAt: string;
  updatedAt: string;
}

export interface CreateCategoryDto {
  name: string;
  type: 'INCOME' | 'EXPENSE';
}

export interface Transaction {
  id: string;
  amount: number;
  type: string;
  description: string;
  date: string;
  category: Category | null;
  account: Account | null;
  createdAt: string;
  updatedAt: string;
}

export interface CreateTransactionDto {
  amount: number;
  type: string;
  description: string;
  date: string;
  categoryId?: string;
  accountId?: string;
}
