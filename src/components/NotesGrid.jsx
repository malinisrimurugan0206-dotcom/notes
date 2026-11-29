import NoteCard from './NoteCard.jsx';

// Lays out a list of notes as a responsive grid of cards
function NotesGrid({ notes, onEdit, onDelete }) {
  return (
    <div className="notes-grid">
      {notes.map((note) => (
        <NoteCard key={note.id} note={note} onEdit={onEdit} onDelete={onDelete} />
      ))}
    </div>
  );
}

export default NotesGrid;
