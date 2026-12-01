import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { useReadingList } from '../context/ReadingListContext.jsx';

const API_URL = (import.meta.env.VITE_API_URL || 'http://localhost:3000')
  .replace(/\/$/, '');

function getToken() {
  const possibleKeys = ['token', 'access_token', 'accessToken', 'jwt', 'authToken'];

  for (const key of possibleKeys) {
    const token = localStorage.getItem(key);
    if (token) return token;
  }

  // Also check other localStorage keys containing token or jwt.
  for (let i = 0; i < localStorage.length; i++) {
    const key = localStorage.key(i);
    if (key && /token|jwt/i.test(key)) {
      const value = localStorage.getItem(key);
      if (value) return value;
    }
  }

  return null;
}

export default function BookDetail() {
  const { readingList, addBook, removeBook } = useReadingList();
  const { id } = useParams();

  const [book, setBook] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // Reviews
  const [reviews, setReviews] = useState([]);
  const [averageRating, setAverageRating] = useState(0);
  const [totalReviews, setTotalReviews] = useState(0);
  const [reviewsLoading, setReviewsLoading] = useState(true);
  const [reviewsError, setReviewsError] = useState('');

  // Review form
  const [myRating, setMyRating] = useState(5);
  const [myComment, setMyComment] = useState('');
  const [submittingReview, setSubmittingReview] = useState(false);
  const [reviewMessage, setReviewMessage] = useState('');
  const [myReview, setMyReview] = useState(null);

  // Load book details
  useEffect(() => {
    const controller = new AbortController();

    async function loadBook() {
      setLoading(true);
      setError('');

      try {
        const response = await fetch(`${API_URL}/books/${id}`, {
          signal: controller.signal,
        });

        if (!response.ok) {
          throw new Error(
            response.status === 404
              ? 'Book not found.'
              : `Request failed (${response.status})`,
          );
        }

        setBook(await response.json());
      } catch (err) {
        if (err.name !== 'AbortError') setError(err.message);
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    }

    loadBook();
    return () => controller.abort();
  }, [id]);

  // Load public reviews
  async function loadReviews() {
    setReviewsLoading(true);
    setReviewsError('');

    try {
      const response = await fetch(`${API_URL}/reviews/book/${id}`);

      if (!response.ok) throw new Error('Failed to load reviews.');

      const data = await response.json();

      setReviews(data.reviews || []);
      setAverageRating(data.averageRating || 0);
      setTotalReviews(data.totalReviews || 0);
    } catch (err) {
      setReviewsError(err.message);
    } finally {
      setReviewsLoading(false);
    }
  }

  // Load this user's review
  async function loadMyReview() {
    const token = getToken();

    if (!token) {
      setMyReview(null);
      return;
    }

    try {
      const response = await fetch(`${API_URL}/reviews/my`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (!response.ok) return;

      const data = await response.json();
      const existingReview = data.find(
        (review) => review.bookId === id || review.book?.id === id,
      );

      setMyReview(existingReview || null);

      if (existingReview) {
        setMyRating(existingReview.rating);
        setMyComment(existingReview.comment || '');
      }
    } catch {
      // Do not interrupt the public reviews if personal review lookup fails.
    }
  }

  useEffect(() => {
    loadReviews();
    loadMyReview();
  }, [id]);

  // Submit or update a review
  async function handleReviewSubmit(event) {
    event.preventDefault();
    setReviewMessage('');

    const token = getToken();

    if (!token) {
      setReviewMessage('Please log in to submit a review.');
      return;
    }

    setSubmittingReview(true);

    try {
      const isEditing = Boolean(myReview);

      const url = isEditing
        ? `${API_URL}/reviews/${myReview.id}`
        : `${API_URL}/reviews/book/${id}`;

      const response = await fetch(url, {
        method: isEditing ? 'PATCH' : 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          rating: myRating,
          comment: myComment.trim(),
        }),
      });

      if (!response.ok) {
        const data = await response.json().catch(() => ({}));
        throw new Error(
          data.message || 'Unable to submit review. Please try again.',
        );
      }

      setReviewMessage(isEditing ? 'Review updated successfully!' : 'Review submitted successfully!');
      await loadReviews();
      await loadMyReview();
    } catch (err) {
      setReviewMessage(err.message);
    } finally {
      setSubmittingReview(false);
    }
  }

  // Delete your review
  async function handleDeleteReview() {
    if (!myReview) return;

    if (!window.confirm('Are you sure you want to delete your review?')) return;

    const token = getToken();
    if (!token) {
      setReviewMessage('Please log in again.');
      return;
    }

    setSubmittingReview(true);
    setReviewMessage('');

    try {
      const response = await fetch(`${API_URL}/reviews/${myReview.id}`, {
        method: 'DELETE',
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (!response.ok) {
        throw new Error('Unable to delete review.');
      }

      setMyReview(null);
      setMyRating(5);
      setMyComment('');
      setReviewMessage('Your review has been deleted.');

      await loadReviews();
    } catch (err) {
      setReviewMessage(err.message);
    } finally {
      setSubmittingReview(false);
    }
  }

  if (loading) {
    return (
      <main className="container detail-wrap">
        <div className="state-card">
          <div className="spinner" />
          <p>Loading book details…</p>
        </div>
      </main>
    );
  }

  if (error) {
    return (
      <main className="container detail-wrap">
        <div className="state-card">
          <h2>Unable to open book</h2>
          <p>{error}</p>
          <Link to="/">Back to library</Link>
        </div>
      </main>
    );
  }

  return (
    <main className="container detail-wrap">
      <Link to="/" className="back-link">
        ← Back to collection
      </Link>

      <div className="detail-layout">
        <div className="detail-cover book-cover">
          <span className="cover-glyph">✦</span>
          <span className="cover-title">{book.title}</span>
          <span className="cover-author">{book.author}</span>
        </div>

        <div className="detail-content">
          <div className="eyebrow dark-eyebrow">BOOK DETAILS</div>
          <h1>{book.title}</h1>
          <p className="detail-author">
            Written by <strong>{book.author}</strong>
          </p>

          <div className="detail-tags">
            <span>{book.genre?.name ?? 'Uncategorized'}</span>
            {book.publishedYear && <span>Published {book.publishedYear}</span>}
          </div>

          <p className="detail-description">
            {book.description || 'No description has been added for this title yet.'}
          </p>

          <div className="availability">
            <span className="availability-dot" />
            <div>
              <strong>{book.totalCopies ?? 0} copies</strong>
              <small>Available in the library collection</small>
            </div>
          </div>

          {book.isbn && (
            <p className="isbn">
              <strong>ISBN</strong> {book.isbn}
            </p>
          )}

          <button
            className="secondary-button list-toggle"
            onClick={() =>
              readingList.some((item) => item.id === book.id)
                ? removeBook(book.id)
                : addBook(book)
            }
          >
            {readingList.some((item) => item.id === book.id)
              ? 'Remove from reading list'
              : 'Add to reading list'}
          </button>
        </div>
      </div>

      {/* REVIEWS AND RATINGS */}
      <section className="reviews-section">
        <h2>Reviews &amp; Ratings</h2>

        <div className="rating-summary">
          <strong>{averageRating.toFixed(1)} / 5</strong>

          <span className="rating-stars">
            {'★'.repeat(Math.round(averageRating))}
            {'☆'.repeat(5 - Math.round(averageRating))}
          </span>

          <p>
            {totalReviews} {totalReviews === 1 ? 'review' : 'reviews'}
          </p>
        </div>

        {/* Review submission form */}
        <div className="review-form-card">
          <h3>{myReview ? 'Edit Your Review' : 'Write a Review'}</h3>

          <form onSubmit={handleReviewSubmit}>
            <label>Choose your rating:</label>

            <div className="rating-picker">
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  key={star}
                  type="button"
                  className={star <= myRating ? 'star-active' : 'star-inactive'}
                  onClick={() => setMyRating(star)}
                  aria-label={`Rate ${star} out of 5`}
                >
                  ★
                </button>
              ))}
            </div>

            <label htmlFor="review-comment">Your comment</label>
            <textarea
              id="review-comment"
              value={myComment}
              onChange={(event) => setMyComment(event.target.value)}
              placeholder="Share what you thought about this book..."
              maxLength={1000}
              rows={4}
            />

            <button
              type="submit"
              className="primary-button"
              disabled={submittingReview}
            >
              {submittingReview
                ? 'Submitting...'
                : myReview
                  ? 'Update Review'
                  : 'Submit Review'}
            </button>

            {myReview && (
              <button
                type="button"
                className="secondary-button"
                onClick={handleDeleteReview}
                disabled={submittingReview}
              >
                Delete My Review
              </button>
            )}

            {reviewMessage && <p className="review-message">{reviewMessage}</p>}
          </form>
        </div>

        {/* Existing reviews */}
        <div className="reviews-list">
          <h3>Reader Reviews</h3>

          {reviewsLoading ? (
            <p>Loading reviews...</p>
          ) : reviewsError ? (
            <p>{reviewsError}</p>
          ) : reviews.length === 0 ? (
            <p>No reviews yet. Be the first to review this book!</p>
          ) : (
            reviews.map((review) => (
              <article className="review-card" key={review.id}>
                <div className="review-header">
                  <strong>{review.user?.name || 'Reader'}</strong>

                  <span className="review-stars">
                    {'★'.repeat(review.rating)}
                    {'☆'.repeat(5 - review.rating)}
                  </span>
                </div>

                <p>{review.comment || 'No comment provided.'}</p>

                <small>
                  {new Date(review.createdAt).toLocaleDateString()}
                </small>
              </article>
            ))
          )}
        </div>
      </section>
    </main>
  );
}