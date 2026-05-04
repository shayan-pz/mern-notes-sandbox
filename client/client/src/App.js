import React, { useEffect, useState } from 'react';

function App() {
  // ---------------------------
  // State
  // ---------------------------
  const [notes, setNotes] = useState([]);        // Always start as an array
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [error, setError] = useState(null);      // For UI error messages
  const [loading, setLoading] = useState(true);  // For loading state

  // ---------------------------
  // Fetch notes from backend
  // ---------------------------
  const fetchNotes = async () => {
    try {
      setLoading(true);
      setError(null);

      const response = await fetch('http://localhost:5000/notes');
      const data = await response.json();

      // ✅ IMPORTANT GUARD
      if (Array.isArray(data)) {
        setNotes(data);
      } else {
        console.error('Unexpected response:', data);
        setNotes([]);
        setError('Failed to load notes.');
      }
    } catch (err) {
      console.error('Fetch error:', err);
      setNotes([]);
      setError('Backend is not reachable.');
    } finally {
      setLoading(false);
    }
  };

  // ---------------------------
  // Run once on page load
  // ---------------------------
  useEffect(() => {
    fetchNotes();
  }, []);

  // ---------------------------
  // Submit new note
  // ---------------------------
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!title || !content) {
      setError('Title and content are required.');
      return;
    }

    try {
      setError(null);

      const response = await fetch('http://localhost:5000/notes', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ title, content }),
      });

      const data = await response.json();

      if (data && data._id) {
        fetchNotes(); // Refresh notes after adding
        setTitle('');
        setContent('');
      } else {
        setError('Failed to save note.');
      }
    } catch (err) {
      console.error('Create note error:', err);
      setError('Failed to save note.');
    }
  };

  // ---------------------------
  // Delete a note
  // ---------------------------
  const handleDelete = async (id) => {
    try {
      await fetch(`http://localhost:5000/notes/${id}`, {
        method: 'DELETE',
      });

      fetchNotes(); // Refresh notes after delete
    } catch (err) {
      console.error('Delete error:', err);
      setError('Failed to delete note.');
    }
  };

  // ---------------------------
  // Render
  // ---------------------------
  return (
    <div style={{ padding: '2rem', maxWidth: '600px', margin: '0 auto' }}>
      <h1>📝 Notes App</h1>

      {/* Error Message */}
      {error && (
        <p style={{ color: 'red', marginBottom: '1rem' }}>
          ⚠️ {error}
        </p>
      )}

      {/* Form */}
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          style={{ width: '100%', marginBottom: '0.5rem' }}
        />

        <textarea
          placeholder="Content"
          value={content}
          onChange={(e) => setContent(e.target.value)}
          style={{ width: '100%', marginBottom: '0.5rem' }}
        />

        <button type="submit">Add Note</button>
      </form>

      <hr />

      {/* Loading */}
      {loading && <p>Loading notes...</p>}

      {/* Notes List (SAFE MAP) */}
      {!loading && Array.isArray(notes) && notes.length === 0 && (
        <p>No notes found.</p>
      )}

      {!loading && Array.isArray(notes) && notes.map((note) => (
        <div key={note._id} style={{ marginBottom: '1rem' }}>
          <h3>{note.title}</h3>
          <p>{note.content}</p>
          <button onClick={() => handleDelete(note._id)}>
            Delete
          </button>
        </div>
      ))}
    </div>
  );
}

export default App;
