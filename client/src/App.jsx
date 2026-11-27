import { Routes, Route, Link } from 'react-router-dom';
import HomePage from './pages/HomePage.jsx';
import BookDetail from './pages/BookDetail.jsx';

export default function App() {
  return (
    <div className="app-shell">
      <header className="site-header">
        <Link className="brand" to="/" aria-label="Book Haven home"><span className="brand-mark">B</span> Book Haven</Link>
        <nav><Link to="/">Browse library</Link></nav>
      </header>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/books/:id" element={<BookDetail />} />
        <Route path="*" element={<main className="container"><div className="state-card"><h2>Page not found</h2><Link to="/">Back to library</Link></div></main>} />
      </Routes>
      <footer className="site-footer">A quiet place for curious minds. <span>Book Haven Library</span></footer>
    </div>
  );
}
