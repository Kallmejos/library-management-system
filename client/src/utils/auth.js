export function getTokenPayload() {
  const token = localStorage.getItem('authToken');
  if (!token) return null;
  try { const segment = token.split('.')[1]; return JSON.parse(atob(segment.replace(/-/g, '+').replace(/_/g, '/'))); }
  catch { return null; }
}
export function isLibrarian() { return getTokenPayload()?.role === 'LIBRARIAN'; }
