import { SearchIcon, CloseIcon } from './Icons.jsx';
import '../styles/SearchBar.css';

// Controlled search input with a clear (×) button
function SearchBar({ value, onChange, placeholder = 'Search notes...', id }) {
  return (
    <div className="search-bar">
      <SearchIcon className="search-icon" width={18} height={18} />
      <input
        id={id}
        type="search"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        aria-label="Search notes"
      />
      {value && (
        <button
          type="button"
          className="search-clear"
          onClick={() => onChange('')}
          aria-label="Clear search"
        >
          <CloseIcon width={16} height={16} />
        </button>
      )}
    </div>
  );
}

export default SearchBar;
