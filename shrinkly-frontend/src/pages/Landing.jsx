import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import UrlShortener from '../components/UrlShortener';
import { Zap, Shield, Palette, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';
import './Landing.css';

const features = [
  {
    icon: <Zap size={24} />,
    title: 'Lightning Fast',
    description: 'Generate short URLs in milliseconds. Our backend is optimized for speed.',
  },
  {
    icon: <Palette size={24} />,
    title: 'Custom Aliases',
    description: 'Create memorable, branded short links with your own custom aliases.',
  },
  {
    icon: <Shield size={24} />,
    title: 'Secure & Reliable',
    description: 'Your links are safe with us. Built with enterprise-grade security.',
  },
];

const container = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.12 },
  },
};

const item = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

export default function Landing() {
  const { user } = useAuth();

  return (
    <div className="page landing">
      {/* Hero */}
      <section className="landing-hero">
        <div className="container">
          <motion.div
            className="landing-hero-content"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="badge badge-accent landing-badge">
              <Zap size={10} /> URL Shortener
            </span>
            <h1 className="landing-title">
              Make Every Link{' '}
              <span className="gradient-text">Count</span>
            </h1>
            <p className="landing-subtitle">
              Transform long, unwieldy URLs into clean, shareable links.
              Track, manage, and customize — all in one place.
            </p>

            {user ? (
              <div className="landing-shortener-wrap">
                <UrlShortener />
              </div>
            ) : (
              <div className="landing-cta-row">
                <Link to="/register" className="btn btn-primary btn-lg">
                  Get Started Free
                  <ArrowRight size={18} />
                </Link>
                <Link to="/login" className="btn btn-secondary btn-lg">
                  Sign In
                </Link>
              </div>
            )}
          </motion.div>

          {/* Decorative glow orbs */}
          <div className="landing-orb landing-orb--1" />
          <div className="landing-orb landing-orb--2" />
        </div>
      </section>

      {/* Features */}
      <section className="landing-features">
        <div className="container">
          <motion.div
            className="landing-features-grid"
            variants={container}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.3 }}
          >
            {features.map((feat) => (
              <motion.div
                className="landing-feature-card glass-card"
                key={feat.title}
                variants={item}
              >
                <div className="landing-feature-icon">{feat.icon}</div>
                <h3 className="landing-feature-title">{feat.title}</h3>
                <p className="landing-feature-desc">{feat.description}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* CTA Banner */}
      {!user && (
        <section className="landing-cta-section">
          <div className="container">
            <motion.div
              className="landing-cta-banner glass-card glass-card--static"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <h2>Ready to shrink your links?</h2>
              <p className="landing-cta-text">
                Join Shrinkly today. It's free and takes seconds.
              </p>
              <Link to="/register" className="btn btn-primary btn-lg">
                Create Account
                <ArrowRight size={18} />
              </Link>
            </motion.div>
          </div>
        </section>
      )}
    </div>
  );
}
