import { Router } from 'express';
import { getProfile, loginUser, registerUser } from '../services/authService.js';
import { requireAuth } from '../middleware/authMiddleware.js';

const router = Router();

router.post('/register', async (req, res, next) => {
  try {
    const result = await registerUser(req.body);
    res.status(201).json(result);
  } catch (error) {
    next(error);
  }
});

router.post('/login', async (req, res, next) => {
  try {
    const result = await loginUser(req.body);
    res.json(result);
  } catch (error) {
    next(error);
  }
});

router.get('/profile', requireAuth, (req, res) => {
  const user = getProfile(req.user.id);
  res.json({ user });
});

export default router;
