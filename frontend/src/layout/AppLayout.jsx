import { useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import Button from '../components/Button';
import NotificationsModal from '../components/NotificationsModal';
import { useAuth } from '../context/AuthContext';

export default function AppLayout({ title, subtitle, children, action }) {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [showNotifications, setShowNotifications] = useState(false);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const firstName = (user?.name || 'User').split(' ')[0];

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div className="workspace-shell">
      <aside className={`workspace-sidebar ${sidebarCollapsed ? 'collapsed' : ''}`}>
        <div className="workspace-brand">
          <div className="workspace-brand-icon">V</div>
          <span>Venture</span>
          <button className="sidebar-toggle" onClick={() => setSidebarCollapsed(!sidebarCollapsed)}>
            {sidebarCollapsed ? '→' : '←'}
          </button>
        </div>

        <nav className="workspace-nav">
          <NavLink to="/dashboard" className={({ isActive }) => `workspace-nav-link ${isActive ? 'active' : ''}`}>
            <span className="workspace-nav-icon">o</span>
            <span>Dashboard</span>
          </NavLink>
          <button 
            onClick={() => setShowNotifications(true)}
            type="button"
            className={`workspace-nav-link ${showNotifications ? 'active' : 'workspace-nav-muted'}`}
            style={{ background: 'none', border: 'none', cursor: 'pointer', font: 'inherit' }}>
            <span className="workspace-nav-icon">o</span>
            <span>Notifications</span>
          </button>
          <NavLink to="/notes" className={({ isActive }) => `workspace-nav-link ${isActive ? 'active' : ''}`}>
            <span className="workspace-nav-icon">[]</span>
            <span>Notes</span>
          </NavLink>
          <NavLink to="/tasks" className={({ isActive }) => `workspace-nav-link ${isActive ? 'active' : 'workspace-nav-muted'}`}>
            <span className="workspace-nav-icon">[]</span>
            <span>Tasks</span>
          </NavLink>
          <a href="#" className="workspace-nav-link workspace-nav-muted">
            <span className="workspace-nav-icon">@</span>
            <span>Emails</span>
          </a>
          <a href="#" className="workspace-nav-link workspace-nav-muted">
            <span className="workspace-nav-icon">C</span>
            <span>Calendars</span>
          </a>
        </nav>

        <div className="workspace-nav-group-label">DATABASE</div>
        <nav className="workspace-nav">
          <NavLink to="/analytics" className={({ isActive }) => `workspace-nav-link ${isActive ? 'active' : 'workspace-nav-muted'}`}>
            <span className="workspace-nav-icon">A</span>
            <span>Analytics</span>
          </NavLink>
          <a href="#" className="workspace-nav-link workspace-nav-muted">
            <span className="workspace-nav-icon">C</span>
            <span>Contacts</span>
          </a>
          <a href="#" className="workspace-nav-link workspace-nav-muted">
            <span className="workspace-nav-icon">C</span>
            <span>Companies</span>
          </a>
        </nav>

        <nav className="workspace-nav workspace-nav-secondary">
          <a href="#" className="workspace-nav-link workspace-nav-muted">
            <span className="workspace-nav-icon">I</span>
            <span>Integrations</span>
          </a>
          <a href="#" className="workspace-nav-link workspace-nav-muted">
            <span className="workspace-nav-icon">S</span>
            <span>Settings</span>
          </a>
        </nav>

        <div className="workspace-sidebar-footer">
          <div className="workspace-team-row">
            <span className="workspace-team-badge">M</span>
            <span>Marketing Team's</span>
          </div>
          <Button variant="secondary" className="workspace-logout-btn" onClick={handleLogout}>Logout</Button>
        </div>
      </aside>

      <main className="workspace-main">
        <header className="workspace-header">
          <div className="workspace-search-wrap">
            <input className="workspace-search" placeholder="Search" />
          </div>
          <div className="workspace-user">
            <span className="workspace-help">Help Center</span>
            <div className="workspace-user-avatar">{firstName.slice(0, 1).toUpperCase()}</div>
            <span className="workspace-user-name">{firstName}</span>
          </div>
        </header>

        <div className="workspace-content">
          <div className="workspace-page-head">
            <div>
              <h1 className="workspace-page-title">{title}</h1>
              {subtitle ? <div className="muted-text">{subtitle}</div> : null}
            </div>
            {action}
          </div>
          {children}
        </div>
      </main>

      <NotificationsModal isOpen={showNotifications} onClose={() => setShowNotifications(false)} />
    </div>
  );
}
