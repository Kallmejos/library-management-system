import { useEffect, useState } from 'react';

export default function SearchBar({ onSearch, delay = 350 }) {
  const [value, setValue] = useState('');
  useEffect(() => {
    const timer = setTimeout(() => onSearch(value.trim()), delay);
    return () => clearTimeout(timer);
  }, [value, delay, onSearch]);
  return (
    <label className="search-box">
      <span className="search-icon" aria-hidden="true">⌕</span>
      <input value={value} onChange={(e) => setValue(e.target.value)} placeholder="Search titles or authors..." aria-label="Search books by title or author" />
      {value && <button type="button" className="clear-search" onClick={() => setValue('')} aria-label="Clear search">×</button>}
    </label>
  );
}
