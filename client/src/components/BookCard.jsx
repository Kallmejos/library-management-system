import { Link } from 'react-router-dom';

export default function BookCard({ book }) {
  return (
    <article className="book-card">
      <div className="book-cover" aria-hidden="true"><span className="cover-glyph">✦</span><span className="cover-title">{book.title}</span><span className="cover-author">{book.author}</span></div>
      <div className="book-card-info">
        <div className="book-meta"><span>{book.genre?.name ?? 'Book'}</span>{book.publishedYear && <span>{book.publishedYear}</span>}</div>
        <h3>{book.title}</h3><p className="author-line">by {book.author}</p>
        <p className="stock-line">{Number(book.totalCopies ?? 0)} copies available</p>
        <Link className="details-link" to={`/books/${book.id}`}>View details <span>↗</span></Link>
      </div>
    </article>
  );
}
