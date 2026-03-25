import bcrypt from 'bcryptjs';
import { z } from 'zod';
import { createUser, findUserByEmail, findUserById } from '../models/userModel.js';
import { nowIso } from '../utils/time.js';
import { signToken } from '../utils/jwt.js';

const registerSchema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  password: z.string().min(6)
});

const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(6)
});

export const registerUser = async (payload) => {
  const data = registerSchema.parse(payload);
  const existing = findUserByEmail(data.email);
  if (existing) {
    const error = new Error('Email already exists');
    error.status = 409;
    throw error;
  }

  const timestamp = nowIso();
  const hashedPassword = await bcrypt.hash(data.password, 10);
  const user = createUser({ ...data, password: hashedPassword, createdAt: timestamp, updatedAt: timestamp });
  const token = signToken({ sub: user.id, email: user.email });
  return { user, token };
};

export const loginUser = async (payload) => {
  const data = loginSchema.parse(payload);
  const userWithPassword = findUserByEmail(data.email);
  if (!userWithPassword) {
    const error = new Error('Invalid credentials');
    error.status = 401;
    throw error;
  }

  const valid = await bcrypt.compare(data.password, userWithPassword.password);
  if (!valid) {
    const error = new Error('Invalid credentials');
    error.status = 401;
    throw error;
  }

  const user = findUserById(userWithPassword.id);
  const token = signToken({ sub: user.id, email: user.email });
  return { user, token };
};

export const getProfile = (userId) => findUserById(userId);
