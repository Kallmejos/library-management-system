import { useEffect, useState } from 'react';
import BookCard from './BookCard.jsx';

const API_URL = (import.meta.env.VITE_API_URL || 'http://localhost:3000').replace(/\/$/, '');

export default function BookGrid({ genreId = '', search = '', sortBy = 'title' }) {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  useEffect(() => {
    const controller = new AbortController();
    async function loadBooks() {
      setLoading(true); setError('');
      const params = new URLSearchParams();
      if (genreId) params.set('genreId', genreId);
      if (search) params.set('search', search);
      params.set('page', '1'); params.set('limit', '24');
      try {
        const response = await fetch(`${API_URL}/books?${params.toString()}`, { signal: controller.signal });
        if (!response.ok) throw new Error(`Request failed (${response.status})`);
        const result = await response.json();
        setBooks(Array.isArray(result) ? result : (result.data ?? []));
      } catch (err) {
        if (err.name !== 'AbortError') setError(err.message || 'Could not load books.');
      } finally { if (!controller.signal.aborted) setLoading(false); }
    }
    loadBooks();
    return () => controller.abort();
  }, [genreId, search]);
  if (loading) return <div className="book-grid skeleton-grid" aria-label="Loading books">{Array.from({ length: 8 }, (_, index) => <div className="book-card skeleton-card" key={index} aria-hidden="true"><div className="skeleton-cover"/><div className="skeleton-info"><div className="skeleton-line wide"/><div className="skeleton-line"/><div className="skeleton-line short"/></div></div>)}</div>;
  if (error) return <div className="state-card error-state"><h3>Library unavailable</h3><p>{error}. Check the API and try again.</p></div>;
  if (!books.length) return <div className="state-card"><span className="empty-icon">⌕</span><h3>No books found</h3><p>Try another search or remove the genre filter.</p></div>;
  const sortedBooks = [...books].sort((a, b) => String(a[sortBy] || '').localeCompare(String(b[sortBy] || ''), undefined, { sensitivity: 'base' }));
  return <div className="book-grid">{sortedBooks.map((book) => <BookCard key={book.id} book={book} />)}</div>;
}
