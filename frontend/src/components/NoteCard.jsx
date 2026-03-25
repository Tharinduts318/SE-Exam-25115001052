import { Link } from 'react-router-dom';

export default function NoteCard({ note, onDelete, view }) {
  const shortDescription = note.description?.length > 118 ? `${note.description.slice(0, 118)}...` : note.description;

  const bulletLines = shortDescription
    ? shortDescription.split('.').map((item) => item.trim()).filter(Boolean).slice(0, 2)
    : [];

  return (
    <article className="venture-note-card">
      <div className="venture-note-tags">
        <span className="venture-note-tag venture-note-tag-a">{view?.tagA || 'Weekly'}</span>
        <span className="venture-note-tag venture-note-tag-b">{view?.tagB || 'Business'}</span>
      </div>

      <h3 className="venture-note-title">{note.title}</h3>
      <p className="venture-note-copy">This monthly progress agenda is following this items:</p>

      <ul className="venture-note-list">
        {(bulletLines.length ? bulletLines : ['Introduction to newest product plan']).map((line) => (
          <li key={line}>{line}</li>
        ))}
      </ul>

      {view?.hasImage && note.image ? (
        <img className="venture-note-image" src={note.image} alt={note.title} />
      ) : null}

      <div className="venture-note-footer">
        <div className="venture-note-author-wrap">
          <span className="venture-note-avatar">{(view?.assignee || 'U').slice(0, 1).toUpperCase()}</span>
          <span className="venture-note-author">{view?.assignee || 'Unassigned'}</span>
        </div>
        <div className="venture-note-meta">
          <span className="venture-note-time">{view?.when || 'No date'}</span>
          <div className="venture-note-actions">
            <Link to={`/notes/${note.id}/edit`} className="venture-note-action-link">Edit</Link>
            <button type="button" className="venture-note-action-link venture-delete-link" onClick={() => onDelete(note)}>Delete</button>
          </div>
        </div>
      </div>
    </article>
  );
}
