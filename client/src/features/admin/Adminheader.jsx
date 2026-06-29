import React from 'react'

const Adminheader = () => {
    return (
        <div id="qa-topbar">
            <div style={{ flex: 1 }}>
                <div className="qa-page-title" id="qa-page-title">
                    Dashboard
                </div>
                <div className="qa-page-sub" id="qa-page-sub">
                    Master data overview
                </div>
            </div>
            <div className="qa-search-wrap">
                <i className="ti ti-search" aria-hidden="true" />
                <input className="qa-search" placeholder="Search..." aria-label="Search" />
            </div>
            <div className="qa-topbar-actions">
                <div className="qa-notif" title="Notifications">
                    <i className="ti ti-bell" aria-hidden="true" />
                    <div className="qa-notif-dot" />
                </div>
                <button className="qa-tb-btn primary" id="qa-add-btn" onclick="qaAddNew()">
                    <i className="ti ti-plus" aria-hidden="true" /> Add New
                </button>
            </div>
        </div>

    )
}

export default Adminheader
