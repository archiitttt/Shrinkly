import { useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { API_BASE_URL } from '../config';

/**
 * Catch-all redirect page.
 * When a user visits /:shortCode, this component redirects
 * the browser to the backend's redirect endpoint at /urls/:shortCode.
 */
export default function Redirect() {
  const { shortCode } = useParams();

  useEffect(() => {
    // Redirect to backend: GET /urls/{shortCode} which does a 302 to the original URL
    window.location.href = `${API_BASE_URL}/urls/${shortCode}`;
  }, [shortCode]);

  return (
    <div className="page" style={{
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      minHeight: '60vh',
      flexDirection: 'column',
      gap: '1rem',
    }}>
      <div className="spinner" style={{ width: 32, height: 32 }} />
      <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Redirecting...</p>
    </div>
  );
}
