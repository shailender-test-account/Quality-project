import React, { useState } from 'react';


const Viewallsites = () => {
  // ──────────────────────────────────────────────
  // DATA
  // ──────────────────────────────────────────────
  const [sites, setSites] = useState([
    { _id:"6a41418bee2941bd78b6b319", siteCode:"MUM-01", siteName:"Mumbai Plant",    location:"Mumbai",    status:"Active",   isActive:true,  createdAt:"2026-06-28T15:45:15.327Z", updatedAt:"2026-06-28T15:45:15.327Z" },
    { _id:"6a41418bee2941bd78b6b320", siteCode:"DEL-01", siteName:"Delhi HQ",        location:"New Delhi", status:"Active",   isActive:true,  createdAt:"2026-06-25T10:20:00.000Z", updatedAt:"2026-06-26T08:00:00.000Z" },
    { _id:"6a41418bee2941bd78b6b321", siteCode:"BLR-01", siteName:"Bengaluru Tech",  location:"Bengaluru", status:"Active",   isActive:true,  createdAt:"2026-06-20T09:10:00.000Z", updatedAt:"2026-06-20T09:10:00.000Z" },
    { _id:"6a41418bee2941bd78b6b322", siteCode:"CHN-01", siteName:"Chennai Depot",   location:"Chennai",   status:"Inactive", isActive:false, createdAt:"2026-05-15T07:30:00.000Z", updatedAt:"2026-06-01T11:00:00.000Z" },
    { _id:"6a41418bee2941bd78b6b323", siteCode:"HYD-01", siteName:"Hyderabad Office",location:"Hyderabad", status:"Active",   isActive:true,  createdAt:"2026-04-10T13:00:00.000Z", updatedAt:"2026-06-10T13:00:00.000Z" },
    { _id:"6a41418bee2941bd78b6b324", siteCode:"PUN-01", siteName:"Pune Factory",    location:"Pune",      status:"Inactive", isActive:false, createdAt:"2026-03-01T08:00:00.000Z", updatedAt:"2026-05-20T08:00:00.000Z" },
  ]);

  const [expandedRows, setExpandedRows] = useState(new Set());
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  
  // Modal states
  const [viewModalOpen, setViewModalOpen] = useState(false);
  const [editModalOpen, setEditModalOpen] = useState(false);
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const [selectedSiteId, setSelectedSiteId] = useState(null);
  const [isAddMode, setIsAddMode] = useState(false);
  
  // Edit form state
  const [editForm, setEditForm] = useState({
    _id: '',
    siteCode: '',
    siteName: '',
    location: '',
    status: 'Active'
  });

  // ──────────────────────────────────────────────
  // HELPERS
  // ──────────────────────────────────────────────
  const fmtDate = (iso) => {
    const d = new Date(iso);
    return d.toLocaleDateString('en-IN', { day:'2-digit', month:'short', year:'numeric' })
         + ' ' + d.toLocaleTimeString('en-IN', { hour:'2-digit', minute:'2-digit', hour12:true });
  };

  const getFilteredSites = () => {
    const q = searchQuery.toLowerCase();
    const sf = statusFilter;
    return sites.filter(s => {
      const matchQ = !q || s.siteCode.toLowerCase().includes(q) || s.siteName.toLowerCase().includes(q) || s.location.toLowerCase().includes(q);
      const matchSF = !sf || s.status === sf;
      return matchQ && matchSF;
    });
  };

  // ──────────────────────────────────────────────
  // EXPAND
  // ──────────────────────────────────────────────
  const toggleExpand = (id, e) => {
    if (e) e.stopPropagation();
    const newExpanded = new Set(expandedRows);
    if (newExpanded.has(id)) {
      newExpanded.delete(id);
    } else {
      newExpanded.add(id);
    }
    setExpandedRows(newExpanded);
  };

  // ──────────────────────────────────────────────
  // MODAL HELPERS
  // ──────────────────────────────────────────────
  const openModal = (setter) => setter(true);
  const closeModal = (setter) => setter(false);

  // VIEW
  const openView = (id) => {
    setSelectedSiteId(id);
    openModal(setViewModalOpen);
  };

  const switchToEdit = () => {
    closeModal(setViewModalOpen);
    openEdit(selectedSiteId);
  };

  // EDIT
  const openEdit = (id) => {
    const s = sites.find(x => x._id === id);
    if (!s) return;
    setIsAddMode(false);
    setEditForm({
      _id: s._id,
      siteCode: s.siteCode,
      siteName: s.siteName,
      location: s.location,
      status: s.status
    });
    setSelectedSiteId(id);
    openModal(setEditModalOpen);
  };

  // ADD
  const openAddModal = () => {
    setIsAddMode(true);
    setEditForm({
      _id: '',
      siteCode: '',
      siteName: '',
      location: '',
      status: 'Active'
    });
    openModal(setEditModalOpen);
  };

  const saveEdit = () => {
    const { siteCode, siteName, location, status, _id } = editForm;
    if (!siteCode || !siteName) {
      showToast('Site Code and Name are required.', 'error');
      return;
    }

    if (isAddMode) {
      const newSite = {
        _id: 'gen_' + Date.now(),
        siteCode, siteName, location,
        status, isActive: status === 'Active',
        createdAt: new Date().toISOString(), updatedAt: new Date().toISOString()
      };
      setSites([newSite, ...sites]);
      showToast(`Site "${siteName}" created successfully!`, 'success');
    } else {
      const s = sites.find(x => x._id === _id);
      if (s) {
        s.siteCode = siteCode;
        s.siteName = siteName;
        s.location = location;
        s.status = status;
        s.isActive = status === 'Active';
        s.updatedAt = new Date().toISOString();
        setSites([...sites]);
        showToast(`Site "${siteName}" updated successfully!`, 'success');
      }
    }
    closeModal(setEditModalOpen);
  };

  // DELETE
  const openDelete = (id) => {
    setSelectedSiteId(id);
    openModal(setDeleteModalOpen);
  };

  const confirmDelete = () => {
    if (!selectedSiteId) return;
    const s = sites.find(x => x._id === selectedSiteId);
    const newSites = sites.filter(x => x._id !== selectedSiteId);
    const newExpanded = new Set(expandedRows);
    newExpanded.delete(selectedSiteId);
    setSites(newSites);
    setExpandedRows(newExpanded);
    closeModal(setDeleteModalOpen);
    showToast(s ? `Site "${s.siteName}" deleted.` : 'Site deleted.', 'error');
  };

  // ──────────────────────────────────────────────
  // TOAST
  // ──────────────────────────────────────────────
  const [toasts, setToasts] = useState([]);

  const showToast = (msg, type = 'success') => {
    const id = Date.now();
    setToasts([...toasts, { id, msg, type }]);
    setTimeout(() => {
      setToasts(prev => prev.filter(t => t.id !== id));
    }, 3500);
  };

  // ──────────────────────────────────────────────
  // RENDER
  // ──────────────────────────────────────────────
  const filteredSites = getFilteredSites();
  const active = sites.filter(s => s.isActive).length;
  const inactive = sites.filter(s => !s.isActive).length;
  const locs = new Set(sites.map(s => s.location)).size;

  const selectedSite = sites.find(s => s._id === selectedSiteId);

  return (
    <div>
      {/* ═══ SIDEBAR ═══ */}
     

      {/* ═══ MAIN ═══ */}
      <div className="tablelist-main">

      
        {/* CONTENT */}
        <div className="tablelist-content">


          {/* table card */}
          <div className="tablelist-card">
            <div className="tablelist-card-header">
              <div>
                <div className="tablelist-card-title"><i className="fas fa-building" style={{color:'var(--qa-accent)',marginRight:'6px'}}></i>All Sites</div>
                <div className="tablelist-card-sub"><i className="fas fa-database" style={{marginRight:'4px'}}></i>siteCode · siteName · location · status · createdAt</div>
              </div>
            </div>

            {/* toolbar */}
            <div className="tablelist-toolbar">
              <div className="tablelist-search-wrap">
                <i className="fas fa-search"></i>
                <input 
                  className="tablelist-search" 
                  placeholder="Search by code, name or location…" 
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
              <select 
                className="tablelist-filter-select" 
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
              >
                <option value="">All Status</option>
                <option value="Active">Active</option>
                <option value="Inactive">Inactive</option>
              </select>
              <button className="tablelist-btn tablelist-btn-outline" style={{fontSize:'11px'}}>
                <i className="fas fa-sync-alt"></i> Refresh
              </button>
            </div>

            <div className="tablelist-table-wrap">
              <table className="tablelist-table" id="sitesTable">
                <thead>
                  <tr>
                    <th className="tablelist-expand-cell"></th>
                    <th>#</th>
                    <th>Site Code</th>
                    <th>Site Name</th>
                    <th>Location</th>
                    <th>Status</th>
                    <th>Is Active</th>
                    <th>Created At</th>
                    <th className="tablelist-center">Actions</th>
                  </tr>
                </thead>
                <tbody id="tableBody">
                  {filteredSites.map((s, idx) => {
                    const isExp = expandedRows.has(s._id);
                    return (
                      <React.Fragment key={s._id}>
                        <tr className={`tablelist-data-row ${isExp ? 'tablelist-expanded' : ''}`} id={`row-${s._id}`}>
                          <td className="tablelist-expand-cell">
                            <span className="tablelist-expand-icon" onClick={(e) => toggleExpand(s._id, e)} title="Expand row">
                              <i className="fas fa-chevron-right"></i>
                            </span>
                          </td>
                          <td style={{color:'var(--qa-muted)',fontSize:'12px'}}>{idx + 1}</td>
                          <td><span className="tablelist-site-code-chip"><i className="fas fa-tag" style={{fontSize:'9px'}}></i>{s.siteCode}</span></td>
                          <td><span style={{fontWeight:'500'}}>{s.siteName}</span></td>
                          <td><i className="fas fa-map-marker-alt" style={{color:'var(--qa-muted)',fontSize:'11px',marginRight:'5px'}}></i>{s.location}</td>
                          <td>
                            <span className={`tablelist-pill ${s.isActive ? 'tablelist-active' : 'tablelist-inactive'}`}>
                              <span className={`tablelist-status-dot ${s.isActive ? 'tablelist-active' : 'tablelist-inactive'}`}></span>
                              {s.status}
                            </span>
                          </td>
                          <td>
                            <span style={{display:'inline-flex',alignItems:'center',gap:'5px',fontSize:'12px',color:s.isActive ? '#3ecf8e' : '#e34948'}}>
                              <i className={`fas ${s.isActive ? 'fa-check-circle' : 'fa-times-circle'}`}></i>
                              {s.isActive ? 'Yes' : 'No'}
                            </span>
                          </td>
                          <td style={{fontSize:'12px',color:'var(--qa-muted)'}}>{fmtDate(s.createdAt)}</td>
                          <td>
                            <div className="tablelist-action-wrap" style={{justifyContent:'center'}}>
                              <button className="tablelist-action-btn tablelist-view" onClick={() => openView(s._id)} title="View"><i className="fas fa-eye"></i></button>
                              <button className="tablelist-action-btn tablelist-edit" onClick={() => openEdit(s._id)} title="Edit"><i className="fas fa-edit"></i></button>
                              <button className="tablelist-action-btn tablelist-delete" onClick={() => openDelete(s._id)} title="Delete"><i className="fas fa-trash-alt"></i></button>
                            </div>
                          </td>
                        </tr>
                        <tr className={`tablelist-expand-row ${isExp ? 'tablelist-open' : ''}`} id={`expand-${s._id}`}>
                          <td colSpan="9">
                            <div className="tablelist-expand-inner">
                              <div className="tablelist-expand-field">
                                <div className="tablelist-expand-label">Document ID (_id)</div>
                                <div className="tablelist-expand-value tablelist-mono">{s._id}</div>
                              </div>
                              <div className="tablelist-expand-field">
                                <div className="tablelist-expand-label">Site Code</div>
                                <div className="tablelist-expand-value">{s.siteCode}</div>
                              </div>
                              <div className="tablelist-expand-field">
                                <div className="tablelist-expand-label">Site Name</div>
                                <div className="tablelist-expand-value">{s.siteName}</div>
                              </div>
                              <div className="tablelist-expand-field">
                                <div className="tablelist-expand-label">Location</div>
                                <div className="tablelist-expand-value">{s.location}</div>
                              </div>
                              <div className="tablelist-expand-field">
                                <div className="tablelist-expand-label">Status</div>
                                <div className="tablelist-expand-value">
                                  <span className={`tablelist-pill ${s.isActive ? 'tablelist-active' : 'tablelist-inactive'}`} style={{fontSize:'10px'}}>
                                    <span className={`tablelist-status-dot ${s.isActive ? 'tablelist-active' : 'tablelist-inactive'}`}></span>
                                    {s.status}
                                  </span>
                                </div>
                              </div>
                              <div className="tablelist-expand-field">
                                <div className="tablelist-expand-label">isActive (bool)</div>
                                <div className="tablelist-expand-value tablelist-mono">{String(s.isActive)}</div>
                              </div>
                              <div className="tablelist-expand-divider"></div>
                              <div className="tablelist-expand-field">
                                <div className="tablelist-expand-label">Created At</div>
                                <div className="tablelist-expand-value tablelist-mono">{s.createdAt}</div>
                              </div>
                              <div className="tablelist-expand-field">
                                <div className="tablelist-expand-label">Updated At</div>
                                <div className="tablelist-expand-value tablelist-mono">{s.updatedAt}</div>
                              </div>
                              <div className="tablelist-expand-field">
                                <div className="tablelist-expand-label">__v</div>
                                <div className="tablelist-expand-value tablelist-mono">0</div>
                              </div>
                            </div>
                          </td>
                        </tr>
                      </React.Fragment>
                    );
                  })}
                </tbody>
              </table>
            </div>

            <div className="tablelist-pagination">
              <div className="tablelist-page-info">Showing 1–{filteredSites.length} of {sites.length} sites</div>
              <div className="tablelist-page-btns">
                <button className="tablelist-page-btn"><i className="fas fa-chevron-left"></i></button>
                <button className="tablelist-page-btn tablelist-active">1</button>
                <button className="tablelist-page-btn">2</button>
                <button className="tablelist-page-btn"><i className="fas fa-chevron-right"></i></button>
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* ═══ VIEW MODAL ═══ */}
      {viewModalOpen && selectedSite && (
        <div className="tablelist-modal-backdrop tablelist-open" onClick={(e) => {
          if (e.target === e.currentTarget) closeModal(setViewModalOpen);
        }}>
          <div className="tablelist-modal" style={{width:'520px'}}>
            <div className="tablelist-modal-header">
              <div className="tablelist-modal-title"><i className="fas fa-eye" style={{color:'var(--qa-blue)'}}></i> Site Details</div>
              <button className="tablelist-modal-close" onClick={() => closeModal(setViewModalOpen)}><i className="fas fa-times"></i></button>
            </div>
            <div id="viewModalBody">
              <div className="tablelist-detail-row"><div className="tablelist-detail-label">_id</div><div className="tablelist-detail-val" style={{fontFamily:'monospace',fontSize:'12px',color:'var(--qa-muted)'}}>{selectedSite._id}</div></div>
              <div className="tablelist-detail-row"><div className="tablelist-detail-label">Site Code</div><div className="tablelist-detail-val"><span className="tablelist-site-code-chip">{selectedSite.siteCode}</span></div></div>
              <div className="tablelist-detail-row"><div className="tablelist-detail-label">Site Name</div><div className="tablelist-detail-val">{selectedSite.siteName}</div></div>
              <div className="tablelist-detail-row"><div className="tablelist-detail-label">Location</div><div className="tablelist-detail-val">{selectedSite.location}</div></div>
              <div className="tablelist-detail-row"><div className="tablelist-detail-label">Status</div><div className="tablelist-detail-val"><span className={`tablelist-pill ${selectedSite.isActive?'tablelist-active':'tablelist-inactive'}`} style={{fontSize:'11px'}}><span className={`tablelist-status-dot ${selectedSite.isActive?'tablelist-active':'tablelist-inactive'}`}></span>{selectedSite.status}</span></div></div>
              <div className="tablelist-detail-row"><div className="tablelist-detail-label">isActive</div><div className="tablelist-detail-val" style={{fontFamily:'monospace',color:selectedSite.isActive?'#3ecf8e':'#e34948'}}>{String(selectedSite.isActive)}</div></div>
              <div className="tablelist-detail-row"><div className="tablelist-detail-label">Created At</div><div className="tablelist-detail-val" style={{fontSize:'12px',color:'var(--qa-muted)'}}>{fmtDate(selectedSite.createdAt)}</div></div>
              <div className="tablelist-detail-row"><div className="tablelist-detail-label">Updated At</div><div className="tablelist-detail-val" style={{fontSize:'12px',color:'var(--qa-muted)'}}>{fmtDate(selectedSite.updatedAt)}</div></div>
            </div>
            <div className="tablelist-modal-footer">
              <button className="tablelist-btn tablelist-btn-outline" onClick={() => closeModal(setViewModalOpen)}>Close</button>
              <button className="tablelist-btn tablelist-btn-amber" onClick={switchToEdit}><i className="fas fa-edit"></i> Edit</button>
            </div>
          </div>
        </div>
      )}

      {/* ═══ EDIT / ADD MODAL ═══ */}
      {editModalOpen && (
        <div className="tablelist-modal-backdrop tablelist-open" onClick={(e) => {
          if (e.target === e.currentTarget) closeModal(setEditModalOpen);
        }}>
          <div className="tablelist-modal">
            <div className="tablelist-modal-header">
              <div className="tablelist-modal-title" id="editModalTitle">
                <i className={`fas ${isAddMode ? 'fa-plus-circle' : 'fa-edit'}`} style={{color: isAddMode ? 'var(--qa-accent)' : 'var(--qa-amber)'}}></i> 
                {isAddMode ? ' Add New Site' : ' Edit Site'}
              </div>
              <button className="tablelist-modal-close" onClick={() => closeModal(setEditModalOpen)}><i className="fas fa-times"></i></button>
            </div>
            <div className="tablelist-modal-grid">
              <div className="tablelist-modal-field">
                <label className="tablelist-modal-label">Site Code *</label>
                <input 
                  className="tablelist-modal-input" 
                  placeholder="e.g. MUM-01" 
                  value={editForm.siteCode}
                  onChange={(e) => setEditForm({...editForm, siteCode: e.target.value})}
                />
              </div>
              <div className="tablelist-modal-field">
                <label className="tablelist-modal-label">Site Name *</label>
                <input 
                  className="tablelist-modal-input" 
                  placeholder="e.g. Mumbai Plant" 
                  value={editForm.siteName}
                  onChange={(e) => setEditForm({...editForm, siteName: e.target.value})}
                />
              </div>
              <div className="tablelist-modal-field">
                <label className="tablelist-modal-label">Location</label>
                <input 
                  className="tablelist-modal-input" 
                  placeholder="City name" 
                  value={editForm.location}
                  onChange={(e) => setEditForm({...editForm, location: e.target.value})}
                />
              </div>
              <div className="tablelist-modal-field">
                <label className="tablelist-modal-label">Status</label>
                <select 
                  className="tablelist-modal-select" 
                  value={editForm.status}
                  onChange={(e) => setEditForm({...editForm, status: e.target.value})}
                >
                  <option value="Active">Active</option>
                  <option value="Inactive">Inactive</option>
                </select>
              </div>
            </div>
            <div className="tablelist-modal-footer">
              <button className="tablelist-btn tablelist-btn-outline" onClick={() => closeModal(setEditModalOpen)}>Cancel</button>
              <button className="tablelist-btn tablelist-btn-primary" onClick={saveEdit}>
                <i className="fas fa-save"></i> {isAddMode ? 'Create Site' : 'Save Changes'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ═══ DELETE MODAL ═══ */}
      {deleteModalOpen && selectedSite && (
        <div className="tablelist-modal-backdrop tablelist-open" onClick={(e) => {
          if (e.target === e.currentTarget) closeModal(setDeleteModalOpen);
        }}>
          <div className="tablelist-modal" style={{width:'400px'}}>
            <div className="tablelist-modal-header">
              <div className="tablelist-modal-title"><i className="fas fa-trash-alt" style={{color:'var(--qa-red)'}}></i> Delete Site</div>
              <button className="tablelist-modal-close" onClick={() => closeModal(setDeleteModalOpen)}><i className="fas fa-times"></i></button>
            </div>
            <div className="tablelist-delete-body">
              <div className="tablelist-delete-icon"><i className="fas fa-exclamation-triangle"></i></div>
              <div className="tablelist-delete-msg">Are you sure you want to delete <strong>"{selectedSite.siteName} ({selectedSite.siteCode})"</strong>?</div>
              <div className="tablelist-delete-sub">This action cannot be undone.</div>
            </div>
            <div className="tablelist-modal-footer" style={{justifyContent:'center',marginTop:'24px'}}>
              <button className="tablelist-btn tablelist-btn-outline" onClick={() => closeModal(setDeleteModalOpen)}>Cancel</button>
              <button className="tablelist-btn tablelist-btn-danger" onClick={confirmDelete}><i className="fas fa-trash-alt"></i> Yes, Delete</button>
            </div>
          </div>
        </div>
      )}

      {/* TOAST */}
      <div className="tablelist-toast-container">
        {toasts.map(toast => (
          <div key={toast.id} className={`tablelist-toast ${toast.type}`}>
            <i className={`fas ${toast.type === 'success' ? 'fa-check-circle' : toast.type === 'error' ? 'fa-times-circle' : 'fa-info-circle'}`} 
               style={{color: toast.type === 'success' ? 'var(--qa-accent)' : toast.type === 'error' ? 'var(--qa-red)' : 'var(--qa-blue)'}}></i> 
            {toast.msg}
          </div>
        ))}
      </div>
    </div>
  );
};

export default Viewallsites;