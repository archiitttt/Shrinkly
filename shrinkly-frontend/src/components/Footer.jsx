import './Footer.css';
import { Link2, Heart } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <div className="footer-brand">
          <Link2 size={16} className="footer-icon" />
          <span>Shrinkly</span>
        </div>
        <p className="footer-text">
          Made with <Heart size={12} className="footer-heart" /> — Simple, fast URL shortening.
        </p>
      </div>
    </footer>
  );
}
