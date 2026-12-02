
import { Link } from 'react-router-dom';
import { useReadingList } from '../context/ReadingListContext.jsx';
import { isLibrarian } from '../utils/auth.js';

export default function Navbar() {
  const { readingList } = useReadingList();
  const signedIn = Boolean(localStorage.getItem('authToken'));
  const librarian = signedIn && isLibrarian();

  return (
    <header className="site-header">
      <Link className="brand" to="/" aria-label="Book Haven home">
        <span className="brand-mark">B</span> Book Haven
      </Link>

      <nav className="navbar-links">
        <Link to="/">Browse library</Link>

        <Link to="/reading-list">
          Reading list <span className="reading-count">{readingList.length}</span>
        </Link>

        {signedIn && <Link to="/book-space">Book a space</Link>}

        {librarian && (
          <>
            <Link to="/admin/books">Book Management</Link>
            <Link to="/admin/borrow-requests">Borrow admin</Link>
            <Link to="/admin/bookings">Booking admin</Link>
          </>
        )}

        {signedIn ? (
          <button
            className="nav-action"
            onClick={() => {
              localStorage.removeItem('authToken');
              window.location.reload();
            }}
          >
            Log out
          </button>
        ) : (
          <>
            <Link to="/login">Login</Link>
            <Link to="/register">Register</Link>
          </>
        )}
      </nav>
    </header>
  );
}
