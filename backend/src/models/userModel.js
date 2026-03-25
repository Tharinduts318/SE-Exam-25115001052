import db from '../config/db.js';

export const createUser = ({ name, email, password, createdAt, updatedAt }) => {
  const stmt = db.prepare(`INSERT INTO users (name, email, password, createdAt, updatedAt)
                           VALUES (?, ?, ?, ?, ?)`);
  const result = stmt.run(name, email.toLowerCase(), password, createdAt, updatedAt);
  return findUserById(result.lastInsertRowid);
};

export const findUserByEmail = (email) => {
  const stmt = db.prepare('SELECT * FROM users WHERE email = ?');
  return stmt.get(email.toLowerCase());
};

export const findUserById = (id) => {
  const stmt = db.prepare('SELECT id, name, email, createdAt, updatedAt FROM users WHERE id = ?');
  return stmt.get(id);
};
