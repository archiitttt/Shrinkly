import { useState } from 'react';
import { updateShortUrl } from '../api/client';
import { X } from 'lucide-react';
import { motion } from 'framer-motion';
import toast from 'react-hot-toast';

export default function EditUrlModal({ shortCode, originalUrl, onClose, onUpdated }) {
  const [newAlias, setNewAlias] = useState('');
  const [newOriginalUrl, setNewOriginalUrl] = useState(originalUrl);
  const [loading, setLoading] = useState(false);

  const aliasPattern = /^[a-z0-9][a-z0-9-]{5,49}$/;

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (newAlias && !aliasPattern.test(newAlias)) {
      toast.error('Alias must be 6-50 chars: lowercase letters, numbers, and hyphens');
      return;
    }

    setLoading(true);
    try {
      const payload = {
        existingShortCode: shortCode,
        originalUrl: newOriginalUrl.trim() || originalUrl,
      };
      if (newAlias.trim()) {
        payload.newAlias = newAlias.trim();
      }

      await updateShortUrl(payload);
      toast.success('URL updated successfully!');
      onUpdated();
      onClose();
    } catch (err) {
      const msg = err.response?.data?.message || err.response?.data || 'Failed to update URL';
      toast.error(typeof msg === 'string' ? msg : 'Failed to update URL');
    } finally {
      setLoading(false);
    }
  };

  return (
    <motion.div
      className="modal-overlay"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
    >
      <motion.div
        className="modal-content"
        initial={{ opacity: 0, scale: 0.95, y: 10 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 10 }}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="modal-header">
          <h3 className="modal-title">Edit Short URL</h3>
          <button className="btn btn-ghost btn-icon" onClick={onClose}>
            <X size={18} />
          </button>
        </div>

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <div className="form-group">
            <label className="form-label" htmlFor="edit-original-url">Original URL</label>
            <input
              id="edit-original-url"
              type="url"
              className="form-input"
              value={newOriginalUrl}
              onChange={(e) => setNewOriginalUrl(e.target.value)}
              placeholder="https://example.com/very-long-url"
            />
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="edit-alias">New Alias</label>
            <input
              id="edit-alias"
              type="text"
              className="form-input"
              value={newAlias}
              onChange={(e) => setNewAlias(e.target.value.toLowerCase())}
              placeholder="my-new-alias"
            />
            <span className="form-hint">6-50 chars: lowercase letters, numbers, hyphens. Starts with a letter or number.</span>
          </div>

          <div style={{ display: 'flex', gap: '0.75rem', justifyContent: 'flex-end', marginTop: '0.5rem' }}>
            <button type="button" className="btn btn-secondary" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="btn btn-primary" disabled={loading}>
              {loading ? <div className="spinner" /> : 'Save Changes'}
            </button>
          </div>
        </form>
      </motion.div>
    </motion.div>
  );
}
