
import { useEffect, useState } from 'react';

const API = (import.meta.env.VITE_API_URL || 'http://localhost:3000').replace(/\/$/, '');

const emptyForm = {
  title: '',
  author: '',
  isbn: '',
  publishedYear: '',
  totalCopies: 1,
  description: '',
  genreId: '',
};

export default function AdminBooksPage() {
  const [books, setBooks] = useState([]);
  const [genres, setGenres] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const token = localStorage.getItem('authToken');

  async function request(url, options = {}) {
    const response = await fetch(`${API}${url}`, {
      ...options,
      headers: {
        Authorization: `Bearer ${token}`,
        ...(options.body ? { 'Content-Type': 'application/json' } : {}),
        ...options.headers,
      },
    });

    const data = await response.json().catch(() => ({}));

    if (!response.ok) {
      throw new Error(
        Array.isArray(data.message)
          ? data.message.join(', ')
          : data.message || 'Something went wrong.'
      );
    }

    return data;
  }

  async function loadData() {
    setLoading(true);
    setError('');

    try {
      const [bookResult, genreResult] = await Promise.all([
        request('/books'),
        request('/genres'),
      ]);

      setBooks(Array.isArray(bookResult) ? bookResult : bookResult.data || []);
      setGenres(Array.isArray(genreResult) ? genreResult : genreResult.data || []);
    } catch (err) {
      setError(err.message || 'Could not load books.');
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadData();
  }, []);

  function handleChange(event) {
    const { name, value } = event.target;
    setForm(current => ({ ...current, [name]: value }));
  }

  function startEditing(book) {
    setEditingId(book.id);
    setForm({
      title: book.title || '',
      author: book.author || '',
      isbn: book.isbn || '',
      publishedYear: book.publishedYear ?? '',
      totalCopies: book.totalCopies ?? 1,
      description: book.description || '',
      genreId: book.genreId || book.genre?.id || '',
    });
    setMessage('');
    setError('');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function cancelEditing() {
    setEditingId(null);
    setForm(emptyForm);
    setError('');
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setSaving(true);
    setError('');
    setMessage('');

    const payload = {
      title: form.title.trim(),
      author: form.author.trim(),
      isbn: form.isbn.trim() || undefined,
      publishedYear: form.publishedYear ? Number(form.publishedYear) : undefined,
      totalCopies: Number(form.totalCopies),
      description: form.description.trim() || undefined,
      genreId: form.genreId,
    };

    try {
      await request(
        editingId ? `/books/${editingId}` : '/books',
        {
          method: editingId ? 'PATCH' : 'POST',
          body: JSON.stringify(payload),
        }
      );

      setMessage(editingId ? 'Book updated successfully.' : 'Book added successfully.');
      setForm(emptyForm);
      setEditingId(null);
      await loadData();
    } catch (err) {
      setError(err.message || 'Could not save the book.');
    } finally {
      setSaving(false);
    }
  }

  async function deleteBook(id) {
    if (!window.confirm('Are you sure you want to delete this book?')) return;

    setError('');
    setMessage('');

    try {
      await request(`/books/${id}`, { method: 'DELETE' });
      setMessage('Book deleted successfully.');
      await loadData();
    } catch (err) {
      setError(err.message || 'Could not delete the book.');
    }
  }

  return (
    <main className="container admin-page">
      <div className="eyebrow dark-eyebrow">LIBRARIAN TOOLS</div>
      <h1>Book management</h1>
      <p>Add, update and manage the library catalogue.</p>

      {error && <p className="form-error">{error}</p>}
      {message && <p className="form-success">{message}</p>}

      <section className="state-card">
        <h2>{editingId ? 'Edit book' : 'Add a new book'}</h2>

        <form onSubmit={handleSubmit}>
          <label>
            Book title
            <input name="title" value={form.title} onChange={handleChange} required />
          </label>

          <label>
            Author
            <input name="author" value={form.author} onChange={handleChange} required />
          </label>

          <label>
            ISBN
            <input name="isbn" value={form.isbn} onChange={handleChange} />
          </label>

          <label>
            Published year
            <input
              name="publishedYear"
              type="number"
              min="0"
              value={form.publishedYear}
              onChange={handleChange}
            />
          </label>

          <label>
            Total copies
            <input
              name="totalCopies"
              type="number"
              min="0"
              value={form.totalCopies}
              onChange={handleChange}
              required
            />
          </label>

          <label>
            Genre
            <select name="genreId" value={form.genreId} onChange={handleChange} required>
              <option value="">Select a genre</option>
              {genres.map(genre => (
                <option key={genre.id} value={genre.id}>{genre.name}</option>
              ))}
            </select>
          </label>

          <label>
            Description
            <textarea
              name="description"
              value={form.description}
              onChange={handleChange}
              rows="3"
            />
          </label>

          <button type="submit" disabled={saving || genres.length === 0}>
            {saving ? 'Saving...' : editingId ? 'Update book' : 'Add book'}
          </button>

          {editingId && (
            <button type="button" onClick={cancelEditing}>
              Cancel
            </button>
          )}

          {genres.length === 0 && (
            <p>No genres available. Add a genre before adding books.</p>
          )}
        </form>
      </section>

      <section>
        <h2>Library catalogue</h2>

        {loading && <p>Loading books...</p>}

        {!loading && books.length === 0 && (
          <div className="state-card">No books found.</div>
        )}

        <div className="admin-list">
          {books.map(book => (
            <article className="admin-card" key={book.id}>
              <h3>{book.title}</h3>
              <p>Author: {book.author}</p>
              <p>Genre: {book.genre?.name || 'Not specified'}</p>
              <p>Total copies: {book.totalCopies}</p>
              <p>ISBN: {book.isbn || 'Not provided'}</p>

              <button type="button" onClick={() => startEditing(book)}>
                Edit
              </button>

              <button type="button" onClick={() => deleteBook(book.id)}>
                Delete
              </button>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
