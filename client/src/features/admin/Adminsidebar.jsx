import React from 'react'
import { Link } from 'react-router-dom'

const Adminsidebar = () => {
    return (
        <aside id="qa-sidebar">
            <div className="qa-logo">
                <div className="qa-logo-icon">Q</div>
                <div>
                    <div className="qa-logo-text">QAMaster</div>
                    <div className="qa-logo-sub">Admin Panel</div>
                </div>
            </div>
            <nav className="qa-nav">
                <div className="qa-nav-section">Overview</div>
                <div className="qa-nav-item" onclick="qaNav('dashboard',this)">
                    <i className="fas fa-tachometer-alt" aria-hidden="true" />
                    <span>Dashboard</span>
                </div>
                <div className="qa-nav-section">Masters</div>
                {/* SITES dropdown */}
                <div className="qa-nav-dropdown open" id="sitesDropdown">
                    <div className="qa-nav-item" onclick="toggleSitesDropdown(event)">
                        <i className="fas fa-building" aria-hidden="true" />
                        <span>Sites</span>
                        <span className="qa-badge">12</span>
                        <i
                            className="fas fa-chevron-down qa-dropdown-arrow"
                            aria-hidden="true"
                        />
                    </div>
                    <div className="qa-dropdown-menu">
                        <Link to={"/admin/all-sites"} className="qa-nav-item qa-active" onclick="qaNav('sites',this)">
                            <i className="fas fa-list-ul" />
                            <span>All Sites</span>
                        </Link>
                        <Link to={"/admin/create-site"} className="qa-nav-item" onclick="qaNav('sites-create',this)">
                            <i className="fas fa-plus-circle" />
                            <span>Create Site</span>
                        </Link>
                    </div>
                </div>
                <div className="qa-nav-item" onclick="qaNav('bu',this)">
                    <i className="fas fa-building-community" aria-hidden="true" />
                    <span>Business Units</span>
                    <span className="qa-badge">8</span>
                </div>
                <div className="qa-nav-item" onclick="qaNav('periods',this)">
                    <i className="fas fa-calendar-alt" aria-hidden="true" />
                    <span>Periods</span>
                </div>
                <div className="qa-nav-item" onclick="qaNav('users',this)">
                    <i className="fas fa-users" aria-hidden="true" />
                    <span>Users</span>
                    <span className="qa-badge">24</span>
                </div>
                <div className="qa-nav-section">Reports</div>
                <div className="qa-nav-item" onclick="qaNav('activity',this)">
                    <i className="fas fa-activity" aria-hidden="true" />
                    <span>Activity Log</span>
                </div>
                <div className="qa-nav-item" onclick="qaNav('settings',this)">
                    <i className="fas fa-cog" aria-hidden="true" />
                    <span>Settings</span>
                </div>
            </nav>
            <div className="qa-sidebar-footer">
                <div className="qa-avatar">AD</div>
                <div>
                    <div className="qa-user-name">Admin User</div>
                    <div className="qa-user-role">Super Admin</div>
                </div>
            </div>
        </aside>



    )
}

export default Adminsidebar
