import { ExternalLink, Copy, Pencil, Trash2 } from 'lucide-react';
import { motion } from 'framer-motion';
import toast from 'react-hot-toast';
import { buildShortUrl } from '../config';
import './UrlCard.css';

export default function UrlCard({ shortCode, originalUrl, onEdit, onDelete, index = 0 }) {
  const shortUrl = buildShortUrl(shortCode);

  const truncateUrl = (url, maxLen = 50) => {
    if (url.length <= maxLen) return url;
    return url.substring(0, maxLen) + '...';
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(shortUrl);
    toast.success('Short URL copied!');
  };

  return (
    <motion.div
      className="url-card glass-card"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05, duration: 0.3 }}
      layout
    >
      <div className="url-card-body">
        <div className="url-card-short">
          <span className="badge badge-accent">Short</span>
          <a href={shortUrl} target="_blank" rel="noopener noreferrer" className="url-card-short-link">
            {shortCode}
            <ExternalLink size={13} />
          </a>
        </div>
        <p className="url-card-original" title={originalUrl}>
          {truncateUrl(originalUrl)}
        </p>
      </div>

      <div className="url-card-actions">
        <button
          className="btn btn-ghost btn-icon"
          onClick={copyToClipboard}
          title="Copy short URL"
          aria-label="Copy short URL"
        >
          <Copy size={15} />
        </button>
        <button
          className="btn btn-ghost btn-icon"
          onClick={() => onEdit(shortCode, originalUrl)}
          title="Edit alias"
          aria-label="Edit alias"
        >
          <Pencil size={15} />
        </button>
        <button
          className="btn btn-ghost btn-icon url-card-delete"
          onClick={() => onDelete(shortCode)}
          title="Delete"
          aria-label="Delete short URL"
        >
          <Trash2 size={15} />
        </button>
      </div>
    </motion.div>
  );
}
