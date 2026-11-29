import { useCallback, useEffect, useState } from 'react';
import { Routes, Route } from 'react-router-dom';

import Navbar from './components/Navbar.jsx';
import Footer from './components/Footer.jsx';
import NoteForm from './components/NoteForm.jsx';
import ConfirmDialog from './components/ConfirmDialog.jsx';
import Toast from './components/Toast.jsx';

import Home from './pages/Home.jsx';
import AllNotes from './pages/AllNotes.jsx';
import About from './pages/About.jsx';
import NotFound from './pages/NotFound.jsx';

import useLocalStorage from './hooks/useLocalStorage.js';
import { createId } from './utils/helpers.js';

function App() {
  // ---------- Saved data (kept in localStorage) ----------
  const [notes, setNotes] = useLocalStorage('notenest-notes', []);
  const [theme, setTheme] = useLocalStorage('notenest-theme', 'light');

  // ---------- Temporary UI state ----------
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [noteBeingEdited, setNoteBeingEdited] = useState(null); // null = creating a new note
  const [noteToDelete, setNoteToDelete] = useState(null);
  const [toast, setToast] = useState(null); // { message, type }

  // Apply the theme to the <html> tag so CSS variables switch colours
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((current) => (current === 'light' ? 'dark' : 'light'));
  };

  const showToast = (message, type = 'success') => {
    setToast({ message, type, id: Date.now() });
  };

  // useCallback keeps the same function between renders,
  // so the toast's 3-second timer is not restarted on every render.
  const hideToast = useCallback(() => setToast(null), []);
  const cancelDelete = useCallback(() => setNoteToDelete(null), []);

  // ---------- Form handlers ----------
  const openCreateForm = () => {
    setNoteBeingEdited(null);
    setIsFormOpen(true);
  };

  const openEditForm = (note) => {
    setNoteBeingEdited(note);
    setIsFormOpen(true);
  };

  const closeForm = () => {
    setIsFormOpen(false);
    setNoteBeingEdited(null);
  };

  const handleSaveNote = (formData) => {
    if (noteBeingEdited) {
      // Update an existing note
      setNotes((current) =>
        current.map((note) =>
          note.id === noteBeingEdited.id
            ? { ...note, ...formData, updatedAt: new Date().toISOString() }
            : note
        )
      );
      showToast('Note updated successfully');
    } else {
      // Add a new note at the top of the list
      const newNote = {
        id: createId(),
        ...formData,
        createdAt: new Date().toISOString(),
        updatedAt: null,
      };
      setNotes((current) => [newNote, ...current]);
      showToast('Note added successfully');
    }
    closeForm();
  };

  // ---------- Delete handlers ----------
  const requestDelete = (note) => setNoteToDelete(note);

  const confirmDelete = () => {
    setNotes((current) => current.filter((note) => note.id !== noteToDelete.id));
    setNoteToDelete(null);
    showToast('Note deleted', 'danger');
  };

  // Props shared by the pages that show notes
  const noteActions = {
    notes,
    onCreate: openCreateForm,
    onEdit: openEditForm,
    onDelete: requestDelete,
  };

  return (
    <div className="app">
      <Navbar theme={theme} onToggleTheme={toggleTheme} onCreate={openCreateForm} />

      <main className="main container">
        <Routes>
          <Route path="/" element={<Home {...noteActions} />} />
          <Route path="/notes" element={<AllNotes {...noteActions} />} />
          <Route path="/about" element={<About />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>

      <Footer />

      {isFormOpen && (
        <NoteForm
          initialNote={noteBeingEdited}
          onSave={handleSaveNote}
          onClose={closeForm}
        />
      )}

      {noteToDelete && (
        <ConfirmDialog
          title="Delete this note?"
          message={`"${noteToDelete.title}" will be permanently removed. This cannot be undone.`}
          confirmLabel="Delete"
          onConfirm={confirmDelete}
          onCancel={cancelDelete}
        />
      )}

      {toast && (
        <Toast
          key={toast.id}
          message={toast.message}
          type={toast.type}
          onClose={hideToast}
        />
      )}
    </div>
  );
}

export default App;
