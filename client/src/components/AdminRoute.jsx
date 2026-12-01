import { Navigate } from 'react-router-dom';
import { isLibrarian } from '../utils/auth.js';
export default function AdminRoute({children}) { return localStorage.getItem('authToken') && isLibrarian() ? children : <Navigate to="/" replace />; }
