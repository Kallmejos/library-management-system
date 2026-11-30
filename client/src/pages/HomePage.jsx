import { useEffect, useState } from 'react';
import BookGrid from '../components/BookGrid.jsx';
import SearchBar from '../components/SearchBar.jsx';

const API_URL = (import.meta.env.VITE_API_URL || 'http://localhost:3000').replace(/\/$/, '');

export default function HomePage() {
  const [search, setSearch] = useState('');
  const [genreId, setGenreId] = useState('');
  const [genres, setGenres] = useState([]);
  const [genreError, setGenreError] = useState('');
  const [sortBy, setSortBy] = useState('title');

  useEffect(() => {
    const controller = new AbortController();
    fetch(`${API_URL}/genres`, { signal: controller.signal })
      .then((response) => {
        if (!response.ok) throw new Error(`Genres request failed (${response.status})`);
        return response.json();
      })
      .then((data) => setGenres(Array.isArray(data) ? data : []))
      .catch((error) => { if (error.name !== 'AbortError') setGenreError(error.message); });
    return () => controller.abort();
  }, []);

  return (
    <main>
      <section className="hero">
        <div className="hero-inner container">
          <div className="eyebrow">YOUR NEXT CHAPTER STARTS HERE</div>
          <h1>Find a book.<br/><em>Find a new world.</em></h1>
          <p>Explore stories, ideas, and discoveries waiting on our shelves.</p>
          <SearchBar onSearch={setSearch} />
        </div>
      </section>
      <section className="library-section container">
        <div className="section-heading">
          <div><div className="eyebrow dark-eyebrow">THE COLLECTION</div><h2>Explore the library</h2></div>
          <div className="catalog-controls"><label className="genre-filter">Genre <select value={genreId} onChange={(e) => setGenreId(e.target.value)}><option value="">All genres</option>{genres.map((genre) => <option key={genre.id} value={genre.id}>{genre.name}</option>)}</select></label><label className="genre-filter">Sort by <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}><option value="title">Title (A–Z)</option><option value="author">Author (A–Z)</option></select></label></div>
        </div>
        {genreError && <p className="genre-warning">Genre filters unavailable: {genreError}</p>}
        <BookGrid genreId={genreId} search={search} sortBy={sortBy} />
      </section>
    </main>
  );
}
