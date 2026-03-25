import { ZodError } from 'zod';

export const errorHandler = (error, req, res, next) => {
  if (error instanceof ZodError) {
    return res.status(400).json({ message: 'Validation failed', errors: error.flatten() });
  }

  const status = error.status || 500;
  return res.status(status).json({ message: error.message || 'Internal server error' });
};
