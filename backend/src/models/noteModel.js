import db from '../config/db.js';

export const createNote = ({ title, description, status, image, dueDate, assignedTo, createdAt, updatedAt }) => {
  const stmt = db.prepare(`INSERT INTO notes (title, description, status, image, dueDate, assignedTo, createdAt, updatedAt)
                           VALUES (?, ?, ?, ?, ?, ?, ?, ?)`);
  const result = stmt.run(title, description, status, image || null, dueDate || null, assignedTo, createdAt, updatedAt);
  return findNoteById(result.lastInsertRowid, assignedTo);
};

export const findNotesByUserId = (userId) => {
  const stmt = db.prepare('SELECT * FROM notes WHERE assignedTo = ? ORDER BY datetime(createdAt) DESC');
  return stmt.all(userId);
};

export const findNoteById = (id, userId) => {
  const stmt = db.prepare('SELECT * FROM notes WHERE id = ? AND assignedTo = ?');
  return stmt.get(id, userId);
};

export const updateNoteById = (id, userId, payload) => {
  const stmt = db.prepare(`UPDATE notes
                           SET title = ?, description = ?, status = ?, image = ?, dueDate = ?, updatedAt = ?
                           WHERE id = ? AND assignedTo = ?`);
  stmt.run(payload.title, payload.description, payload.status, payload.image || null, payload.dueDate || null, payload.updatedAt, id, userId);
  return findNoteById(id, userId);
};

export const deleteNoteById = (id, userId) => {
  const existing = findNoteById(id, userId);
  if (!existing) return null;
  const stmt = db.prepare('DELETE FROM notes WHERE id = ? AND assignedTo = ?');
  stmt.run(id, userId);
  return existing;
};
