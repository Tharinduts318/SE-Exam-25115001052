import { useState } from 'react';

export default function TaskDetailsModal({ task, onClose }) {
  const [checklists, setChecklists] = useState([
    {
      id: 'c1',
      title: 'Task Checklist',
      items: [
        { id: 'ci1', text: 'Prepare Design Document', done: false },
        { id: 'ci2', text: 'Document Signature', done: false },
        { id: 'ci3', text: 'Pitch Deck Presentation Design', done: false }
      ]
    },
    {
      id: 'c2',
      title: 'Daily Sprint',
      items: [
        { id: 'di1', text: 'Prepare Design Document', done: false },
        { id: 'di2', text: 'Document Signature', done: false }
      ]
    }
  ]);

  const [activities] = useState([
    {
      id: 'a1',
      author: 'Frank Edward',
      action: 'mentioned you in a comment in Design Team Reports',
      comment: '@briant have you update this design so we can use it on next meeting?',
      time: '10 minutes ago',
      team: 'Design Team'
    },
    {
      id: 'a2',
      author: 'James Wong',
      action: 'Changed the due date of Monthly Team Meeting to Sep 12',
      time: 'Aug 24',
      team: 'Design Team'
    }
  ]);

  const toggleCheckitem = (checklistId, itemId) => {
    setChecklists(checklists.map(cl => 
      cl.id === checklistId 
        ? { ...cl, items: cl.items.map(i => i.id === itemId ? { ...i, done: !i.done } : i) }
        : cl
    ));
  };

  const members = ['A', 'B', 'C'];

  return (
    <div className="task-details-overlay" onClick={onClose}>
      <div className="task-details-modal" onClick={(e) => e.stopPropagation()}>
        <div className="task-details-head">
          <h2 className="task-details-title">{task.title}</h2>
          <button type="button" className="task-details-close" onClick={onClose}>✕</button>
        </div>

        <div className="task-details-content">
          <div className="task-details-main">
            <section className="task-details-section">
              <h4>Description</h4>
              <p>Monthly Product Discussion by Design and Marketing Teams with CEO to Plan our future products sales and reports</p>
            </section>

            {checklists.map(cl => (
              <section key={cl.id} className="task-details-section">
                <details open>
                  <summary>{cl.title}</summary>
                  <div className="task-checklist">
                    {cl.items.map(item => (
                      <label key={item.id} className="task-check-item">
                        <input 
                          type="checkbox"
                          checked={item.done}
                          onChange={() => toggleCheckitem(cl.id, item.id)}
                        />
                        <span>{item.text}</span>
                        <button type="button" className="task-item-menu">⋮</button>
                      </label>
                    ))}
                    <button type="button" className="task-add-item">+ Add Item</button>
                  </div>
                </details>
              </section>
            ))}

            <button type="button" className="task-add-checklist">+ Add New Checklist</button>

            <section className="task-details-section">
              <div className="task-activity-head">
                <h4>Activity</h4>
                <button type="button" className="task-hide-activity">Hide Activity Details</button>
              </div>
              <div className="task-activity-list">
                {activities.map(act => (
                  <div key={act.id} className="task-activity-item">
                    <div className="task-activity-avatar">
                      {act.author.charAt(0)}
                    </div>
                    <div className="task-activity-body">
                      <strong>{act.author}</strong>
                      <span className="task-activity-action">{act.action}</span>
                      {act.comment && (
                        <div className="task-activity-comment">
                          <p>{act.comment}</p>
                          <span className="task-activity-hint">@briant</span>
                        </div>
                      )}
                      <div className="task-activity-meta">
                        <span>{act.time}</span>
                        {act.team && <span className="task-activity-team">{act.team}</span>}
                      </div>
                    </div>
                    <button type="button" className="task-activity-menu">⋮</button>
                  </div>
                ))}
              </div>
              <textarea className="task-comment-input" placeholder="Add Your Comment" />
            </section>
          </div>

          <div className="task-details-sidebar">
            <div className="task-details-block">
              <label className="task-block-label">Member</label>
              <div className="task-members">
                {members.map((m, i) => (
                  <span key={i} className="task-member-avatar">{m}</span>
                ))}
                <button type="button" className="task-add-member">+</button>
              </div>
            </div>

            <div className="task-details-block">
              <label className="task-block-label">Due Date</label>
              <div className="task-due-date">
                <input type="date" defaultValue="2023-01-24" />
              </div>
            </div>

            <div className="task-details-block">
              <label className="task-block-label">Labels</label>
              <div className="task-labels">
                <span className="task-label-badge">Internal</span>
                <span className="task-label-badge">Marketing</span>
                <button type="button" className="task-add-label">+</button>
              </div>
            </div>

            <div className="task-details-block">
              <label className="task-block-label">Attachment</label>
              <button type="button" className="task-add-attachment">+</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
