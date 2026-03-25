import { Router } from 'express';
import { requireAuth } from '../middleware/authMiddleware.js';
import { createNoteForUser, deleteUserNote, getUserNote, getUserNotes, updateUserNote } from '../services/noteService.js';

const router = Router();
router.use(requireAuth);

router.post('/', (req, res, next) => {
  try {
    const note = createNoteForUser(req.user.id, req.body);
    res.status(201).json({ note });
  } catch (error) {
    next(error);
  }
});

router.get('/', (req, res) => {
  const notes = getUserNotes(req.user.id);
  res.json({ notes });
});

router.get('/:id', (req, res, next) => {
  try {
    const note = getUserNote(req.user.id, Number(req.params.id));
    res.json({ note });
  } catch (error) {
    next(error);
  }
});

router.put('/:id', (req, res, next) => {
  try {
    const note = updateUserNote(req.user.id, Number(req.params.id), req.body);
    res.json({ note });
  } catch (error) {
    next(error);
  }
});

router.delete('/:id', (req, res, next) => {
  try {
    const note = deleteUserNote(req.user.id, Number(req.params.id));
    res.json({ note, message: 'Note deleted successfully' });
  } catch (error) {
    next(error);
  }
});

export default router;
