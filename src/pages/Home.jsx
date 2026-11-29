import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import NotesGrid from '../components/NotesGrid.jsx';
import EmptyState from '../components/EmptyState.jsx';
import SearchBar from '../components/SearchBar.jsx';
import { PlusIcon, NoteIcon, CalendarIcon, EditIcon } from '../components/Icons.jsx';
import { isToday, formatDate } from '../utils/helpers.js';
import '../styles/Home.css';

const RECENT_COUNT = 3;

function Home({ notes, onCreate, onEdit, onDelete }) {
  const navigate = useNavigate();
  const [quickSearch, setQuickSearch] = useState('');

  // ----- Dashboard numbers -----
  const totalNotes = notes.length;
  const createdToday = notes.filter((note) => isToday(note.createdAt)).length;
  const editedNotes = notes.filter((note) => note.updatedAt).length;

  // Most recently created or edited notes first
  const lastActivity = (note) => note.updatedAt || note.createdAt;
  const recentNotes = [...notes]
    .sort((a, b) => new Date(lastActivity(b)) - new Date(lastActivity(a)))
    .slice(0, RECENT_COUNT);

  const lastUpdated = recentNotes.length > 0 ? formatDate(lastActivity(recentNotes[0])) : '—';

  // Send the search text to the All Notes page through the URL (?q=...)
  const handleQuickSearch = (event) => {
    event.preventDefault();
    const query = quickSearch.trim();
    navigate(query ? `/notes?q=${encodeURIComponent(query)}` : '/notes');
  };

  const stats = [
    { label: 'Total notes', value: totalNotes, icon: <NoteIcon />, tone: 'indigo' },
    { label: 'Created today', value: createdToday, icon: <CalendarIcon />, tone: 'emerald' },
    { label: 'Edited notes', value: editedNotes, icon: <EditIcon />, tone: 'amber' },
  ];

  return (
    <div className="page home-page">
      {/* ----- Hero ----- */}
      <section className="hero">
        <div className="hero-text">
          <p className="eyebrow">Your personal notes dashboard</p>
          <h1>Capture ideas before they slip away.</h1>
          <p className="hero-sub">
            Create, edit, search and organise your notes in one clean place. Everything is saved
            automatically in your browser.
          </p>
          <div className="hero-actions">
            <button type="button" className="btn btn-primary btn-lg" onClick={onCreate}>
              <PlusIcon />
              Create Note
            </button>
            <Link to="/notes" className="btn btn-ghost btn-lg">
              View all notes
            </Link>
          </div>
        </div>

        <form className="hero-search" onSubmit={handleQuickSearch}>
          <label htmlFor="quick-search" className="hero-search-label">
            Quick search
          </label>
          <SearchBar
            id="quick-search"
            value={quickSearch}
            onChange={setQuickSearch}
            placeholder="Search by title or description..."
          />
          <button type="submit" className="btn btn-primary">
            Search
          </button>
        </form>
      </section>

      {/* ----- Stats ----- */}
      <section className="stats" aria-label="Notes summary">
        {stats.map((stat) => (
          <div key={stat.label} className={`stat-card tone-${stat.tone}`}>
            <span className="stat-icon">{stat.icon}</span>
            <div>
              <p className="stat-value">{stat.value}</p>
              <p className="stat-label">{stat.label}</p>
            </div>
          </div>
        ))}
        <div className="stat-card tone-sky">
          <span className="stat-icon">
            <CalendarIcon />
          </span>
          <div>
            <p className="stat-value stat-value-sm">{lastUpdated}</p>
            <p className="stat-label">Last activity</p>
          </div>
        </div>
      </section>

      {/* ----- Recent notes ----- */}
      <section className="recent">
        <div className="section-header">
          <h2>Recent notes</h2>
          {totalNotes > RECENT_COUNT && (
            <Link to="/notes" className="text-link">
              See all {totalNotes} notes →
            </Link>
          )}
        </div>

        {recentNotes.length > 0 ? (
          <NotesGrid notes={recentNotes} onEdit={onEdit} onDelete={onDelete} />
        ) : (
          <EmptyState
            title="No notes yet"
            message="Your notes will show up here. Create your first one to get started!"
            action={{ label: 'Create your first note', onClick: onCreate, icon: <PlusIcon /> }}
          />
        )}
      </section>
    </div>
  );
}

export default Home;
