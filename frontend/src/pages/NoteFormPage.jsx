import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { createNoteApi, getNoteApi, updateNoteApi } from '../api/notes';
import Button from '../components/Button';
import Input from '../components/Input';
import AppLayout from '../layout/AppLayout';

const initialForm = { title: '', description: '', status: 'Pending', image: '', dueDate: '' };

export default function NoteFormPage({ mode }) {
  const navigate = useNavigate();
  const { id } = useParams();
  const [form, setForm] = useState(initialForm);
  const [error, setError] = useState('');

  useEffect(() => {
    if (mode === 'edit' && id) {
      getNoteApi(id)
        .then(({ note }) => setForm({
          title: note.title,
          description: note.description,
          status: note.status,
          image: note.image || '',
          dueDate: note.dueDate || ''
        }))
        .catch((err) => setError(err.message));
    }
  }, [id, mode]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      setError('');
      if (mode === 'create') {
        await createNoteApi(form);
      } else {
        await updateNoteApi(id, form);
      }
      navigate('/notes');
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <AppLayout
      title={mode === 'create' ? 'Add Note' : 'Edit Note'}
      subtitle="Custom UI screen designed for note creation and editing."
      action={<Link to="/notes"><Button variant="secondary">Back to Notes</Button></Link>}
    >
      <div className="panel" style={{ maxWidth: 760 }}>
        <form className="form-grid" onSubmit={handleSubmit}>
          <Input label="Title" placeholder="Client follow-up" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} />
          <Input label="Description" as="textarea" placeholder="Add the note details" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
          <Input label="Status" as="select" value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value })}>
            <option>Pending</option>
            <option>In Progress</option>
            <option>Completed</option>
          </Input>
          <Input label="Image URL" placeholder="https://example.com/image.jpg" value={form.image} onChange={(e) => setForm({ ...form, image: e.target.value })} />
          <Input label="Due date" type="date" value={form.dueDate} onChange={(e) => setForm({ ...form, dueDate: e.target.value })} />
          {error ? <span className="error-text">{error}</span> : null}
          <div className="actions">
            <Button type="submit">{mode === 'create' ? 'Create Note' : 'Update Note'}</Button>
            <Link to="/notes"><Button type="button" variant="secondary">Cancel</Button></Link>
          </div>
        </form>
      </div>
    </AppLayout>
  );
}
