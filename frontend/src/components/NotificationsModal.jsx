import { useState } from 'react';

export default function NotificationsModal({ isOpen, onClose }) {
  const [activeTab, setActiveTab] = useState('all');

  const notifications = [
    {
      id: 1,
      type: 'mention',
      user: 'Frank Edward',
      action: 'mentioned you in a comment in',
      target: 'Design Team Reports',
      quote: '@briand have you update this design so we can use it on next meeting?',
      timestamp: '3 hours ago',
      team: 'Design Team',
      isRead: false,
    },
    {
      id: 2,
      type: 'request',
      user: 'Elsa Wright',
      action: 'Asking for edit access in',
      target: 'Monthly Team Progress',
      timestamp: 'Yesterday',
      team: 'Marketing Team',
      isRead: false,
      hasActions: true,
    },
    {
      id: 3,
      type: 'mention',
      user: 'James Wong',
      action: 'mentioned you in a comment in',
      target: 'Monthly Team Meeting',
      quote: '@briand let\'s we plan all this event by now',
      timestamp: 'Aug 24',
      team: 'Design Team',
      isRead: true,
    },
  ];

  if (!isOpen) return null;

  const filteredNotifications =
    activeTab === 'all' ? notifications : activeTab === 'tasks' ? notifications.slice(1) : [];

  return (
    <div className="notifications-overlay" onClick={onClose}>
      <div className="notifications-modal" onClick={(e) => e.stopPropagation()}>
        <div className="notifications-head">
          <h3 className="notifications-title">Notifications</h3>
          <button className="notifications-close" onClick={onClose}>×</button>
        </div>

        <div className="notifications-tabs">
          <button 
            className={`notifications-tab ${activeTab === 'all' ? 'active' : ''}`}
            onClick={() => setActiveTab('all')}
          >
            All
            <span className="notifications-badge">12</span>
          </button>
          <button 
            className={`notifications-tab ${activeTab === 'tasks' ? 'active' : ''}`}
            onClick={() => setActiveTab('tasks')}
          >
            Tasks
          </button>
          <button 
            className={`notifications-tab ${activeTab === 'archived' ? 'active' : ''}`}
            onClick={() => setActiveTab('archived')}
          >
            Archived
          </button>
        </div>

        <div className="notifications-toolbar">
          <button className="notifications-mark-read">Mark all as Read</button>
          <div className="notifications-toolbar-icons">
            <button className="notifications-icon-btn">≡</button>
            <button className="notifications-icon-btn">⚙</button>
          </div>
        </div>

        <div className="notifications-list">
          {filteredNotifications.map((notification) => (
            <div key={notification.id} className="notification-item">
              <div className="notification-avatar">{notification.user.charAt(0)}</div>
              <div className="notification-content">
                <div className="notification-header">
                  <strong>{notification.user}</strong>
                  <span className="notification-action">{notification.action}</span>
                  <strong>{notification.target}</strong>
                </div>

                {notification.quote && (
                  <div className="notification-quote">
                    <div className="quote-line"></div>
                    <div className="quote-text">{notification.quote}</div>
                  </div>
                )}

                {notification.hasActions && (
                  <div className="notification-actions">
                    <button className="notification-btn decline">× Decline</button>
                    <button className="notification-btn accept">✓ Accept</button>
                  </div>
                )}

                <div className="notification-meta">
                  <span className="notification-time">{notification.timestamp}</span>
                  <span className="notification-team">| {notification.team}</span>
                </div>
              </div>

              {!notification.isRead && <div className="notification-unread"></div>}
            </div>
          ))}
        </div>

        <button className="notifications-see-all">See all notifications</button>
      </div>
    </div>
  );
}
