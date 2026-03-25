import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function RegisterPage() {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [error, setError] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      setError('');
      await register(form);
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
          <h1 className="auth-brand-title">Create your</h1>
          <h2 className="auth-brand-subtitle">account</h2>
          <p className="auth-brand-description">
            Get started with Venture today. Create an account and start managing your workflow with our modern platform.
          </p>
        </div>

        {/* Illustration */}
        <div className="auth-illustration">
          <img src="../assets/images/Saly-10.png" alt="Register Illustration" style={{ width: '100%', height: '100%', objectFit: 'contain' }} />
        </div>
      </section>

      {/* Right Side - Form */}
      <section className="auth-form-section">
        <div className="auth-form-card">
          <div className="auth-form-header">
            <span className="auth-brand-icon-sm">V</span>
            <span className="auth-brand-text-sm">Venture</span>
          </div>

          <h2 className="auth-form-title">Create your account</h2>

          <form className="auth-form" onSubmit={handleSubmit}>
            <div className="auth-form-group">
              <label className="auth-form-label">Full Name</label>
              <input
                type="text"
                className="auth-form-input"
                placeholder="John Doe"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
              />
            </div>

            <div className="auth-form-group">
              <label className="auth-form-label">Email</label>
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

            <button type="submit" className="auth-button-primary">Create Account</button>
          </form>

          <p className="auth-signup-link">
            Already have an account? <Link to="/login">Sign in</Link>
          </p>
        </div>
      </section>
    </div>
  );
}