import { render, screen } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import NoteCard from '../components/NoteCard';

test('renders note title and description', () => {
  const note = {
    id: 1,
    title: 'Meeting Notes',
    description: 'Discussed Q2 goals',
    status: 'Pending',
    dueDate: '2026-03-30'
  };

  render(
    <BrowserRouter>
      <NoteCard
        note={note}
        onDelete={() => {}}
        view={{
          tagA: 'Weekly',
          tagB: 'Business',
          assignee: 'John Doe',
          when: 'Mar 30',
          hasImage: false
        }}
      />
    </BrowserRouter>
  );

  expect(screen.getByText('Meeting Notes')).toBeInTheDocument();
  expect(screen.getByText('Discussed Q2 goals')).toBeInTheDocument();
});

test('renders with assignee displayed', () => {
  const note = {
    id: 1,
    title: 'Test',
    description: 'Test note',
    status: 'In Progress'
  };

  render(
    <BrowserRouter>
      <NoteCard
        note={note}
        onDelete={() => {}}
        view={{
          tagA: 'Monthly',
          tagB: 'Product',
          assignee: 'Alice',
          when: 'Mar 30',
          hasImage: false
        }}
      />
    </BrowserRouter>
  );

  expect(screen.getByText('Alice')).toBeInTheDocument();
  expect(screen.getByText('Mar 30')).toBeInTheDocument();
});

test('renders assignee name', () => {
  const note = {
    id: 1,
    title: 'Test',
    description: 'Test note',
    status: 'Completed'
  };

  render(
    <BrowserRouter>
      <NoteCard
        note={note}
        onDelete={() => {}}
        view={{
          tagA: 'Weekly',
          tagB: 'Business',
          assignee: 'Bob Smith',
          when: 'Apr 5',
          hasImage: true
        }}
      />
    </BrowserRouter>
  );

  expect(screen.getByText('Bob Smith')).toBeInTheDocument();
});
