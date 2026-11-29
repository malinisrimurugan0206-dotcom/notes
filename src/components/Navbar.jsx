import { useState } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { PlusIcon, SunIcon, MoonIcon, MenuIcon, CloseIcon } from './Icons.jsx';
import logo from '../assets/logo.svg';
import '../styles/Navbar.css';

function Navbar({ theme, onToggleTheme, onCreate }) {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  // NavLink gives us "isActive" so we can highlight the current page
  const linkClass = ({ isActive }) => (isActive ? 'nav-link active' : 'nav-link');

  return (
    <header className="navbar">
      <div className="container navbar-inner">
        <Link to="/" className="brand" onClick={closeMenu}>
          <img src={logo} alt="" width="34" height="34" />
          <span>NoteNest</span>
        </Link>

        <nav className={menuOpen ? 'nav-links open' : 'nav-links'}>
          <NavLink to="/" end className={linkClass} onClick={closeMenu}>
            Home
          </NavLink>
          <NavLink to="/notes" className={linkClass} onClick={closeMenu}>
            All Notes
          </NavLink>
          <NavLink to="/about" className={linkClass} onClick={closeMenu}>
            About
          </NavLink>
        </nav>

        <div className="nav-actions">
          <button
            type="button"
            className="icon-btn"
            onClick={onToggleTheme}
            aria-label={theme === 'light' ? 'Switch to dark mode' : 'Switch to light mode'}
            title={theme === 'light' ? 'Dark mode' : 'Light mode'}
          >
            {theme === 'light' ? <MoonIcon /> : <SunIcon />}
          </button>

          <button
            type="button"
            className="btn btn-primary nav-create"
            onClick={() => {
              closeMenu();
              onCreate();
            }}
          >
            <PlusIcon width={18} height={18} />
            <span>New Note</span>
          </button>

          <button
            type="button"
            className="icon-btn menu-toggle"
            onClick={() => setMenuOpen((open) => !open)}
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
          >
            {menuOpen ? <CloseIcon /> : <MenuIcon />}
          </button>
        </div>
      </div>
    </header>
  );
}

export default Navbar;
