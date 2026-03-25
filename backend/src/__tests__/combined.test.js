import request from 'supertest';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

// Set up test database once
const __dirname = path.dirname(fileURLToPath(import.meta.url));
const testDbPath = path.join(__dirname, '../../', 'test.sqlite');

process.env.JWT_SECRET = 'test-secret';
process.env.DB_PATH = testDbPath;

// Clean up before tests
[testDbPath, `${testDbPath}-shm`, `${testDbPath}-wal`].forEach(f => {
  try { fs.unlinkSync(f); } catch (e) {}
});

const { default: app } = await import('../app.js');

// ===== HELPER FUNCTIONS =====
const seedUser = async () => {
  const res = await request(app).post('/api/auth/register').send({
    name: 'Ravin',
    email: `ravin-${Date.now()}-${Math.random()}@example.com`,
    password: 'password123'
  });
  return res.body.token;
};

const seedAnotherUser = async () => {
  const res = await request(app).post('/api/auth/register').send({
    name: 'Alice',
    email: `alice-${Date.now()}-${Math.random()}@example.com`,
    password: 'password456'
  });
  return res.body.token;
};

// ===== REGISTER TESTS =====
test('registers a user successfully with valid data', async () => {
  const res = await request(app).post('/api/auth/register').send({
    name: 'John Doe',
    email: `user-${Date.now()}@example.com`,
    password: 'password123'
  });

  expect(res.statusCode).toBe(201);
  expect(res.body.user).toHaveProperty('id');
  expect(res.body.user.email).toBeDefined();
  expect(res.body.token).toBeTruthy();
  expect(res.body.user.password).toBeUndefined();
});

test('register fails with duplicate email', async () => {
  const email = `dup-${Date.now()}@example.com`;
  
  await request(app).post('/api/auth/register').send({
    name: 'User One',
    email,
    password: 'password123'
  });

  const res = await request(app).post('/api/auth/register').send({
    name: 'User Two',
    email,
    password: 'different123'
  });

  expect(res.statusCode).toBe(409);
  expect(res.body.message).toBe('Email already exists');
});

test('register fails with invalid email', async () => {
  const res = await request(app).post('/api/auth/register').send({
    name: 'Test User',
    email: 'invalid-email',
    password: 'password123'
  });

  expect(res.statusCode).toBe(400);
});

test('register fails with short password', async () => {
  const res = await request(app).post('/api/auth/register').send({
    name: 'Test User',
    email: 'test@example.com',
    password: '123'
  });

  expect(res.statusCode).toBe(400);
});

test('register fails with short name', async () => {
  const res = await request(app).post('/api/auth/register').send({
    name: 'A',
    email: `test-${Date.now()}@example.com`,
    password: 'password123'
  });

  expect(res.statusCode).toBe(400);
});

// ===== LOGIN TESTS =====
test('login succeeds with correct credentials', async () => {
  const email = `login-${Date.now()}@example.com`;
  
  await request(app).post('/api/auth/register').send({
    name: 'Login Test',
    email,
    password: 'password123'
  });

  const res = await request(app).post('/api/auth/login').send({
    email,
    password: 'password123'
  });

  expect(res.statusCode).toBe(200);
  expect(res.body.user).toHaveProperty('id');
  expect(res.body.token).toBeTruthy();
});

test('login fails with wrong password', async () => {
  const email = `wrong-pass-${Date.now()}@example.com`;
  
  await request(app).post('/api/auth/register').send({
    name: 'Wrong Pass Test',
    email,
    password: 'password123'
  });

  const res = await request(app).post('/api/auth/login').send({
    email,
    password: 'wrongpassword'
  });

  expect(res.statusCode).toBe(401);
  expect(res.body.message).toBe('Invalid credentials');
});

test('login fails with non-existent email', async () => {
  const res = await request(app).post('/api/auth/login').send({
    email: `nonexist-${Date.now()}@example.com`,
    password: 'password123'
  });

  expect(res.statusCode).toBe(401);
});

test('login is case-insensitive for email', async () => {
  const email = `case-${Date.now()}@example.com`;
  
  await request(app).post('/api/auth/register').send({
    name: 'Case Test',
    email: email.toUpperCase(),
    password: 'password123'
  });

  const res = await request(app).post('/api/auth/login').send({
    email: email.toLowerCase(),
    password: 'password123'
  });

  expect(res.statusCode).toBe(200);
});

// ===== PROFILE TESTS =====
test('profile endpoint returns current user with valid token', async () => {
  const registerRes = await request(app).post('/api/auth/register').send({
    name: 'Profile Test',
    email: `profile-${Date.now()}@example.com`,
    password: 'password123'
  });

  const res = await request(app)
    .get('/api/auth/profile')
    .set('Authorization', `Bearer ${registerRes.body.token}`);

  expect(res.statusCode).toBe(200);
  expect(res.body.user.email).toBeDefined();
});

test('profile endpoint fails without token', async () => {
  const res = await request(app).get('/api/auth/profile');
  expect(res.statusCode).toBe(401);
  expect(res.body.message).toBe('Unauthorized');
});

test('profile endpoint fails with invalid token', async () => {
  const res = await request(app)
    .get('/api/auth/profile')
    .set('Authorization', 'Bearer invalid-token');

  expect(res.statusCode).toBe(401);
});

// ===== NOTE CREATION TESTS =====
test('creates a note for authenticated user', async () => {
  const token = await seedUser();
  
  const res = await request(app)
    .post('/api/notes')
    .set('Authorization', `Bearer ${token}`)
    .send({
      title: `Note-${Date.now()}`,
      description: 'Test note description',
      status: 'Pending'
    });

  expect(res.statusCode).toBe(201);
  expect(res.body.note.title).toBeDefined();
  expect(res.body.note.assignedTo).toBeDefined();
});

test('fails to create note without authentication', async () => {
  const res = await request(app)
    .post('/api/notes')
    .send({
      title: 'No Auth Note',
      description: 'Should fail',
      status: 'Pending'
    });

  expect(res.statusCode).toBe(401);
});

test('fails to create note with invalid data', async () => {
  const token = await seedUser();
  
  const res = await request(app)
    .post('/api/notes')
    .set('Authorization', `Bearer ${token}`)
    .send({
      title: 'A',
      description: 'Too short title',
      status: 'Pending'
    });

  expect(res.statusCode).toBe(400);
});

test('retrieves all notes for authenticated user', async () => {
  const token = await seedUser();

  const res = await request(app)
    .get('/api/notes')
    .set('Authorization', `Bearer ${token}`);

  expect(res.statusCode).toBe(200);
  expect(Array.isArray(res.body.notes)).toBe(true);
});

test('user cannot access notes without authentication', async () => {
  const res = await request(app).get('/api/notes');
  expect(res.statusCode).toBe(401);
});
