import { useState } from 'react';
import AppLayout from '../layout/AppLayout';

export default function AnalyticsPage() {
  const [activeTab, setActiveTab] = useState('activity');

  const topCompanies = [
    { id: 1, name: 'Product Hunt', logo: 'P', color: '#FF6B3D', trend: 'up', count: 5 },
    { id: 2, name: 'Google', logo: 'G', color: '#4285F4', trend: 'up', count: 2 },
    { id: 3, name: 'Wordpress', logo: 'W', color: '#21759B', trend: 'down', count: 1 },
    { id: 4, name: 'Tripadvisor', logo: 'T', color: '#003580', trend: 'down', count: 3 },
    { id: 5, name: 'Slack', logo: 'S', color: '#E01E5A', trend: 'down', count: 2 },
    { id: 6, name: 'Zendesk', logo: 'Z', color: '#003329', trend: 'down', count: 3 },
  ];

  const activeProjectsData = [
    { month: 'Jan', value: 53 },
    { month: 'Feb', value: 78 },
    { month: 'Mar', value: 65 },
    { month: 'Apr', value: 42 },
    { month: 'May', value: 88 },
    { month: 'Jun', value: 72 },
    { month: 'Jul', value: 95 },
    { month: 'Aug', value: 68 },
    { month: 'Sep', value: 71 },
    { month: 'Oct', value: 82 },
    { month: 'Nov', value: 58 },
    { month: 'Dec', value: 90 },
  ];

  const companyCategories = [
    { name: 'Agency', percentage: 75, value: 57 },
    { name: 'Development', percentage: 52, value: 38 },
    { name: 'Marketing', percentage: 68, value: 25 },
    { name: 'Marketing', percentage: 42, value: 25 },
    { name: 'Communication', percentage: 52, value: 38 },
    { name: 'Web Development', percentage: 34, value: 13 },
    { name: 'Web Development', percentage: 34, value: 13 },
    { name: 'Travel Agency', percentage: 29, value: 11 },
  ];

  const projectTargetData = [
    { day: 'Sun', value: 45 },
    { day: 'Mon', value: 72 },
    { day: 'Tue', value: 38 },
    { day: 'Wed', value: 64 },
    { day: 'Thu', value: 52 },
    { day: 'Fri', value: 48 },
    { day: 'Sat', value: 78 },
  ];

  const maxProjectTarget = Math.max(...projectTargetData.map(d => d.value));

  return (
    <AppLayout title="Analytics" subtitle="">
      <div className="analytics-page">
        <div className="analytics-tabs">
          <button 
            className={`analytics-tab ${activeTab === 'sales' ? 'active' : ''}`}
            onClick={() => setActiveTab('sales')}
          >
            $ Sales
          </button>
          <button 
            className={`analytics-tab ${activeTab === 'activity' ? 'active' : ''}`}
            onClick={() => setActiveTab('activity')}
          >
            ⊙ Activity
          </button>
        </div>

        <div className="analytics-grid">
        {/* Completed Tasks Card */}
        <div className="analytics-card">
          <div className="analytics-card-label">Completed Task</div>
          <div className="analytics-card-value">21 Task</div>
          <button className="analytics-view-all">View All</button>
        </div>

        {/* Active Projects Card */}
        <div className="analytics-card analytics-card-wide">
          <div className="analytics-card-header">
            <div>
              <div className="analytics-card-label">Active Projects</div>
              <div className="analytics-card-value">68 Projects <span className="analytics-trend">+12%</span></div>
            </div>
            <div className="analytics-controls">
              <select className="analytics-date-range">
                <option>January, 2023 - December, 2023</option>
              </select>
              <select className="analytics-period">
                <option>Month</option>
              </select>
            </div>
          </div>

          <div className="analytics-chart">
            <div className="chart-y-axis">
              <div>100</div>
              <div>50</div>
              <div>25</div>
              <div>0</div>
            </div>
            <div className="chart-area">
              <svg viewBox="0 0 800 200" preserveAspectRatio="xMidYMid meet" className="line-chart">
                <polyline
                  points="10,120 80,70 150,110 220,160 290,40 360,90 430,20 500,130 570,120 640,70 710,140 770,50"
                  fill="none"
                  stroke="#1F2937"
                  strokeWidth="2.5"
                />
                <circle cx="290" cy="40" r="4" fill="#1F2937" />
              </svg>
            </div>
            <div className="chart-x-axis">
              {activeProjectsData.map(d => <div key={d.month}>{d.month}</div>)}
            </div>
          </div>
        </div>

        {/* Top Companies */}
        <div className="analytics-card">
          <div className="analytics-card-label">Top Companies</div>
          <div className="analytics-companies-list">
            {topCompanies.map((company, idx) => (
              <div key={company.id} className="company-row">
                <div className="company-rank">{idx + 1}.</div>
                <div 
                  className="company-logo"
                  style={{ backgroundColor: company.color }}
                >
                  {company.logo}
                </div>
                <div className="company-name">{company.name}</div>
                <div className={`company-trend ${company.trend}`}>
                  {company.trend === 'up' ? '↑' : '↓'} {company.count}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Active Companies */}
        <div className="analytics-card analytics-card-wide">
          <div className="analytics-card-header">
            <div>
              <div className="analytics-card-label">Active Companies</div>
              <div className="analytics-card-value">341 Companies <span className="analytics-trend">+12%</span></div>
            </div>
            <select className="analytics-period">
              <option>Year</option>
            </select>
          </div>
          <div className="analytics-bar-chart-grid">
            {companyCategories.map((cat, idx) => (
              <div key={idx} className="bar-row">
                <div className="bar-label">{cat.name}</div>
                <div className="bar-container">
                  <div 
                    className="bar-fill" 
                    style={{ width: cat.percentage + '%' }}
                  ></div>
                </div>
                <div className="bar-value">{cat.value}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Project Target This Week */}
        <div className="analytics-card analytics-card-wide">
          <div className="analytics-card-label">Completed Project Target This Week</div>
          <div className="analytics-bar-chart-vertical">
            {projectTargetData.map((data) => (
              <div key={data.day} className="vertical-bar-container">
                <div 
                  className="vertical-bar" 
                  style={{ height: (data.value / maxProjectTarget * 100) + '%' }}
                ></div>
                <div className="vertical-bar-label">{data.day}</div>
              </div>
            ))}
          </div>
        </div>
        </div>
      </div>
    </AppLayout>
  );
}
