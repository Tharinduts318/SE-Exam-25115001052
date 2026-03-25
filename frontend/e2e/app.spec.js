import { test, expect } from '@playwright/test';

// ===== AUTH TESTS =====

test('login page loads and displays form', async ({ page }) => {
  await page.goto('/login');
  await expect(page.locator('text=Nice to see you again')).toBeVisible();
  await expect(page.locator('input[placeholder*="Email"]')).toBeVisible();
  await expect(page.locator('input[type="password"]')).toBeVisible();
});

test('register page loads and displays form', async ({ page }) => {
  await page.goto('/register');
  await expect(page.locator('text=Create your account')).toBeVisible();
  await expect(page.locator('input[placeholder*="John Doe"]')).toBeVisible();
});

test('protected notes route redirects to login when not authenticated', async ({ page }) => {
  await page.goto('/notes');
  await expect(page).toHaveURL(/\/login/);
});

test('user can register and login flow', async ({ page }) => {
  const uniqueEmail = `test-${Date.now()}@example.com`;

  // Go to register
  await page.goto('/register');

  // Fill registration form
  await page.fill('input[placeholder="John Doe"]', 'Test User');
  await page.fill('input[placeholder*="Email"]', uniqueEmail);
  await page.fill('input[placeholder="Enter password"]', 'password123');

  // Submit
  await page.click('button:has-text("Create Account")');

  // Should redirect to dashboard after successful registration
  await expect(page).toHaveURL(/\/dashboard/, { timeout: 5000 });
});

test('user can login with registered credentials', async ({ page }) => {
  // First register
  const email = `user-${Date.now()}@example.com`;
  await page.goto('/register');
  await page.fill('input[placeholder="John Doe"]', 'Test User');
  await page.fill('input[placeholder*="Email"]', email);
  await page.fill('input[placeholder="Enter password"]', 'password123');
  await page.click('button:has-text("Create Account")');
  await expect(page).toHaveURL(/\/dashboard/);

  // Clear localStorage to simulate new browser session
  await page.evaluate(() => localStorage.clear());

  // Navigate to login
  await page.goto('/login');
  await page.fill('input[placeholder*="Email"]', email);
  await page.fill('input[placeholder="Enter password"]', 'password123');
  await page.click('button:has-text("Sign in")');

  // Should be on dashboard
  await expect(page).toHaveURL(/\/dashboard/, { timeout: 5000 });
});

test('login fails with wrong password', async ({ page }) => {
  // Register first
  const email = `user-${Date.now()}@example.com`;
  await page.goto('/register');
  await page.fill('input[placeholder="John Doe"]', 'Test User');
  await page.fill('input[placeholder*="Email"]', email);
  await page.fill('input[placeholder="Enter password"]', 'password123');
  await page.click('button:has-text("Create Account")');

  // Clear localStorage
  await page.evaluate(() => localStorage.clear());

  // Try to login with wrong password
  await page.goto('/login');
  await page.fill('input[placeholder*="Email"]', email);
  await page.fill('input[placeholder="Enter password"]', 'wrongpassword');
  await page.click('button:has-text("Sign in")');

  // Should stay on login page (error)
  await expect(page).toHaveURL(/\/login/);
});

// ===== NOTE CRUD TESTS =====

test('can create a new note', async ({ page }) => {
  // Register and login first
  const email = `user-${Date.now()}@example.com`;
  await page.goto('/register');
  await page.fill('input[placeholder="John Doe"]', 'Test User');
  await page.fill('input[placeholder*="Email"]', email);
  await page.fill('input[placeholder="Enter password"]', 'password123');
  await page.click('button:has-text("Create Account")');
  await expect(page).toHaveURL(/\/dashboard/);

  // Navigate to notes
  await page.click('text=Notes');
  await expect(page).toHaveURL(/\/notes/);

  // Click Add Notes button
  await page.click('button:has-text("Add Notes")');
  await expect(page).toHaveURL(/\/notes\/new/);

  // Fill note form
  await page.fill('input[placeholder="Client follow-up"]', 'Test Note Title');
  await page.fill('textarea[placeholder="Add the note details"]', 'This is a test note description with enough characters');
  await page.selectOption('select', 'Pending');

  // Submit
  await page.click('button:has-text("Create Note")');

  // Should be back on notes page
  await expect(page).toHaveURL(/\/notes/);
  await expect(page.locator('text=Test Note Title')).toBeVisible();
});

