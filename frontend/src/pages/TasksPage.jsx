import { useState } from 'react';
import AppLayout from '../layout/AppLayout';
import TaskDetailsModal from '../components/TaskDetailsModal';

const columns = [
  {
    key: 'planned',
    title: 'Planned',
    countLabel: '3 open tasks',
    dotClass: 'task-col-dot-yellow',
    items: [
      {
        id: 'p1',
        tags: ['Internal', 'Marketing', 'Urgent'],
        title: 'Monthly Product Discussion',
        due: '24 Jan 2023',
        metricA: '10/124',
        metricB: 5,
        metricC: 19
      },
      {
        id: 'p2',
        tags: ['Marketing', 'Event', 'Urgent'],
        title: 'Update New Social Media Post',
        due: '18 Jan 2023',
        metricA: '12/52',
        metricB: 1,
        metricC: 1
      },
      {
        id: 'p3',
        tags: ['Internal', 'Document', 'Marketing'],
        title: 'Input Data for Monthly Sales Revenue',
        due: '31 Jan 2023',
        metricA: '4/5',
        metricB: 2,
        metricC: 0
      }
    ]
  },
  {
    key: 'upcoming',
    title: 'Upcoming',
    countLabel: '5 open tasks',
    dotClass: 'task-col-dot-blue',
    items: [
      {
        id: 'u1',
        tags: ['Report', 'Event', 'Urgent'],
        title: 'Create Monthly Revenue Recap for All Product Linear',
        due: '11 Jan 2023',
        metricA: '4/12',
        metricB: 0,
        metricC: 1
      },
      {
        id: 'u2',
        tags: ['Report', 'Document', 'Marketing'],
        title: 'Uploading New Items to Marketplace',
        due: '09 Jan 2023',
        metricA: '12/64',
        metricB: 1,
        metricC: 23
      },
      {
        id: 'u3',
        tags: ['Internal', 'Marketing', 'Urgent'],
        title: 'Monthly Product Discussion',
        due: '12 Jan 2023',
        metricA: '3/4',
        metricB: 2,
        metricC: 51
      },
      {
        id: 'u4',
        tags: ['Marketing', 'Event', 'Urgent'],
        title: 'Update New Social Media Post',
        due: '15 Jan 2023',
        metricA: '0/12',
        metricB: 4,
        metricC: 3
      },
      {
        id: 'u5',
        tags: ['Marketing', 'Event', 'Urgent'],
        title: 'Input Data for Monthly Sales Revenue',
        due: '15 Jan 2023',
        metricA: '3/4',
        metricB: 1,
        metricC: 15
      }
    ]
  },
  {
    key: 'completed',
    title: 'Completed',
    countLabel: '2 completed tasks',
    dotClass: 'task-col-dot-green',
    items: [
      {
        id: 'c1',
        tags: ['Report', 'Document', 'Marketing'],
        title: 'Uploading New Items to Marketplace',
        due: '09 Jan 2023',
        metricA: '2/15',
        metricB: 12,
        metricC: 1
      },
      {
        id: 'c2',
        tags: ['Internal', 'Document', 'Marketing'],
        title: 'Input Data for Monthly Sales Revenue',
        due: '13 Jan 2023',
        metricA: '1/53',
        metricB: 2,
        metricC: 21
      }
    ]
  }
];

function TaskTags({ tags }) {
  return (
    <div className="task-tags-row">
      {tags.map((tag) => (
        <span key={`${tag}`} className="task-tag">{tag}</span>
      ))}
      <span className="task-menu">...</span>
    </div>
  );
}

function AvatarStack() {
  return (
    <div className="task-avatar-stack">
      <span className="task-avatar">A</span>
      <span className="task-avatar">B</span>
      <span className="task-avatar">C</span>
    </div>
  );
}

function TaskCard({ item, onSelect }) {
  return (
    <article className="task-card" onClick={() => onSelect(item)}>
      <TaskTags tags={item.tags} />
      <h3 className="task-card-title">{item.title}</h3>
      <div className="task-card-meta">
        <span>Due Date {item.due}</span>
        <span>{item.metricA}</span>
      </div>
      <div className="task-card-footer">
        <AvatarStack />
        <div className="task-card-stats">
          <span>{item.metricB}</span>
          <span>{item.metricC}</span>
        </div>
      </div>
    </article>
  );
}

function TaskColumn({ col, onSelectTask }) {
  return (
    <section className="task-column">
      <div className="task-column-head">
        <div className="task-column-title-wrap">
          <span className={`task-col-dot ${col.dotClass}`} />
          <h2 className="task-column-title">{col.title}</h2>
          <span className="task-column-count">{col.countLabel}</span>
        </div>
      </div>

      <button type="button" className="task-create-btn">+ Create Task</button>

      <div className="task-column-list">
        {col.items.map((item) => (
          <TaskCard key={item.id} item={item} onSelect={onSelectTask} />
        ))}
      </div>
    </section>
  );
}

export default function TasksPage() {
  const [selectedTask, setSelectedTask] = useState(null);

  return (
    <AppLayout
      title="Task"
      subtitle=""
      action={(
        <div className="notes-actions">
          <button type="button" className="notes-outline-btn">Sort By</button>
          <button type="button" className="notes-outline-btn">Filter</button>
          <button type="button" className="notes-solid-btn">+ Add Task</button>
        </div>
      )}
    >
      <div className="task-view-tabs">
        <button type="button" className="task-view-tab">List</button>
        <button type="button" className="task-view-tab active">Kanban</button>
        <button type="button" className="task-view-tab">Table</button>
      </div>

      <div className="task-board">
        {columns.map((col) => (
          <TaskColumn key={col.key} col={col} onSelectTask={setSelectedTask} />
        ))}
      </div>

      {selectedTask && <TaskDetailsModal task={selectedTask} onClose={() => setSelectedTask(null)} />}
    </AppLayout>
  );
}
