import { render, screen, fireEvent } from '@testing-library/react';
import { vi } from 'vitest';
import Button from '../components/Button';

test('renders button with label', () => {
  render(<Button>Save</Button>);
  expect(screen.getByRole('button', { name: 'Save' })).toBeInTheDocument();
});

test('renders with primary variant (default)', () => {
  render(<Button className="test-button">Primary</Button>);
  const button = screen.getByRole('button');
  expect(button).toHaveClass('primary-btn');
});

test('renders with secondary variant', () => {
  render(<Button variant="secondary">Cancel</Button>);
  const button = screen.getByRole('button');
  expect(button).toHaveClass('secondary-btn');
});

test('renders with danger variant', () => {
  render(<Button variant="danger">Delete</Button>);
  const button = screen.getByRole('button');
  expect(button).toHaveClass('danger-btn');
});

test('can be clicked', () => {
  const mockClick = vi.fn();
  render(<Button onClick={mockClick}>Click Me</Button>);
  
  const button = screen.getByRole('button', { name: 'Click Me' });
  fireEvent.click(button);
  
  expect(mockClick).toHaveBeenCalledTimes(1);
});

test('can be disabled', () => {
  render(<Button disabled>Disabled</Button>);
  const button = screen.getByRole('button');
  expect(button).toBeDisabled();
});

test('merges custom CSS classes with variant class', () => {
  render(<Button variant="primary" className="custom-class">Custom</Button>);
  const button = screen.getByRole('button');
  expect(button).toHaveClass('primary-btn');
  expect(button).toHaveClass('custom-class');
});
