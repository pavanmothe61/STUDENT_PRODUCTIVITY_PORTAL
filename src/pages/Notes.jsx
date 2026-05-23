/*
  ===================================================
  Notes.jsx — Notes Section (Protected)
  ===================================================
  PURPOSE:
  A simple notes app where students can jot down
  quick notes. Supports add and delete operations.
  All notes are saved to localStorage.

  REACT CONCEPTS USED:
  1. useState — notes array, form inputs
  2. useEffect — sync notes to localStorage
  3. Controlled Inputs — textarea and input tied to state
  4. Lists and Keys — rendering notes with .map()
  5. Immutable Updates — spread for add, filter for delete
  6. localStorage + JSON methods
  7. Event Handling — form submit, delete click
  ===================================================
*/

import { useState, useEffect } from 'react';
import './Notes.css';

function Notes() {
  // ---- Notes array state ----
  // Initialize from localStorage (or empty array)
  const [notes, setNotes] = useState(() => {
    const saved = localStorage.getItem('notes');
    return saved ? JSON.parse(saved) : [];
  });

  // ---- Form input states ----
  const [noteTitle, setNoteTitle] = useState('');
  const [noteContent, setNoteContent] = useState('');

  /*
    useEffect: Save notes to localStorage whenever they change
  */
  useEffect(() => {
    localStorage.setItem('notes', JSON.stringify(notes));
  }, [notes]);

  /*
    addNote — Creates a new note and adds it to the array
  */
  const addNote = (e) => {
    e.preventDefault();

    // Don't add empty notes
    if (!noteTitle.trim() || !noteContent.trim()) return;

    const newNote = {
      id: Date.now(),
      title: noteTitle.trim(),
      content: noteContent.trim(),
      createdAt: new Date().toLocaleDateString(),
    };

    // IMMUTABLE UPDATE: create new array with new note at the start
    setNotes([newNote, ...notes]);

    // Clear form
    setNoteTitle('');
    setNoteContent('');
  };

  /*
    deleteNote — Removes a note by filtering it out
  */
  const deleteNote = (noteId) => {
    setNotes(notes.filter(note => note.id !== noteId));
  };

  return (
    <div className="notes-page page">
      <div className="container">
        <h1 className="page-title">📝 My Notes</h1>

        {/* ===== ADD NOTE FORM ===== */}
        <form onSubmit={addNote} className="note-form">
          <input
            type="text"
            placeholder="Note title..."
            value={noteTitle}
            onChange={(e) => setNoteTitle(e.target.value)}
            className="note-title-input"
          />
          <textarea
            placeholder="Write your note here..."
            value={noteContent}
            onChange={(e) => setNoteContent(e.target.value)}
            rows={4}
            className="note-content-input"
          />
          <button type="submit" className="btn-primary">
            + Add Note
          </button>
        </form>

        {/* ===== NOTES LIST ===== */}
        {notes.length === 0 ? (
          <div className="empty-state">
            <span className="empty-icon">🗒️</span>
            <p>No notes yet. Start writing!</p>
          </div>
        ) : (
          <div className="notes-grid">
            {/*
              LISTS AND KEYS:
              .map() converts each note object into a JSX card.
              key={note.id} helps React identify each note uniquely.
            */}
            {notes.map(note => (
              <div key={note.id} className="note-card">
                <div className="note-card-header">
                  <h3 className="note-card-title">{note.title}</h3>
                  <button
                    className="btn-danger"
                    onClick={() => deleteNote(note.id)}
                  >
                    ✕
                  </button>
                </div>
                <p className="note-card-content">{note.content}</p>
                <p className="note-card-date">{note.createdAt}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default Notes;
