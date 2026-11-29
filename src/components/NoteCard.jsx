import { useState } from 'react';
import { EditIcon, TrashIcon, ClockIcon } from './Icons.jsx';
import { formatDate } from '../utils/helpers.js';
import '../styles/NoteCard.css';

const PREVIEW_LENGTH = 160; // longer descriptions get a "Show more" button

function NoteCard({ note, onEdit, onDelete }) {
  const [expanded, setExpanded] = useState(false);
  const isLong = note.description.length > PREVIEW_LENGTH;

  return (
    <article className={`note-card note-${note.color || 'indigo'}`}>
      <div className="note-card-top">
        <h3 className="note-title">{note.title}</h3>

        <div className="note-actions">
          <button
            type="button"
            className="note-action edit"
            onClick={() => onEdit(note)}
            aria-label={`Edit note: ${note.title}`}
            title="Edit"
          >
            <EditIcon width={18} height={18} />
          </button>
          <button
            type="button"
            className="note-action delete"
            onClick={() => onDelete(note)}
            aria-label={`Delete note: ${note.title}`}
            title="Delete"
          >
            <TrashIcon width={18} height={18} />
          </button>
        </div>
      </div>

      <p className={expanded ? 'note-description expanded' : 'note-description'}>
        {note.description}
      </p>

      {isLong && (
        <button
          type="button"
          className="show-more"
          onClick={() => setExpanded((value) => !value)}
          aria-expanded={expanded}
        >
          {expanded ? 'Show less' : 'Show more'}
        </button>
      )}

      <footer className="note-meta">
        <ClockIcon width={15} height={15} />
        <time dateTime={note.createdAt}>{formatDate(note.createdAt)}</time>
        {note.updatedAt && (
          <span className="edited-badge" title={`Edited ${formatDate(note.updatedAt)}`}>
            Edited
          </span>
        )}
      </footer>
    </article>
  );
}

export default NoteCard;
