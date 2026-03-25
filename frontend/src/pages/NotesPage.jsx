import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { deleteNoteApi, getNotesApi } from '../api/notes';
import Modal from '../components/Modal';
import NoteCard from '../components/NoteCard';
import AppLayout from '../layout/AppLayout';

const authorPool = ['Floyd Miles', 'Dianne Russell', 'Annette Black', 'Robert Fox', 'Brooklyn Simmons', 'Cameron Williamson', 'Ronald Richards', 'Albert Flores'];

const formatTime = (value) => {
  if (!value) return 'No date';
  const dt = new Date(value);
  if (Number.isNaN(dt.getTime())) return value;
  return dt.toLocaleString('en-US', {
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false
  });
};

export default function NotesPage() {
  const [notes, setNotes] = useState([]);
  const [search, setSearch] = useState('');
  const [selected, setSelected] = useState(null);

  const loadNotes = async () => {
    const data = await getNotesApi();
    setNotes(data.notes);
  };

  useEffect(() => {
    loadNotes();
  }, []);

  const filteredNotes = useMemo(() => notes.filter((note) => {
    const value = `${note.title} ${note.description}`.toLowerCase();
    return value.includes(search.toLowerCase());
  }), [notes, search]);

  const handleDelete = async () => {
    if (!selected) return;
    await deleteNoteApi(selected.id);
    setSelected(null);
    await loadNotes();
  };

  return (
    <AppLayout
      title="Notes"
      subtitle=""
      action={(
        <div className="notes-actions">
          <button type="button" className="notes-outline-btn">Sort By</button>
          <button type="button" className="notes-outline-btn">Filter</button>
          <Link to="/notes/new">
            <button type="button" className="notes-solid-btn">+ Add Notes</button>
          </Link>
        </div>
      )}
    >
      <div className="notes-grid venture-notes-grid">
        {filteredNotes.map((note, idx) => (
          <NoteCard
            key={note.id}
            note={note}
            onDelete={setSelected}
            view={{
              tagA: note.status === 'Pending' ? 'Weekly' : note.status === 'In Progress' ? 'Monthly' : 'Personal',
              tagB: note.status === 'Completed' ? 'Product' : 'Business',
              assignee: authorPool[idx % authorPool.length],
              when: formatTime(note.dueDate || note.createdAt),
              hasImage: Boolean(note.image)
            }}
          />
        ))}
        {!filteredNotes.length ? <div className="panel"><p className="muted-text">No notes found.</p></div> : null}
      </div>
      <Modal
        open={Boolean(selected)}
        title="Delete note"
        description={`Are you sure you want to delete "${selected?.title || ''}"?`}
        onConfirm={handleDelete}
        onClose={() => setSelected(null)}
      />
    </AppLayout>
  );
}
