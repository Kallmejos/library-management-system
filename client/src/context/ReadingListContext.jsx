import { createContext, useContext, useEffect, useReducer, useMemo } from 'react';

const ReadingListContext = createContext(null);
const GUEST_KEY = 'bookHavenReadingList';
const ACCOUNT_PREFIX = 'bookHavenReadingList:user:';

function safeRead(key) {
  try { const parsed = JSON.parse(localStorage.getItem(key) || '[]'); return Array.isArray(parsed) ? parsed : []; }
  catch { return []; }
}
function reducer(state, action) {
  switch (action.type) {
    case 'ADD_BOOK': {
      const book = action.book;
      if (!book?.id || state.some((item) => item.id === book.id)) return state;
      return [...state, book];
    }
    case 'REMOVE_BOOK': return state.filter((book) => book.id !== action.bookId);
    case 'CLEAR_LIST': return [];
    case 'SET_LIST': return Array.isArray(action.books) ? action.books : [];
    default: return state;
  }
}
function accountKey(token) {
  try {
    const payload = token.split('.')[1];
    const decoded = JSON.parse(atob(payload.replace(/-/g, '+').replace(/_/g, '/')));
    return ACCOUNT_PREFIX + (decoded.sub || decoded.userId || decoded.id || decoded.email || 'default');
  } catch { return ACCOUNT_PREFIX + 'default'; }
}
export function ReadingListProvider({ children }) {
  const token = localStorage.getItem('authToken');
  const storageKey = token ? accountKey(token) : GUEST_KEY;
  const [list, dispatch] = useReducer(reducer, storageKey, safeRead);
  useEffect(() => { localStorage.setItem(storageKey, JSON.stringify(list)); }, [list, storageKey]);
  const actions = useMemo(() => ({
    addBook: (book) => dispatch({ type: 'ADD_BOOK', book }),
    removeBook: (bookId) => dispatch({ type: 'REMOVE_BOOK', bookId }),
    clearList: () => dispatch({ type: 'CLEAR_LIST' }),
  }), []);
  return <ReadingListContext.Provider value={{ readingList: list, ...actions }}>{children}</ReadingListContext.Provider>;
}
export function useReadingList() {
  const value = useContext(ReadingListContext);
  if (!value) throw new Error('useReadingList must be used within ReadingListProvider');
  return value;
}
export { ReadingListContext };
