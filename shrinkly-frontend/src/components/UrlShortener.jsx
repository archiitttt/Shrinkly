import { useState } from 'react';
import { shortenUrl } from '../api/client';
import { buildShortUrl } from '../config';
import { Link2, Zap, Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';
import toast from 'react-hot-toast';
import './UrlShortener.css';

export default function UrlShortener({ onCreated }) {
  const [originalUrl, setOriginalUrl] = useState('');
  const [alias, setAlias] = useState('');
  const [showAlias, setShowAlias] = useState(false);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);

  const aliasPattern = /^[a-z0-9][a-z0-9-]{5,49}$/;

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!originalUrl.trim()) {
      toast.error('Please enter a URL');
      return;
    }

    if (showAlias && alias && !aliasPattern.test(alias)) {
      toast.error('Alias must be 6-50 chars, lowercase letters, numbers, and hyphens only');
      return;
    }

    setLoading(true);
    try {
      const payload = { originalUrl: originalUrl.trim() };
      if (showAlias && alias.trim()) {
        payload.alias = alias.trim();
      }
      const res = await shortenUrl(payload);
      const shortCode = res.data;
      setResult(shortCode);
      toast.success('URL shortened successfully!');
      if (onCreated) onCreated();
    } catch (err) {
      const msg = err.response?.data?.message || err.response?.data || 'Failed to shorten URL';
      toast.error(typeof msg === 'string' ? msg : 'Failed to shorten URL');
    } finally {
      setLoading(false);
    }
  };

  const copyResult = () => {
    navigator.clipboard.writeText(buildShortUrl(result));
    toast.success('Copied to clipboard!');
  };

  const reset = () => {
    setOriginalUrl('');
    setAlias('');
    setResult(null);
    setShowAlias(false);
  };

  return (
    <div className="shortener glass-card glass-card--static">
      {!result ? (
        <form onSubmit={handleSubmit} className="shortener-form">
          <div className="shortener-input-row">
            <div className="shortener-input-wrapper">
              <Link2 size={18} className="shortener-input-icon" />
              <input
                id="original-url-input"
                type="url"
                className="shortener-input"
                placeholder="Paste your long URL here..."
                value={originalUrl}
                onChange={(e) => setOriginalUrl(e.target.value)}
                required
              />
            </div>
            <button
              id="shorten-btn"
              type="submit"
              className="btn btn-primary btn-lg shortener-btn"
              disabled={loading}
            >
              {loading ? (
                <div className="spinner" />
              ) : (
                <>
                  <Zap size={18} />
                  Shrink It
                </>
              )}
            </button>
          </div>

          <div className="shortener-options">
            <button
              type="button"
              className="shortener-alias-toggle"
              onClick={() => setShowAlias(!showAlias)}
            >
              <Sparkles size={14} />
              {showAlias ? 'Hide custom alias' : 'Add custom alias'}
            </button>

            {showAlias && (
              <motion.div
                className="shortener-alias-row"
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
              >
                <span className="shortener-alias-prefix">shrinkly/</span>
                <input
                  id="alias-input"
                  type="text"
                  className="form-input shortener-alias-input"
                  placeholder="my-custom-alias"
                  value={alias}
                  onChange={(e) => setAlias(e.target.value.toLowerCase())}
                />
              </motion.div>
            )}
          </div>
        </form>
      ) : (
        <motion.div
          className="shortener-result"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
        >
          <p className="shortener-result-label">Your shortened URL is ready!</p>
          <div className="shortener-result-url-row">
            <code className="shortener-result-url">
              {buildShortUrl(result)}
            </code>
            <button className="btn btn-primary btn-sm" onClick={copyResult}>
              Copy
            </button>
          </div>
          <button className="btn btn-ghost btn-sm" onClick={reset}>
            Shorten another URL
          </button>
        </motion.div>
      )}
    </div>
  );
}
