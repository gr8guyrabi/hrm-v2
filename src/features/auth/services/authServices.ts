import { prisma } from '@/prisma/client';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';

export interface User {
  id: string;
  name: string;
  email: string;
}

export interface Credentials {
  email: string;
  password: string;
}

export interface LoginResponse {
  success: boolean;
  message: string;
  code: string;
  data: {
    user: User;
    token: string;
  } | null;
}

const JWT_SECRET = process.env.JWT_SECRET || 'supersecret';

export const login = async ({ email, password }: Credentials) => {
  const user = await prisma.user.findUnique({ where: { email } });
  if (!user) {
    return {
      success: false,
      code: 'USER_NOT_FOUND',
      message: 'Username/password do not match',
      data: null,
    };
  }

  const isValid = await bcrypt.compare(password, user.password);
  if (!isValid) {
    return {
      success: false,
      code: 'INVALID_PASSWORD',
      message: 'Username/password do not match',
      data: null,
    };
  }

  const token = jwt.sign({ id: user.id, email: user.email }, JWT_SECRET, {
    expiresIn: '1h',
  });
  return {
    success: true,
    code: 'LOGIN_SUCCESS',
    message: 'Login successful',
    data: { user, token },
  };
};

export const findUserById = async (id: string) => {
  const user = await prisma.user.findUnique({ where: { id } });
  if (user) {
    return user;
  } else {
    throw new Error('User not found');
  }
};
