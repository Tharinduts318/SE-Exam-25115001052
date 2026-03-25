import { render, screen } from '@testing-library/react';
import Input from '../components/Input';

test('renders input with label', () => {
  render(<Input label="Email" placeholder="Enter email" />);
  expect(screen.getByText('Email')).toBeInTheDocument();
  expect(screen.getByPlaceholderText('Enter email')).toBeInTheDocument();
});

test('renders textarea when as prop is textarea', () => {
  render(<Input label="Description" as="textarea" placeholder="Enter description" />);
  expect(screen.getByPlaceholderText('Enter description').tagName).toBe('TEXTAREA');
});

test('renders select when as prop is select', () => {
  render(
    <Input label="Status" as="select">
      <option>Active</option>
      <option>Inactive</option>
    </Input>
  );
  expect(screen.getByDisplayValue('Active')).toBeInTheDocument();
});

test('displays error message when provided', () => {
  render(<Input label="Email" error="Email is invalid" />);
  expect(screen.getByText('Email is invalid')).toBeInTheDocument();
});

test('passes through props to input element', () => {
  render(<Input label="Test" placeholder="test" type="email" required />);
  const input = screen.getByPlaceholderText('test');
  expect(input).toHaveAttribute('type', 'email');
  expect(input).toHaveAttribute('required');
});
