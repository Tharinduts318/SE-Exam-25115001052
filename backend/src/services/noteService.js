import { z } from 'zod';
import { createNote, deleteNoteById, findNoteById, findNotesByUserId, updateNoteById } from '../models/noteModel.js';
import { nowIso } from '../utils/time.js';

const noteSchema = z.object({
  title: z.string().min(2),
  description: z.string().min(5),
  status: z.enum(['Pending', 'In Progress', 'Completed']),
  image: z.string().url().optional().or(z.literal('')).or(z.null()),
  dueDate: z.string().optional().or(z.literal('')).or(z.null())
});

export const createNoteForUser = (userId, payload) => {
  const data = noteSchema.parse(payload);
  const timestamp = nowIso();
  return createNote({ ...data, assignedTo: userId, createdAt: timestamp, updatedAt: timestamp });
};

export const getUserNotes = (userId) => findNotesByUserId(userId);

export const getUserNote = (userId, noteId) => {
  const note = findNoteById(noteId, userId);
  if (!note) {
    const error = new Error('Note not found');
    error.status = 404;
    throw error;
  }
  return note;
};

export const updateUserNote = (userId, noteId, payload) => {
  const data = noteSchema.parse(payload);
  const existing = findNoteById(noteId, userId);
  if (!existing) {
    const error = new Error('Note not found');
    error.status = 404;
    throw error;
  }
  return updateNoteById(noteId, userId, { ...data, updatedAt: nowIso() });
};

export const deleteUserNote = (userId, noteId) => {
  const note = deleteNoteById(noteId, userId);
  if (!note) {
    const error = new Error('Note not found');
    error.status = 404;
    throw error;
  }
  return note;
};
