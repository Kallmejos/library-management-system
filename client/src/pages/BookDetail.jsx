import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { useReadingList } from '../context/ReadingListContext.jsx';

const API_URL = (import.meta.env.VITE_API_URL || 'http://localhost:3000').replace(/\/$/, '');

export default function BookDetail() {
  const { readingList, addBook, removeBook } = useReadingList();
  const { id } = useParams();
  const [book, setBook] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  useEffect(() => {
    const controller = new AbortController();
    async function loadBook() {
      setLoading(true); setError('');
      try {
        const response = await fetch(`${API_URL}/books/${id}`, { signal: controller.signal });
        if (!response.ok) throw new Error(response.status === 404 ? 'Book not found.' : `Request failed (${response.status})`);
        setBook(await response.json());
      } catch (err) { if (err.name !== 'AbortError') setError(err.message); }
      finally { if (!controller.signal.aborted) setLoading(false); }
    }
    loadBook(); return () => controller.abort();
  }, [id]);
  if (loading) return <main className="container detail-wrap"><div className="state-card"><div className="spinner"/><p>Loading book details…</p></div></main>;
  if (error) return <main className="container detail-wrap"><div className="state-card"><h2>Unable to open book</h2><p>{error}</p><Link to="/">Back to library</Link></div></main>;
  return (
    <main className="container detail-wrap">
      <Link to="/" className="back-link">← Back to collection</Link>
      <div className="detail-layout">
        <div className="detail-cover book-cover"><span className="cover-glyph">✦</span><span className="cover-title">{book.title}</span><span className="cover-author">{book.author}</span></div>
        <div className="detail-content"><div className="eyebrow dark-eyebrow">BOOK DETAILS</div><h1>{book.title}</h1><p className="detail-author">Written by <strong>{book.author}</strong></p>
          <div className="detail-tags"><span>{book.genre?.name ?? 'Uncategorized'}</span>{book.publishedYear && <span>Published {book.publishedYear}</span>}</div>
          <p className="detail-description">{book.description || 'No description has been added for this title yet.'}</p>
          <div className="availability"><span className="availability-dot"/><div><strong>{book.totalCopies ?? 0} copies</strong><small>Available in the library collection</small></div></div>
          {book.isbn && <p className="isbn"><strong>ISBN</strong> {book.isbn}</p>}
          <button className="secondary-button list-toggle" onClick={() => readingList.some(item => item.id === book.id) ? removeBook(book.id) : addBook(book)}>{readingList.some(item => item.id === book.id) ? 'Remove from reading list' : 'Add to reading list'}</button>
        </div>
      </div>
    </main>
  );
}
