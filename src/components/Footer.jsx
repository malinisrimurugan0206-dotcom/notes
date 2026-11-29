function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="container">
        <p>© {year} NoteNest · Built with React &amp; Vite · Your notes are stored only in this browser.</p>
      </div>
    </footer>
  );
}

export default Footer;