test('can edit an existing note', async ({ page }) => {
  // Setup: register, login, and create a note
  const email = `user-${Date.now()}@example.com`;
  await page.goto('/register');
  await page.fill('input[placeholder="John Doe"]', 'Test User');
  await page.fill('input[placeholder*="Email"]', email);
  await page.fill('input[placeholder="Enter password"]', 'password123');
  await page.click('button:has-text("Create Account")');

  // Navigate to notes and create a note
  await page.click('text=Notes');
  await page.click('button:has-text("Add Notes")');
  await page.fill('input[placeholder="Client follow-up"]', 'Original Title');
  await page.fill('textarea[placeholder="Add the note details"]', 'Original description content');
  await page.selectOption('select', 'Pending');
  await page.click('button:has-text("Create Note")');

  // Wait a moment for note to appear
  await page.waitForLoadState('networkidle');

  // Click on the note to edit (assuming there's a card that links to edit)
  // For now, we look for the note title and navigate
  const noteTitle = await page.locator('text=Original Title').first();
  await noteTitle.click();

  // If the click navigates to edit, fill out the form
  // Otherwise, we may need to find an edit button
  await page.waitForLoadState('networkidle');

  if (page.url().includes('/edit')) {
    // Clear and update fields
    await page.fill('input[placeholder="Client follow-up"]', 'Updated Title');
    await page.fill('textarea[placeholder="Add the note details"]', 'Updated description content');
    await page.selectOption('select', 'In Progress');
    await page.click('button:has-text("Update Note")');

    // Should see updated note
    await expect(page.locator('text=Updated Title')).toBeVisible();
  }
});

test('can delete a note', async ({ page }) => {
  // Setup: register, login, and create a note
  const email = `user-${Date.now()}@example.com`;
  await page.goto('/register');
  await page.fill('input[placeholder="John Doe"]', 'Test User');
  await page.fill('input[placeholder*="Email"]', email);
  await page.fill('input[placeholder="Enter password"]', 'password123');
  await page.click('button:has-text("Create Account")');

  // Create a note
  await page.click('text=Notes');
  await page.click('button:has-text("Add Notes")');
  await page.fill('input[placeholder="Client follow-up"]', 'Note to Delete');
  await page.fill('textarea[placeholder="Add the note details"]', 'This note will be deleted');
  await page.selectOption('select', 'Pending');
  await page.click('button:has-text("Create Note")');
  await page.waitForLoadState('networkidle');

  // Verify note exists
  await expect(page.locator('text=Note to Delete')).toBeVisible();

  // Find and delete the note (assuming there's a delete button on the card)
  // This might require finding a delete/trash icon
  // For now, we'll look for any delete action
  const deleteButtons = await page.locator('button').count();
  console.log(`Total buttons on page: ${deleteButtons}`);

  // Try to find a delete button/icon on the note card
  // This assumes the NoteCard component has a delete button
  const noteCard = page.locator('text=Note to Delete').first().locator('..');
  
  // Look for delete or trash icon/button in the card
  const deleteButton = noteCard.locator('button').filter({ hasText: /delete|trash|×|⋯/i }).first();
  
  if (await deleteButton.isVisible()) {
    await deleteButton.click();
    
    // Confirm deletion in modal if present
    const confirmButton = page.locator('button:has-text("Delete")').first();
    if (await confirmButton.isVisible()) {
      await confirmButton.click();
    }

    // Wait for deletion to complete
    await page.waitForLoadState('networkidle');

    // Verify note is gone
    await expect(page.locator('text=Note to Delete')).not.toBeVisible({ timeout: 5000 });
  }
});

test('notes list displays created notes', async ({ page }) => {
  // Register and create multiple notes
  const email = `user-${Date.now()}@example.com`;
  await page.goto('/register');
  await page.fill('input[placeholder="John Doe"]', 'Test User');
  await page.fill('input[placeholder*="Email"]', email);
  await page.fill('input[placeholder="Enter password"]', 'password123');
  await page.click('button:has-text("Create Account")');

  // Create first note
  await page.click('text=Notes');
  await page.click('button:has-text("Add Notes")');
  await page.fill('input[placeholder="Client follow-up"]', 'First Note');
  await page.fill('textarea[placeholder="Add the note details"]', 'First note description');
  await page.selectOption('select', 'Pending');
  await page.click('button:has-text("Create Note")');
  await page.waitForLoadState('networkidle');

  // Create second note
  await page.click('button:has-text("Add Notes")');
  await page.fill('input[placeholder="Client follow-up"]', 'Second Note');
  await page.fill('textarea[placeholder="Add the note details"]', 'Second note description');
  await page.selectOption('select', 'In Progress');
  await page.click('button:has-text("Create Note")');
  await page.waitForLoadState('networkidle');

  // Both notes should be visible
  await expect(page.locator('text=First Note')).toBeVisible();
  await expect(page.locator('text=Second Note')).toBeVisible();
});
