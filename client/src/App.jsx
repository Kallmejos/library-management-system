
import { Routes, Route, Link } from 'react-router-dom';
import HomePage from './pages/HomePage.jsx';
import BookDetail from './pages/BookDetail.jsx';
import LoginPage from './pages/LoginPage.jsx';
import RegisterPage from './pages/RegisterPage.jsx';
import SpaceBookingPage from './pages/SpaceBookingPage.jsx';
import ReadingListPage from './pages/ReadingListPage.jsx';
import BorrowRequestPage from './pages/BorrowRequestPage.jsx';
import Navbar from './components/Navbar.jsx';
import ProtectedRoute from './components/ProtectedRoute.jsx';
import AdminRoute from './components/AdminRoute.jsx';
import AdminBorrowRequestsPage from './pages/admin/AdminBorrowRequestsPage.jsx';
import AdminBookingsPage from './pages/admin/AdminBookingsPage.jsx';
import AdminBooksPage from './pages/admin/AdminBooksPage.jsx';
import { ReadingListProvider } from './context/ReadingListContext.jsx';

export default function App() {
  return (
    <ReadingListProvider>
      <div className="app-shell">
        <Navbar />

        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/books/:id" element={<BookDetail />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route path="/reading-list" element={<ReadingListPage />} />

          <Route
            path="/borrow"
            element={<ProtectedRoute><BorrowRequestPage /></ProtectedRoute>}
          />

          <Route
            path="/book-space"
            element={<ProtectedRoute><SpaceBookingPage /></ProtectedRoute>}
          />

          <Route
            path="/admin/books"
            element={<AdminRoute><AdminBooksPage /></AdminRoute>}
          />

          <Route
            path="/admin/borrow-requests"
            element={<AdminRoute><AdminBorrowRequestsPage /></AdminRoute>}
          />

          <Route
            path="/admin/bookings"
            element={<AdminRoute><AdminBookingsPage /></AdminRoute>}
          />

          <Route
            path="*"
            element={
              <main className="container">
                <div className="state-card">
                  <h2>Page not found</h2>
                  <Link to="/">Back to library</Link>
                </div>
              </main>
            }
          />
        </Routes>

        <footer className="site-footer">
          A quiet place for curious minds. <span>Book Haven Library</span>
        </footer>
      </div>
    </ReadingListProvider>
  );
}
