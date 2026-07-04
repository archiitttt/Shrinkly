import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { UserPlus, Eye, EyeOff, Check, X as XIcon } from 'lucide-react';
import { motion } from 'framer-motion';
import toast from 'react-hot-toast';
import './Auth.css';

const usernamePattern = /^(?![0-9]+$)[a-zA-Z0-9]{3,}$/;
const passwordPattern = /^(?=.*[a-z])(?=.*[A-Z])(?=.*[!@#$%^&*(),.?":{}|<>]).{6,}$/;

function PasswordRule({ label, valid }) {
  return (
    <span className={`auth-rule ${valid ? 'auth-rule--valid' : ''}`}>
      {valid ? <Check size={12} /> : <XIcon size={12} />}
      {label}
    </span>
  );
}

export default function Register() {
  const { register, login } = useAuth();
  const navigate = useNavigate();

  const [form, setForm] = useState({ email: '', username: '', password: '' });
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const usernameValid = usernamePattern.test(form.username);
  const hasLowercase = /[a-z]/.test(form.password);
  const hasUppercase = /[A-Z]/.test(form.password);
  const hasSpecial = /[!@#$%^&*(),.?":{}|<>]/.test(form.password);
  const hasMinLength = form.password.length >= 6;
  const passwordValid = passwordPattern.test(form.password);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.email || !form.username || !form.password) {
      toast.error('Please fill in all fields');
      return;
    }

    if (!usernameValid) {
      toast.error('Username must be 3+ alphanumeric chars and not all digits');
      return;
    }

    if (!passwordValid) {
      toast.error('Password does not meet requirements');
      return;
    }

    setLoading(true);
    try {
      await register(form);
      // Auto-login after registration
      await login({ username: form.username, password: form.password });
      toast.success('Account created! Welcome to Shrinkly!');
      navigate('/dashboard');
    } catch (err) {
      const msg = err.response?.data?.message || err.response?.data || 'Registration failed';
      toast.error(typeof msg === 'string' ? msg : 'Registration failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page auth-page">
      <motion.div
        className="auth-card glass-card glass-card--static"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
      >
        <div className="auth-header">
          <div className="auth-icon-wrap">
            <UserPlus size={22} />
          </div>
          <h1 className="auth-title">Create your account</h1>
          <p className="auth-subtitle">Start shrinking URLs in seconds</p>
        </div>

        <form onSubmit={handleSubmit} className="auth-form">
          <div className="form-group">
            <label className="form-label" htmlFor="register-email">Email</label>
            <input
              id="register-email"
              name="email"
              type="email"
              className="form-input"
              placeholder="you@example.com"
              value={form.email}
              onChange={handleChange}
              autoComplete="email"
            />
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="register-username">Username</label>
            <input
              id="register-username"
              name="username"
              type="text"
              className={`form-input ${form.username && !usernameValid ? 'error' : ''}`}
              placeholder="Choose a username"
              value={form.username}
              onChange={handleChange}
              autoComplete="username"
            />
            {form.username && !usernameValid && (
              <span className="form-error">3+ alphanumeric characters, not all digits</span>
            )}
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="register-password">Password</label>
            <div className="auth-password-wrap">
              <input
                id="register-password"
                name="password"
                type={showPassword ? 'text' : 'password'}
                className={`form-input ${form.password && !passwordValid ? 'error' : ''}`}
                placeholder="Create a strong password"
                value={form.password}
                onChange={handleChange}
                autoComplete="new-password"
              />
              <button
                type="button"
                className="auth-password-toggle"
                onClick={() => setShowPassword(!showPassword)}
                tabIndex={-1}
                aria-label="Toggle password visibility"
              >
                {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>
            {form.password && (
              <div className="auth-rules">
                <PasswordRule label="Lowercase letter" valid={hasLowercase} />
                <PasswordRule label="Uppercase letter" valid={hasUppercase} />
                <PasswordRule label="Special character" valid={hasSpecial} />
                <PasswordRule label="6+ characters" valid={hasMinLength} />
              </div>
            )}
          </div>

          <button
            id="register-submit-btn"
            type="submit"
            className="btn btn-primary btn-lg auth-submit"
            disabled={loading}
          >
            {loading ? <div className="spinner" /> : 'Create Account'}
          </button>
        </form>

        <p className="auth-footer-text">
          Already have an account?{' '}
          <Link to="/login" className="auth-footer-link">Sign in</Link>
        </p>
      </motion.div>
    </div>
  );
}
