import { prisma } from '../../../prisma/client';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';

export interface User {
  id: number;
  name: string;
  email: string;
  role: string;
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
  try {
    const user = await prisma.user.findUnique({
      where: { email },
      include: { role: true }, // fetch role
    });

    console.log(user);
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
    const roleName = user.role?.name || 'user';
    const userResponse = {
      id: user.id,
      email: user.email,
      roleName: roleName,
      name: user.name,
    };
    // Default to 'user' role if null
    const token = jwt.sign(userResponse, JWT_SECRET, {
      expiresIn: '1h',
    });
    return {
      success: true,
      code: 'LOGIN_SUCCESS',
      message: 'Login successful',
      data: { user: userResponse, token },
    };
  } catch (error) {
    console.error('Database connection/login error:', error);
    return {
      success: false,
      message: 'Could not connect to database. Please try again later.',
    };
  }
};

export const findUserById = async (id: number) => {
  const user = await prisma.user.findUnique({ where: { id } });
  if (user) {
    return JSON.parse(JSON.stringify(user));
  } else {
    throw new Error('User not found');
  }
};
