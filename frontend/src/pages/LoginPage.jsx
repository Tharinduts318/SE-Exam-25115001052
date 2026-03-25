import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function LoginPage() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      setError('');
      await login(form);
      navigate('/dashboard');
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="auth-shell">
      {/* Left Side - Brand */}
      <section className="auth-brand-new">
        <div className="auth-brand-header">
          <span className="auth-brand-icon">V</span>
          <span className="auth-brand-text">Venture</span>
        </div>

        <div className="auth-brand-content">
          <h1 className="auth-brand-title">Sign in to</h1>
          <h2 className="auth-brand-subtitle">Lorem Ipsum is simply</h2>
          <p className="auth-brand-description">
            Lorem ipsum is simply dummy text of the printing and typesetting industry. Lorem ipsum has been the industry's standard dummy text ever since the 1500s.
          </p>
        </div>

        {/* Illustration */}
        <div className="auth-illustration">
          <img src="../assets/images/Saly-10.png" alt="Login Illustration" style={{ width: '100%', height: '100%', objectFit: 'contain' }} />
        </div>
      </section>

      {/* Right Side - Form */}
      <section className="auth-form-section">
        <div className="auth-form-card">
          <div className="auth-form-header">
            <span className="auth-brand-icon-sm">V</span>
            <span className="auth-brand-text-sm">Venture</span>
          </div>

          <h2 className="auth-form-title">Nice to see you again</h2>

          <form className="auth-form" onSubmit={handleSubmit}>
            <div className="auth-form-group">
              <label className="auth-form-label">Login</label>
              <input
                type="email"
                className="auth-form-input"
                placeholder="Email or phone number"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
              />
            </div>

            <div className="auth-form-group">
              <label className="auth-form-label">Password</label>
              <div className="auth-password-wrapper">
                <input
                  type={showPassword ? 'text' : 'password'}
                  className="auth-form-input"
                  placeholder="Enter password"
                  value={form.password}
                  onChange={(e) => setForm({ ...form, password: e.target.value })}
                />
                <button
                  type="button"
                  className="auth-password-toggle"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? '👁️' : '👁️'}
                </button>
              </div>
            </div>

            {error && <div className="auth-error">{error}</div>}

            <div className="auth-form-footer">
              <label className="auth-checkbox">
                <input type="checkbox" />
                <span>Remember me</span>
              </label>
              <Link to="#" className="auth-forgot-link">Forgot password?</Link>
            </div>

            <button type="submit" className="auth-button-primary">Sign in</button>
          </form>

          <button className="auth-button-google">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2z"/>
            </svg>
            Or sign in with Google
          </button>

          <p className="auth-signup-link">
            Don't have an account? <Link to="/register">Sign up now</Link>
          </p>
        </div>
      </section>
    </div>
  );
}
