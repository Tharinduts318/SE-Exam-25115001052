import { useEffect, useMemo, useState } from 'react';
import { getNotesApi } from '../api/notes';
import AppLayout from '../layout/AppLayout';

const agendaItems = [
  'Meeting with Client',
  'Meeting with Client',
  'Meeting with Client',
  'Meeting with Client'
];

const peopleRows = [
  ['Robert Fox', 'robertfox@example.com', '(671) 555-0110', 'Employee', 'Austin', 'Male'],
  ['Cody Fisher', 'codyfisher@example.com', '(505) 555-0125', 'Customers', 'Orange', 'Male'],
  ['Albert Flores', 'albertflores@example.com', '(704) 555-0123', 'Customers', 'Pembroke', 'Female'],
  ['Floyd Miles', 'floydmiles@example.com', '(405) 555-0128', 'Employee', 'Fairfield', 'Male'],
  ['Arlene McCoy', 'arlenemccoy@example.com', '(219) 555-0114', 'Partners', 'Toledo', 'Female']
];

const companyRows = [
  ['Product Hunt', 'Web Design', 'New York City, NY', 'Active'],
  ['Google', 'Search Engine', 'New York City, NY', 'Active'],
  ['Wordpress', 'Web Development', 'New York City, NY', 'Active'],
  ['Tripadvisor', 'Travel Reviews', 'New York City, NY', 'Lead'],
  ['Slack', 'Communication', 'New York City, NY', 'Lead']
];

const chartBars = [78, 46, 62, 68, 74, 41, 64, 50, 72, 54, 82, 65];

export default function DashboardPage() {
  const [notes, setNotes] = useState([]);

  useEffect(() => {
    getNotesApi().then(({ notes }) => setNotes(notes)).catch(() => setNotes([]));
  }, []);

  const stats = useMemo(() => ({
    pending: notes.filter((n) => n.status === 'Pending').length,
    company: 43,
    contact: 162,
    sentMail: 1251
  }), [notes]);

  return (
    <AppLayout title="Dashboard" subtitle="" action={null}>
      <div className="dash-wrap">
        <section className="dash-kpi-grid">
          <article className="dash-kpi-card">
            <p className="dash-kpi-label">Email Sent</p>
            <h3 className="dash-kpi-value">{stats.sentMail.toLocaleString()} Mail</h3>
          </article>
          <article className="dash-kpi-card">
            <p className="dash-kpi-label">Active Company</p>
            <h3 className="dash-kpi-value">{stats.company} Company</h3>
          </article>
          <article className="dash-kpi-card">
            <p className="dash-kpi-label">Total Contact</p>
            <h3 className="dash-kpi-value">{stats.contact} Contact</h3>
          </article>
          <article className="dash-kpi-card">
            <p className="dash-kpi-label">Ongoing Task</p>
            <h3 className="dash-kpi-value">{Math.max(stats.pending, 5)} Task</h3>
          </article>
        </section>

        <section className="dash-mid-grid">
          <article className="dash-panel">
            <h3 className="dash-panel-title">Upcoming Agenda</h3>
            <div className="dash-agenda-list">
              {agendaItems.map((item, idx) => (
                <div className="dash-agenda-item" key={`${item}-${idx}`}>
                  <span className="dash-agenda-time">11:00 - 12:00 Feb 2, 2019</span>
                  <strong>{item}</strong>
                  <span className="dash-agenda-copy">This monthly progress agenda</span>
                </div>
              ))}
            </div>
          </article>

          <article className="dash-panel dash-chart-panel">
            <div className="dash-chart-head">
              <div>
                <h3 className="dash-panel-title">Average Email Open Rate</h3>
                <div className="dash-chart-stat">64,23% <span className="dash-stat-up">+12%</span></div>
                <p className="dash-chart-sub">Average Open Rate</p>
              </div>
              <div className="dash-chart-filters">
                <button type="button" className="notes-outline-btn">January, 2023 - December, 2023</button>
                <button type="button" className="notes-outline-btn">Month</button>
              </div>
            </div>
            <div className="dash-bar-chart">
              {chartBars.map((val, idx) => (
                <div className="dash-bar-col" key={`${idx}`}>
                  <div className={`dash-bar ${idx === 6 ? 'active' : ''}`} style={{ height: `${val}%` }} />
                  <span className="dash-bar-month">{['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][idx]}</span>
                </div>
              ))}
            </div>
          </article>
        </section>

        <section className="dash-panel">
          <div className="dash-table-head">
            <h3 className="dash-panel-title">People</h3>
            <div className="dash-table-actions">
              <input className="workspace-search dash-small-search" placeholder="Search" />
              <button type="button" className="notes-outline-btn">Sort By</button>
              <button type="button" className="notes-outline-btn">Filter</button>
            </div>
          </div>
          <div className="dash-table-wrap">
            <table className="dash-table">
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Phone</th>
                  <th>Category</th>
                  <th>Location</th>
                  <th>Gender</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {peopleRows.map((row) => (
                  <tr key={row[1]}>
                    <td>{row[0]}</td>
                    <td>{row[1]}</td>
                    <td>{row[2]}</td>
                    <td><span className="dash-badge">{row[3]}</span></td>
                    <td>{row[4]}</td>
                    <td>{row[5]}</td>
                    <td><button type="button" className="dash-call-btn">Call</button></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className="dash-bottom-grid">
          <article className="dash-panel">
            <div className="dash-table-head">
              <h3 className="dash-panel-title">Companies</h3>
              <div className="dash-table-actions">
                <input className="workspace-search dash-small-search" placeholder="Search" />
                <button type="button" className="notes-outline-btn">Sort By</button>
                <button type="button" className="notes-outline-btn">Filter</button>
              </div>
            </div>
            <div className="dash-table-wrap">
              <table className="dash-table">
                <thead>
                  <tr>
                    <th>Companies Name</th>
                    <th>Industry</th>
                    <th>Location</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {companyRows.map((row) => (
                    <tr key={row[0]}>
                      <td>{row[0]}</td>
                      <td>{row[1]}</td>
                      <td>{row[2]}</td>
                      <td><span className={`dash-badge ${row[3] === 'Active' ? 'active' : 'lead'}`}>{row[3]}</span></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </article>

          <article className="dash-panel dash-donut-panel">
            <h3 className="dash-panel-title">Company Categories</h3>
            <div className="dash-donut-wrap">
              <div className="dash-donut">
                <div className="dash-donut-hole">
                  <strong>341</strong>
                  <span>Companies</span>
                </div>
              </div>
              <ul className="dash-legend">
                <li>Agency</li>
                <li>Marketing</li>
                <li>Communication</li>
                <li>Web Development</li>
                <li>Travel</li>
              </ul>
            </div>
          </article>
        </section>
      </div>
    </AppLayout>
  );
}
