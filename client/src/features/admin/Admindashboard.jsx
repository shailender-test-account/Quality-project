import React from 'react';

const Admindashboard = () => {
  return (
    <div className="qa-page qa-visible" id="qa-page-dashboard">
      {/* Top Stats Row */}
      <div className="qa-stats-row">
        <div className="qa-stat" style={{ '--c1': '#00c9a7', '--c2': '#3ecf8e' }}>
          <div className="qa-stat-icon" style={{ background: 'rgba(0,201,167,.1)', color: 'var(--qa-accent)' }}>
            <i className="ti ti-building-factory" aria-hidden="true"></i>
          </div>
          <div className="qa-stat-label">Total Sites</div>
          <div className="qa-stat-val" id="d-sites">12</div>
          <div className="qa-stat-delta up">
            <i className="ti ti-trending-up"></i> +2 this month
          </div>
        </div>

        <div className="qa-stat" style={{ '--c1': '#378ADD', '--c2': '#1447a3' }}>
          <div className="qa-stat-icon" style={{ background: 'rgba(55,138,221,.1)', color: '#378ADD' }}>
            <i className="ti ti-building-community" aria-hidden="true"></i>
          </div>
          <div className="qa-stat-label">Business Units</div>
          <div className="qa-stat-val" id="d-bu">8</div>
          <div className="qa-stat-delta up">
            <i className="ti ti-trending-up"></i> +1 this week
          </div>
        </div>

        <div className="qa-stat" style={{ '--c1': '#eda100', '--c2': '#c98500' }}>
          <div className="qa-stat-icon" style={{ background: 'rgba(237,161,0,.1)', color: '#eda100' }}>
            <i className="ti ti-calendar" aria-hidden="true"></i>
          </div>
          <div className="qa-stat-label">Active Periods</div>
          <div className="qa-stat-val">6</div>
          <div className="qa-stat-delta">
            <i className="ti ti-minus"></i> No change
          </div>
        </div>

        <div className="qa-stat" style={{ '--c1': '#e34948', '--c2': '#a32d2d' }}>
          <div className="qa-stat-icon" style={{ background: 'rgba(227,73,72,.1)', color: '#e34948' }}>
            <i className="ti ti-users" aria-hidden="true"></i>
          </div>
          <div className="qa-stat-label">Total Users</div>
          <div className="qa-stat-val" id="d-users">24</div>
          <div className="qa-stat-delta up">
            <i className="ti ti-trending-up"></i> +3 new
          </div>
        </div>
      </div>

      {/* Charts Grid */}
      <div className="qa-grid-2">
        <div className="qa-card">
          <div className="qa-card-header">
            <div>
              <div className="qa-card-title">User distribution by role</div>
              <div className="qa-card-sub">Across all sites</div>
            </div>
          </div>
          <div className="qa-chart-wrap">
            <canvas 
              id="qa-role-chart" 
              role="img"
              aria-label="Bar chart of user distribution by role"
            >
              Admin: 4, Manager: 8, Analyst: 7, Viewer: 5
            </canvas>
          </div>
          <div style={{ display: 'flex', gap: '14px', marginTop: '12px', flexWrap: 'wrap' }}>
            <span style={{ display: 'flex', alignItems: 'center', gap: '5px', fontSize: '11px', color: 'var(--qa-muted)' }}>
              <span style={{ width: '8px', height: '8px', borderRadius: '2px', background: '#2a78d6', display: 'inline-block' }}></span>
              Admin 4
            </span>
            <span style={{ display: 'flex', alignItems: 'center', gap: '5px', fontSize: '11px', color: 'var(--qa-muted)' }}>
              <span style={{ width: '8px', height: '8px', borderRadius: '2px', background: '#1baf7a', display: 'inline-block' }}></span>
              Manager 8
            </span>
            <span style={{ display: 'flex', alignItems: 'center', gap: '5px', fontSize: '11px', color: 'var(--qa-muted)' }}>
              <span style={{ width: '8px', height: '8px', borderRadius: '2px', background: '#eda100', display: 'inline-block' }}></span>
              Analyst 7
            </span>
            <span style={{ display: 'flex', alignItems: 'center', gap: '5px', fontSize: '11px', color: 'var(--qa-muted)' }}>
              <span style={{ width: '8px', height: '8px', borderRadius: '2px', background: '#e34948', display: 'inline-block' }}></span>
              Viewer 5
            </span>
          </div>
        </div>

        <div className="qa-card">
          <div className="qa-card-header">
            <div>
              <div className="qa-card-title">Sites activity (last 6 months)</div>
              <div className="qa-card-sub">Active vs inactive</div>
            </div>
          </div>
          <div className="qa-chart-wrap">
            <canvas id="qa-sites-chart" role="img" aria-label="Line chart of site activity over 6 months">
              Jan-Jun data
            </canvas>
          </div>
        </div>
      </div>

      {/* Timeline & Quick Stats Grid */}
      <div className="qa-grid-2">
        <div className="qa-card">
          <div className="qa-card-header">
            <div className="qa-card-title">Recent activity</div>
            <button className="qa-btn qa-btn-outline" style={{ fontSize: '11px', padding: '4px 10px' }}>
              View all
            </button>
          </div>
          <ul className="qa-timeline">
            <li className="qa-tl-item">
              <div className="qa-tl-dot" style={{ background: 'rgba(0,201,167,.1)', color: 'var(--qa-accent)' }}>
                <i className="ti ti-user-plus" aria-hidden="true"></i>
              </div>
              <div className="qa-tl-content">
                <div className="qa-tl-title">New user "rahul.sharma" created</div>
                <div className="qa-tl-time">2 min ago · Admin</div>
              </div>
            </li>
            <li className="qa-tl-item">
              <div className="qa-tl-dot" style={{ background: 'rgba(55,138,221,.1)', color: '#378ADD' }}>
                <i className="ti ti-building-factory" aria-hidden="true"></i>
              </div>
              <div className="qa-tl-content">
                <div className="qa-tl-title">Site "Delhi-02" status toggled active</div>
                <div className="qa-tl-time">18 min ago · Admin</div>
              </div>
            </li>
            <li className="qa-tl-item">
              <div className="qa-tl-dot" style={{ background: 'rgba(237,161,0,.1)', color: '#eda100' }}>
                <i className="ti ti-calendar" aria-hidden="true"></i>
              </div>
              <div className="qa-tl-content">
                <div className="qa-tl-title">Period "Jun 2026" created</div>
                <div className="qa-tl-time">1 hr ago · Admin</div>
              </div>
            </li>
            <li className="qa-tl-item">
              <div className="qa-tl-dot" style={{ background: 'rgba(62,207,142,.1)', color: '#3ecf8e' }}>
                <i className="ti ti-building-community" aria-hidden="true"></i>
              </div>
              <div className="qa-tl-content">
                <div className="qa-tl-title">BU "Finance" linked to Mumbai site</div>
                <div className="qa-tl-time">3 hr ago · Admin</div>
              </div>
            </li>
          </ul>
        </div>

        <div className="qa-card">
          <div className="qa-card-header">
            <div className="qa-card-title">Quick stats</div>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '12px', marginBottom: '5px' }}>
                <span style={{ color: 'var(--qa-muted)' }}>Active sites</span>
                <span style={{ color: 'var(--qa-text)', fontWeight: 600 }}>10 / 12</span>
              </div>
              <div className="qa-progress">
                <div className="qa-progress-fill" style={{ width: '83%', background: 'var(--qa-accent)' }}></div>
              </div>
            </div>

            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '12px', marginBottom: '5px' }}>
                <span style={{ color: 'var(--qa-muted)' }}>Active business units</span>
                <span style={{ color: 'var(--qa-text)', fontWeight: 600 }}>7 / 8</span>
              </div>
              <div className="qa-progress">
                <div className="qa-progress-fill" style={{ width: '87%', background: '#378ADD' }}></div>
              </div>
            </div>

            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '12px', marginBottom: '5px' }}>
                <span style={{ color: 'var(--qa-muted)' }}>Active users</span>
                <span style={{ color: 'var(--qa-text)', fontWeight: 600 }}>20 / 24</span>
              </div>
              <div className="qa-progress">
                <div className="qa-progress-fill" style={{ width: '83%', background: '#eda100' }}></div>
              </div>
            </div>

            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '12px', marginBottom: '5px' }}>
                <span style={{ color: 'var(--qa-muted)' }}>Current period coverage</span>
                <span style={{ color: 'var(--qa-text)', fontWeight: 600 }}>6 / 6</span>
              </div>
              <div className="qa-progress">
                <div className="qa-progress-fill" style={{ width: '100%', background: '#3ecf8e' }}></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Admindashboard;
