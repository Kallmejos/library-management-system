import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
const API_URL = (import.meta.env.VITE_API_URL || 'http://localhost:3000').replace(/\/$/, '');
const GUEST_KEY = 'bookHavenReadingList';
function mergeGuestList(token) {
  try {
    const guest = JSON.parse(localStorage.getItem(GUEST_KEY) || '[]');
    let payload = {}; try { payload = JSON.parse(atob(token.split('.')[1].replace(/-/g, '+').replace(/_/g, '/'))); } catch {}
    const accountId = payload.sub || payload.userId || payload.id || payload.email || 'default';
    const key = `bookHavenReadingList:user:${accountId}`;
    const account = JSON.parse(localStorage.getItem(key) || '[]');
    const merged = [...account]; const ids = new Set(account.map((book) => book.id));
    guest.forEach((book) => { if (book?.id && !ids.has(book.id)) { merged.push(book); ids.add(book.id); } });
    localStorage.setItem(key, JSON.stringify(merged)); localStorage.removeItem(GUEST_KEY);
  } catch { /* preserve guest list if local storage cannot be parsed */ }
}
export default function LoginPage() {
  const [email, setEmail] = useState(''); const [password, setPassword] = useState('');
  const [error, setError] = useState(''); const [busy, setBusy] = useState(false);
  const navigate = useNavigate(); const { readingList } = useReadingList();
  async function handleSubmit(e) {
    e.preventDefault(); setError(''); setBusy(true);
    try {
      const res = await fetch(`${API_URL}/auth/login`, { method:'POST', headers:{'Content-Type':'application/json'}, body:JSON.stringify({ email, password }) });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.message || 'Login failed. Check your credentials.');
      const token = data.access_token || data.accessToken || data.token;
      if (!token) throw new Error('The API response did not include a JWT token.');
      localStorage.setItem('authToken', token); mergeGuestList(token);
      navigate('/', { replace:true }); window.location.reload();
    } catch (err) { setError(err.message || 'Could not connect to the server.'); }
    finally { setBusy(false); }
  }
  return <main className="container auth-page"><section className="auth-card"><div className="eyebrow dark-eyebrow">WELCOME BACK</div><h1>Sign in</h1><p>Sign in to borrow books and book library spaces.</p><form onSubmit={handleSubmit} className="auth-form"><label>Email<input type="email" value={email} onChange={e=>setEmail(e.target.value)} autoComplete="email" required /></label><label>Password<input type="password" value={password} onChange={e=>setPassword(e.target.value)} autoComplete="current-password" required /></label>{error && <p className="form-error" role="alert">{error}</p>}<button className="primary-button" disabled={busy}>{busy?'Signing in…':'Sign in'}</button></form><p className="auth-switch">Don't have an account? <Link to="/register">Register</Link></p></section></main>;
}
