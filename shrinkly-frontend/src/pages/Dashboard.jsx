import { useState, useEffect, useCallback } from 'react';
import { useAuth } from '../context/AuthContext';
import { getUserDetails } from '../api/client';
import { deleteShortCode } from '../api/client';
import UrlShortener from '../components/UrlShortener';
import UrlCard from '../components/UrlCard';
import EditUrlModal from '../components/EditUrlModal';
import { Link2Off, LayoutDashboard } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import toast from 'react-hot-toast';
import './Dashboard.css';

export default function Dashboard() {
  const { user } = useAuth();
  const [urls, setUrls] = useState({}); // { originalUrl: shortCode }
  const [loading, setLoading] = useState(true);
  const [editTarget, setEditTarget] = useState(null); // { shortCode, originalUrl }
  const [deleteConfirm, setDeleteConfirm] = useState(null); // shortCode
  const [deleting, setDeleting] = useState(false);

  const fetchUrls = useCallback(async () => {
    try {
      const res = await getUserDetails();
      setUrls(res.data.urls || {});
    } catch {
      toast.error('Failed to load your URLs');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchUrls();
  }, [fetchUrls]);

  const handleDelete = async (shortCode) => {
    setDeleteConfirm(shortCode);
  };

  const confirmDelete = async () => {
    if (!deleteConfirm) return;
    setDeleting(true);
    try {
      await deleteShortCode({ shortCode: deleteConfirm });
      toast.success('Short URL deleted');
      setDeleteConfirm(null);
      fetchUrls();
    } catch (err) {
      const msg = err.response?.data?.message || err.response?.data || 'Failed to delete';
      toast.error(typeof msg === 'string' ? msg : 'Failed to delete');
    } finally {
      setDeleting(false);
    }
  };

  const handleEdit = (shortCode, originalUrl) => {
    setEditTarget({ shortCode, originalUrl });
  };

  const urlEntries = Object.entries(urls);

  return (
    <div className="page dashboard">
      <div className="container">
        {/* Header */}
        <motion.div
          className="dashboard-header"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
        >
          <div>
            <h1 className="dashboard-title">
              <LayoutDashboard size={28} className="dashboard-title-icon" />
              Dashboard
            </h1>
            <p className="dashboard-subtitle">
              Welcome back, <strong>{user?.username}</strong>. Manage your shortened URLs.
            </p>
          </div>
          <div className="dashboard-stats">
            <div className="dashboard-stat glass-card glass-card--static">
              <span className="dashboard-stat-number">{urlEntries.length}</span>
              <span className="dashboard-stat-label">Total Links</span>
            </div>
          </div>
        </motion.div>

        {/* Shortener */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1, duration: 0.4 }}
        >
          <UrlShortener onCreated={fetchUrls} />
        </motion.div>

        {/* URL List */}
        <div className="dashboard-urls">
          <h2 className="dashboard-section-title">Your Links</h2>

          {loading ? (
            <div className="dashboard-loading">
              <div className="spinner" style={{ width: 28, height: 28 }} />
            </div>
          ) : urlEntries.length === 0 ? (
            <motion.div
              className="dashboard-empty glass-card glass-card--static"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
            >
              <Link2Off size={40} className="dashboard-empty-icon" />
              <h3>No links yet</h3>
              <p>Paste a URL above to create your first shortened link.</p>
            </motion.div>
          ) : (
            <div className="dashboard-url-list">
              {urlEntries.map(([originalUrl, shortCode], index) => (
                <UrlCard
                  key={shortCode}
                  shortCode={shortCode}
                  originalUrl={originalUrl}
                  onEdit={handleEdit}
                  onDelete={handleDelete}
                  index={index}
                />
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Edit Modal */}
      <AnimatePresence>
        {editTarget && (
          <EditUrlModal
            shortCode={editTarget.shortCode}
            originalUrl={editTarget.originalUrl}
            onClose={() => setEditTarget(null)}
            onUpdated={fetchUrls}
          />
        )}
      </AnimatePresence>

      {/* Delete Confirmation */}
      <AnimatePresence>
        {deleteConfirm && (
          <motion.div
            className="modal-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setDeleteConfirm(null)}
          >
            <motion.div
              className="modal-content"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              onClick={(e) => e.stopPropagation()}
              style={{ maxWidth: 400 }}
            >
              <h3 className="modal-title" style={{ marginBottom: '0.75rem' }}>Delete Short URL?</h3>
              <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', marginBottom: '1.5rem' }}>
                This will permanently delete <strong style={{ color: 'var(--accent-cyan)' }}>{deleteConfirm}</strong>. This action cannot be undone.
              </p>
              <div style={{ display: 'flex', gap: '0.75rem', justifyContent: 'flex-end' }}>
                <button className="btn btn-secondary" onClick={() => setDeleteConfirm(null)}>
                  Cancel
                </button>
                <button
                  className="btn btn-danger"
                  onClick={confirmDelete}
                  disabled={deleting}
                >
                  {deleting ? <div className="spinner" /> : 'Delete'}
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
