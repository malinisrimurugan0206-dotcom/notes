import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import NotesGrid from '../components/NotesGrid.jsx';
import EmptyState from '../components/EmptyState.jsx';
import SearchBar from '../components/SearchBar.jsx';
import { PlusIcon } from '../components/Icons.jsx';
import '../styles/AllNotes.css';

const SORT_OPTIONS = {
  newest: { label: 'Newest first', compare: (a, b) => new Date(b.createdAt) - new Date(a.createdAt) },
  oldest: { label: 'Oldest first', compare: (a, b) => new Date(a.createdAt) - new Date(b.createdAt) },
  title: { label: 'Title (A–Z)', compare: (a, b) => a.title.localeCompare(b.title) },
};

function AllNotes({ notes, onCreate, onEdit, onDelete }) {
  // The search text lives in the URL (?q=...), so it survives a refresh and
  // the Quick search on the Home page can send text here.
  const [searchParams, setSearchParams] = useSearchParams();
  const query = searchParams.get('q') ?? '';
  const [sortBy, setSortBy] = useState('newest');

  const handleSearchChange = (text) => {
    if (text) {
      setSearchParams({ q: text }, { replace: true });
    } else {
      setSearchParams({}, { replace: true });
    }
  };

  // Filter by title or description (not case-sensitive), then sort
  const searchText = query.trim().toLowerCase();
  const visibleNotes = notes
    .filter(
      (note) =>
        note.title.toLowerCase().includes(searchText) ||
        note.description.toLowerCase().includes(searchText)
    )
    .sort(SORT_OPTIONS[sortBy].compare);

  return (
    <div className="page all-notes-page">
      <div className="page-header">
        <div>
          <h1>All Notes</h1>
          <p className="page-sub">
            {notes.length === 0
              ? 'You have no notes yet.'
              : `You have ${notes.length} note${notes.length === 1 ? '' : 's'}.`}
          </p>
        </div>
        <button type="button" className="btn btn-primary btn-lg" onClick={onCreate}>
          <PlusIcon />
          Create Note
        </button>
      </div>

      {notes.length > 0 && (
        <div className="toolbar">
          <SearchBar
            value={query}
            onChange={handleSearchChange}
            placeholder="Search by title or description..."
          />
          <label className="sort-select">
            <span>Sort</span>
            <select value={sortBy} onChange={(event) => setSortBy(event.target.value)}>
              {Object.entries(SORT_OPTIONS).map(([value, option]) => (
                <option key={value} value={value}>
                  {option.label}
                </option>
              ))}
            </select>
          </label>
        </div>
      )}

      {searchText && notes.length > 0 && (
        <p className="result-count" aria-live="polite">
          {visibleNotes.length} result{visibleNotes.length === 1 ? '' : 's'} for “{query.trim()}”
        </p>
      )}

      {notes.length === 0 ? (
        <EmptyState
          title="Your notebook is empty"
          message="Start writing down ideas, tasks, and reminders. They'll be saved right here."
          action={{ label: 'Create your first note', onClick: onCreate, icon: <PlusIcon /> }}
        />
      ) : visibleNotes.length === 0 ? (
        <EmptyState
          title="No matching notes"
          message={`Nothing matches “${query.trim()}”. Try a different word.`}
          action={{ label: 'Clear search', onClick: () => handleSearchChange('') }}
        />
      ) : (
        <NotesGrid notes={visibleNotes} onEdit={onEdit} onDelete={onDelete} />
      )}
    </div>
  );
}

export default AllNotes;
