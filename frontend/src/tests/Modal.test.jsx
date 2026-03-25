import { render, screen, fireEvent } from '@testing-library/react';
import { vi } from 'vitest';
import Modal from '../components/Modal';

test('does not render when open prop is false', () => {
  const { container } = render(
    <Modal open={false} title="Delete" description="Are you sure?" onConfirm={() => {}} onClose={() => {}} />
  );
  expect(container.firstChild).toBeNull();
});

test('renders title and description when open', () => {
  render(
    <Modal open={true} title="Delete Note" description="This cannot be undone" onConfirm={() => {}} onClose={() => {}} />
  );
  expect(screen.getByText('Delete Note')).toBeInTheDocument();
  expect(screen.getByText('This cannot be undone')).toBeInTheDocument();
});

test('calls onConfirm when Delete button is clicked', () => {
  const mockConfirm = vi.fn();
  render(
    <Modal open={true} title="Delete" description="Confirm?" onConfirm={mockConfirm} onClose={() => {}} />
  );
  
  const deleteButton = screen.getByRole('button', { name: /Delete/i });
  fireEvent.click(deleteButton);
  
  expect(mockConfirm).toHaveBeenCalled();
});

test('calls onClose when Cancel button is clicked', () => {
  const mockClose = vi.fn();
  render(
    <Modal open={true} title="Delete" description="Confirm?" onConfirm={() => {}} onClose={mockClose} />
  );
  
  const cancelButton = screen.getByRole('button', { name: /Cancel/i });
  fireEvent.click(cancelButton);
  
  expect(mockClose).toHaveBeenCalled();
});
