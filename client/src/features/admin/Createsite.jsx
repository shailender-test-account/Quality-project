






// import React, { useState, useCallback, useMemo } from 'react';
// import { addSite } from '../../services/adminservices.js';

// const Createsite = () => {
//     const [formData, setFormData] = useState({
//         siteCode: '',
//         siteName: '',
//         location: '',
//         status: 'Active', // Changed from isActive to status
//         street: '',
//         city: '',
//         state: '',
//         country: '',
//         zipCode: ''
//     });

//     const [loading, setLoading] = useState(false);
//     const [toast, setToast] = useState(null);

//     // Memoized toast configuration
//     const showToast = useCallback((message, type = 'success') => {
//         setToast({ message, type });
//         setTimeout(() => {
//             setToast(null);
//         }, 3000);
//     }, []);

//     // Handle input changes with useCallback
//     const handleChange = useCallback((e) => {
//         const { id, value } = e.target;
//         setFormData(prev => ({
//             ...prev,
//             [id]: value
//         }));
//     }, []);

//     // Handle form reset
//     const handleReset = useCallback(() => {
//         setFormData({
//             siteCode: '',
//             siteName: '',
//             location: '',
//             status: 'Active',
//             street: '',
//             city: '',
//             state: '',
//             country: '',
//             zipCode: ''
//         });
//     }, []);

//     // Handle form submission
//     const handleSubmit = useCallback(async (e) => {
//         e.preventDefault();
        
//         // Validate required fields
//         if (!formData.siteCode.trim() || !formData.siteName.trim()) {
//             showToast('Site Code and Site Name are required!', 'error');
//             return;
//         }

//         setLoading(true);

//         // Prepare data according to schema - ONLY send fields that match the schema
//         const siteData = {
//             siteCode: formData.siteCode.trim().toUpperCase(),
//             siteName: formData.siteName.trim(),
//             location: formData.location.trim() || undefined,
//             address: {
//                 street: formData.street.trim() || undefined,
//                 city: formData.city.trim() || undefined,
//                 state: formData.state.trim() || undefined,
//                 country: formData.country.trim() || undefined,
//                 zipCode: formData.zipCode.trim() || undefined
//             },
//             // Send ONLY status with correct capitalization
//             status: formData.status // This will be "Active" or "Inactive"
//             // DO NOT send isActive - let the schema handle it with default
//         };

//         // Remove undefined values to clean the data
//         Object.keys(siteData).forEach(key => {
//             if (siteData[key] === undefined) {
//                 delete siteData[key];
//             }
//         });

//         // Clean address object
//         if (siteData.address) {
//             Object.keys(siteData.address).forEach(key => {
//                 if (siteData.address[key] === undefined) {
//                     delete siteData.address[key];
//                 }
//             });
//             // If address is empty, remove it entirely
//             if (Object.keys(siteData.address).length === 0) {
//                 delete siteData.address;
//             }
//         }

//         try {
//             const response = await addSite(siteData);
            
//             if (response.success) {
//                 showToast(`Site "${response.data.siteName}" created successfully!`, 'success');
//                 // Reset form after successful creation
//                 handleReset();
//             } else {
//                 showToast(response.message || 'Failed to create site', 'error');
//             }
//         } catch (error) {
//             console.error('Error creating site:', error);
//             const errorMessage = error.response?.data?.message || error.message || 'Failed to create site. Please try again.';
//             showToast(errorMessage, 'error');
//         } finally {
//             setLoading(false);
//         }
//     }, [formData, handleReset, showToast]);

//     // Memoized form values for performance
//     const formValues = useMemo(() => formData, [formData]);

//     return (
//         <div className="qa-page qa-visible" id="qa-page-sites-create">
//             {/* Toast Notification */}
//             {toast && (
//                 <div 
//                     className={`qa-toast qa-toast-${toast.type}`}
//                     style={{
//                         position: 'fixed',
//                         top: '20px',
//                         right: '20px',
//                         zIndex: 9999,
//                         animation: 'slideInRight 0.3s ease-out',
//                         padding: '16px 24px',
//                         borderRadius: '8px',
//                         backgroundColor: toast.type === 'success' ? '#10b981' : '#ef4444',
//                         color: 'white',
//                         boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)',
//                         maxWidth: '400px',
//                         display: 'flex',
//                         alignItems: 'center',
//                         gap: '10px'
//                     }}
//                 >
//                     <i className={`fas ${toast.type === 'success' ? 'fa-check-circle' : 'fa-exclamation-circle'}`} />
//                     <span>{toast.message}</span>
//                 </div>
//             )}

//             <style jsx>{`
//                 @keyframes slideInRight {
//                     from {
//                         transform: translateX(100%);
//                         opacity: 0;
//                     }
//                     to {
//                         transform: translateX(0);
//                         opacity: 1;
//                     }
//                 }
//                 @keyframes slideOutRight {
//                     from {
//                         transform: translateX(0);
//                         opacity: 1;
//                     }
//                     to {
//                         transform: translateX(100%);
//                         opacity: 0;
//                     }
//                 }
//                 .qa-toast {
//                     animation: slideInRight 0.3s ease-out;
//                 }
//                 .qa-toast-exiting {
//                     animation: slideOutRight 0.3s ease-in forwards;
//                 }
//                 .qa-btn-primary:disabled {
//                     opacity: 0.6;
//                     cursor: not-allowed;
//                 }
//                 .qa-spinner {
//                     animation: spin 1s linear infinite;
//                 }
//                 @keyframes spin {
//                     from { transform: rotate(0deg); }
//                     to { transform: rotate(360deg); }
//                 }
//             `}</style>

//             <div className="qa-card">
//                 <div className="qa-card-header">
//                     <div className="qa-card-title">
//                         <i
//                             className="fas fa-plus-circle"
//                             style={{ color: "var(--qa-accent)" }}
//                         />{" "}
//                         Create New Site
//                     </div>
//                     <button
//                         className="qa-btn qa-btn-outline"
//                         style={{ padding: "4px 10px", fontSize: 11 }}
//                         onClick={() => window.qaNav?.('sites', null)}
//                     >
//                         <i className="fas fa-arrow-left" /> Back to Sites
//                     </button>
//                 </div>
//                 <form id="createSiteForm" onSubmit={handleSubmit}>
//                     <div className="qa-form-grid">
//                         <div className="qa-form-group">
//                             <label className="qa-label">Site Code *</label>
//                             <input
//                                 className="qa-input"
//                                 id="siteCode"
//                                 placeholder="e.g. DEL-01"
//                                 required
//                                 value={formValues.siteCode}
//                                 onChange={handleChange}
//                                 disabled={loading}
//                             />
//                         </div>
//                         <div className="qa-form-group">
//                             <label className="qa-label">Site Name *</label>
//                             <input
//                                 className="qa-input"
//                                 id="siteName"
//                                 placeholder="e.g. Delhi HQ"
//                                 required
//                                 value={formValues.siteName}
//                                 onChange={handleChange}
//                                 disabled={loading}
//                             />
//                         </div>
//                         <div className="qa-form-group">
//                             <label className="qa-label">Location (City)</label>
//                             <input
//                                 className="qa-input"
//                                 id="location"
//                                 placeholder="e.g. New Delhi"
//                                 value={formValues.location}
//                                 onChange={handleChange}
//                                 disabled={loading}
//                             />
//                         </div>
//                         <div className="qa-form-group">
//                             <label className="qa-label">Status</label>
//                             <select 
//                                 className="qa-select" 
//                                 id="status"
//                                 value={formValues.status}
//                                 onChange={handleChange}
//                                 disabled={loading}
//                             >
//                                 <option value="Active">Active</option>
//                                 <option value="Inactive">Inactive</option>
//                             </select>
//                         </div>
//                         <div className="qa-form-group full">
//                             <label className="qa-label">Street</label>
//                             <input
//                                 className="qa-input"
//                                 id="street"
//                                 placeholder="Street address"
//                                 value={formValues.street}
//                                 onChange={handleChange}
//                                 disabled={loading}
//                             />
//                         </div>
//                         <div className="qa-form-group">
//                             <label className="qa-label">City</label>
//                             <input 
//                                 className="qa-input" 
//                                 id="city" 
//                                 placeholder="City"
//                                 value={formValues.city}
//                                 onChange={handleChange}
//                                 disabled={loading}
//                             />
//                         </div>
//                         <div className="qa-form-group">
//                             <label className="qa-label">State</label>
//                             <input 
//                                 className="qa-input" 
//                                 id="state" 
//                                 placeholder="State"
//                                 value={formValues.state}
//                                 onChange={handleChange}
//                                 disabled={loading}
//                             />
//                         </div>
//                         <div className="qa-form-group">
//                             <label className="qa-label">Country</label>
//                             <input 
//                                 className="qa-input" 
//                                 id="country" 
//                                 placeholder="Country"
//                                 value={formValues.country}
//                                 onChange={handleChange}
//                                 disabled={loading}
//                             />
//                         </div>
//                         <div className="qa-form-group">
//                             <label className="qa-label">Zip / Postal</label>
//                             <input 
//                                 className="qa-input" 
//                                 id="zipCode" 
//                                 placeholder="Zip code"
//                                 value={formValues.zipCode}
//                                 onChange={handleChange}
//                                 disabled={loading}
//                             />
//                         </div>
//                     </div>
//                     <div style={{ display: "flex", gap: 10, marginTop: 18 }}>
//                         <button 
//                             type="submit" 
//                             className="qa-btn qa-btn-primary"
//                             disabled={loading}
//                         >
//                             {loading ? (
//                                 <>
//                                     <i className="fas fa-spinner qa-spinner" /> Creating...
//                                 </>
//                             ) : (
//                                 <>
//                                     <i className="fas fa-save" /> Create Site
//                                 </>
//                             )}
//                         </button>
//                         <button
//                             type="reset"
//                             className="qa-btn qa-btn-outline"
//                             onClick={handleReset}
//                             disabled={loading}
//                         >
//                             <i className="fas fa-undo-alt" /> Reset
//                         </button>
//                     </div>
//                 </form>
//             </div>
//         </div>
//     );
// };

// export default Createsite;





import React, { useState, useCallback, useMemo } from 'react';
import { addSite } from '../../services/adminservices.js';

const Createsite = () => {
    const [formData, setFormData] = useState({
        siteCode: '',
        siteName: '',
        location: '',
        status: 'Active',
        street: '',
        city: '',
        state: '',
        country: '',
        zipCode: ''
    });

    const [loading, setLoading] = useState(false);
    const [toast, setToast] = useState(null);
    const [validationErrors, setValidationErrors] = useState({});
    const [touchedFields, setTouchedFields] = useState({});

    // Memoized toast configuration
    const showToast = useCallback((message, type = 'success') => {
        setToast({ message, type });
        setTimeout(() => {
            setToast(null);
        }, 3000);
    }, []);

    // Validation function
    const validateField = useCallback((id, value) => {
        const errors = {};
        
        switch(id) {
            case 'siteCode':
                if (!value.trim()) {
                    errors.siteCode = 'Site Code is required';
                } else if (value.trim().length < 3) {
                    errors.siteCode = 'Site Code must be at least 3 characters';
                } else if (!/^[A-Za-z0-9-]+$/.test(value.trim())) {
                    errors.siteCode = 'Site Code can only contain letters, numbers, and hyphens';
                }
                break;
            case 'siteName':
                if (!value.trim()) {
                    errors.siteName = 'Site Name is required';
                } else if (value.trim().length < 2) {
                    errors.siteName = 'Site Name must be at least 2 characters';
                }
                break;
            case 'location':
                if (value.trim() && value.trim().length < 2) {
                    errors.location = 'Location must be at least 2 characters';
                }
                break;
            case 'zipCode':
                if (value.trim() && !/^[0-9]{5,10}$/.test(value.trim())) {
                    errors.zipCode = 'Zip code must be 5-10 digits';
                }
                break;
            default:
                break;
        }
        
        return errors;
    }, []);

    // Handle input changes with validation
    const handleChange = useCallback((e) => {
        const { id, value } = e.target;
        
        setFormData(prev => ({
            ...prev,
            [id]: value
        }));

        // Validate on change if field has been touched
        if (touchedFields[id]) {
            const errors = validateField(id, value);
            setValidationErrors(prev => ({
                ...prev,
                ...errors
            }));
        }
    }, [touchedFields, validateField]);

    // Handle field blur for validation
    const handleBlur = useCallback((e) => {
        const { id, value } = e.target;
        
        setTouchedFields(prev => ({
            ...prev,
            [id]: true
        }));

        const errors = validateField(id, value);
        setValidationErrors(prev => ({
            ...prev,
            ...errors
        }));
    }, [validateField]);

    // Validate all fields before submission
    const validateForm = useCallback(() => {
        const errors = {};
        const fields = ['siteCode', 'siteName', 'location', 'zipCode'];
        
        fields.forEach(field => {
            const value = formData[field];
            const fieldErrors = validateField(field, value);
            Object.assign(errors, fieldErrors);
        });

        setValidationErrors(errors);
        return Object.keys(errors).length === 0;
    }, [formData, validateField]);

    // Handle form reset
    const handleReset = useCallback(() => {
        setFormData({
            siteCode: '',
            siteName: '',
            location: '',
            status: 'Active',
            street: '',
            city: '',
            state: '',
            country: '',
            zipCode: ''
        });
        setValidationErrors({});
        setTouchedFields({});
    }, []);

    // Handle form submission
    const handleSubmit = useCallback(async (e) => {
        e.preventDefault();
        
        // Mark all fields as touched
        const allFields = {
            siteCode: true,
            siteName: true,
            location: true,
            street: true,
            city: true,
            state: true,
            country: true,
            zipCode: true
        };
        setTouchedFields(allFields);

        // Validate all fields
        if (!validateForm()) {
            showToast('Please fix all validation errors before submitting.', 'error');
            return;
        }

        setLoading(true);

        const siteData = {
            siteCode: formData.siteCode.trim().toUpperCase(),
            siteName: formData.siteName.trim(),
            location: formData.location.trim() || undefined,
            address: {
                street: formData.street.trim() || undefined,
                city: formData.city.trim() || undefined,
                state: formData.state.trim() || undefined,
                country: formData.country.trim() || undefined,
                zipCode: formData.zipCode.trim() || undefined
            },
            status: formData.status
        };

        Object.keys(siteData).forEach(key => {
            if (siteData[key] === undefined) {
                delete siteData[key];
            }
        });

        if (siteData.address) {
            Object.keys(siteData.address).forEach(key => {
                if (siteData.address[key] === undefined) {
                    delete siteData.address[key];
                }
            });
            if (Object.keys(siteData.address).length === 0) {
                delete siteData.address;
            }
        }

        try {
            const response = await addSite(siteData);
            
            if (response.success) {
                showToast(`Site "${response.data.siteName}" created successfully!`, 'success');
                handleReset();
            } else {
                showToast(response.message || 'Failed to create site', 'error');
            }
        } catch (error) {
            console.error('Error creating site:', error);
            const errorMessage = error.response?.data?.message || error.message || 'Failed to create site. Please try again.';
            showToast(errorMessage, 'error');
        } finally {
            setLoading(false);
        }
    }, [formData, handleReset, showToast, validateForm]);

    // Memoized form values for performance
    const formValues = useMemo(() => formData, [formData]);

    return (
        <div className="qa-page qa-visible" id="qa-page-sites-create">
            {/* Toast Notification */}
            {toast && (
                <div 
                    className={`qa-toast qa-toast-${toast.type}`}
                    style={{
                        position: 'fixed',
                        top: '20px',
                        right: '20px',
                        zIndex: 9999,
                        animation: 'slideInRight 0.3s ease-out',
                        padding: '16px 24px',
                        borderRadius: '8px',
                        backgroundColor: toast.type === 'success' ? '#10b981' : '#ef4444',
                        color: 'white',
                        boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)',
                        maxWidth: '400px',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '10px'
                    }}
                >
                    <i className={`fas ${toast.type === 'success' ? 'fa-check-circle' : 'fa-exclamation-circle'}`} />
                    <span>{toast.message}</span>
                </div>
            )}

            <style jsx>{`
                @keyframes slideInRight {
                    from {
                        transform: translateX(100%);
                        opacity: 0;
                    }
                    to {
                        transform: translateX(0);
                        opacity: 1;
                    }
                }
                @keyframes slideOutRight {
                    from {
                        transform: translateX(0);
                        opacity: 1;
                    }
                    to {
                        transform: translateX(100%);
                        opacity: 0;
                    }
                }
                @keyframes shake {
                    0%, 100% { transform: translateX(0); }
                    25% { transform: translateX(-5px); }
                    75% { transform: translateX(5px); }
                }
                @keyframes fadeInDown {
                    from {
                        opacity: 0;
                        transform: translateY(-10px);
                    }
                    to {
                        opacity: 1;
                        transform: translateY(0);
                    }
                }
                @keyframes spin {
                    from { transform: rotate(0deg); }
                    to { transform: rotate(360deg); }
                }
                
                .qa-toast {
                    animation: slideInRight 0.3s ease-out;
                }
                .qa-toast-exiting {
                    animation: slideOutRight 0.3s ease-in forwards;
                }
                .qa-btn-primary:disabled {
                    opacity: 0.6;
                    cursor: not-allowed;
                }
                .qa-spinner {
                    animation: spin 1s linear infinite;
                }
                
                /* Validation styles */
                .qa-form-group {
                    position: relative;
                    margin-bottom: 20px;
                }
                
                .qa-input.error,
                .qa-select.error {
                    border-color: #ef4444 !important;
                    background-color: #fef2f2 !important;
                    animation: shake 0.3s ease-in-out;
                }
                
                .qa-input.success,
                .qa-select.success {
                    border-color: #10b981 !important;
                    background-color: #f0fdf4 !important;
                }
                
                .qa-input:focus.error {
                    box-shadow: 0 0 0 3px rgba(239, 68, 68, 0.1) !important;
                }
                
                .qa-input:focus.success {
                    box-shadow: 0 0 0 3px rgba(16, 185, 129, 0.1) !important;
                }
                
                .validation-message {
                    display: flex;
                    align-items: center;
                    gap: 6px;
                    margin-top: 6px;
                    font-size: 12px;
                    animation: fadeInDown 0.3s ease-out;
                    padding: 4px 8px;
                    border-radius: 4px;
                    background-color: #fef2f2;
                    color: #dc2626;
                }
                
                .validation-message i {
                    font-size: 12px;
                }
                
                .validation-message.success-message {
                    background-color: #f0fdf4;
                    color: #16a34a;
                }
                
                .form-group-icon {
                    position: absolute;
                    right: 12px;
                    top: 38px;
                    font-size: 14px;
                }
                
                .qa-label {
                    display: flex;
                    align-items: center;
                    gap: 4px;
                    font-weight: 500;
                    margin-bottom: 6px;
                }
                
                .qa-label .required-star {
                    color: #ef4444;
                    font-size: 16px;
                }
                
                .qa-form-grid .full {
                    grid-column: 1 / -1;
                }
            `}</style>

            <div className="qa-card">
                <div className="qa-card-header">
                    <div className="qa-card-title">
                        <i
                            className="fas fa-plus-circle"
                            style={{ color: "var(--qa-accent)" }}
                        />{" "}
                        Create New Site
                    </div>
                    <button
                        className="qa-btn qa-btn-outline"
                        style={{ padding: "4px 10px", fontSize: 11 }}
                        onClick={() => window.qaNav?.('sites', null)}
                    >
                        <i className="fas fa-arrow-left" /> Back to Sites
                    </button>
                </div>
                <form id="createSiteForm" onSubmit={handleSubmit}>
                    <div className="qa-form-grid">
                        <div className="qa-form-group">
                            <label className="qa-label">
                                Site Code <span className="required-star">*</span>
                            </label>
                            <input
                                className={`qa-input ${touchedFields.siteCode && validationErrors.siteCode ? 'error' : ''} ${touchedFields.siteCode && !validationErrors.siteCode && formData.siteCode ? 'success' : ''}`}
                                id="siteCode"
                                placeholder="e.g. DEL-01"
                                required
                                value={formValues.siteCode}
                                onChange={handleChange}
                                onBlur={handleBlur}
                                disabled={loading}
                            />
                            {touchedFields.siteCode && validationErrors.siteCode && (
                                <div className="validation-message">
                                    <i className="fas fa-exclamation-circle" />
                                    {validationErrors.siteCode}
                                </div>
                            )}
                            {touchedFields.siteCode && !validationErrors.siteCode && formData.siteCode && (
                                <div className="validation-message success-message">
                                    <i className="fas fa-check-circle" />
                                    Valid site code
                                </div>
                            )}
                        </div>
                        <div className="qa-form-group">
                            <label className="qa-label">
                                Site Name <span className="required-star">*</span>
                            </label>
                            <input
                                className={`qa-input ${touchedFields.siteName && validationErrors.siteName ? 'error' : ''} ${touchedFields.siteName && !validationErrors.siteName && formData.siteName ? 'success' : ''}`}
                                id="siteName"
                                placeholder="e.g. Delhi HQ"
                                required
                                value={formValues.siteName}
                                onChange={handleChange}
                                onBlur={handleBlur}
                                disabled={loading}
                            />
                            {touchedFields.siteName && validationErrors.siteName && (
                                <div className="validation-message">
                                    <i className="fas fa-exclamation-circle" />
                                    {validationErrors.siteName}
                                </div>
                            )}
                            {touchedFields.siteName && !validationErrors.siteName && formData.siteName && (
                                <div className="validation-message success-message">
                                    <i className="fas fa-check-circle" />
                                    Valid site name
                                </div>
                            )}
                        </div>
                        <div className="qa-form-group">
                            <label className="qa-label">Location (City)</label>
                            <input
                                className={`qa-input ${touchedFields.location && validationErrors.location ? 'error' : ''} ${touchedFields.location && !validationErrors.location && formData.location ? 'success' : ''}`}
                                id="location"
                                placeholder="e.g. New Delhi"
                                value={formValues.location}
                                onChange={handleChange}
                                onBlur={handleBlur}
                                disabled={loading}
                            />
                            {touchedFields.location && validationErrors.location && (
                                <div className="validation-message">
                                    <i className="fas fa-exclamation-circle" />
                                    {validationErrors.location}
                                </div>
                            )}
                        </div>
                        <div className="qa-form-group">
                            <label className="qa-label">Status</label>
                            <select 
                                className="qa-select" 
                                id="status"
                                value={formValues.status}
                                onChange={handleChange}
                                disabled={loading}
                            >
                                <option value="Active">Active</option>
                                <option value="Inactive">Inactive</option>
                            </select>
                        </div>
                        <div className="qa-form-group full">
                            <label className="qa-label">Street</label>
                            <input
                                className="qa-input"
                                id="street"
                                placeholder="Street address"
                                value={formValues.street}
                                onChange={handleChange}
                                disabled={loading}
                            />
                        </div>
                        <div className="qa-form-group">
                            <label className="qa-label">City</label>
                            <input 
                                className="qa-input" 
                                id="city" 
                                placeholder="City"
                                value={formValues.city}
                                onChange={handleChange}
                                disabled={loading}
                            />
                        </div>
                        <div className="qa-form-group">
                            <label className="qa-label">State</label>
                            <input 
                                className="qa-input" 
                                id="state" 
                                placeholder="State"
                                value={formValues.state}
                                onChange={handleChange}
                                disabled={loading}
                            />
                        </div>
                        <div className="qa-form-group">
                            <label className="qa-label">Country</label>
                            <input 
                                className="qa-input" 
                                id="country" 
                                placeholder="Country"
                                value={formValues.country}
                                onChange={handleChange}
                                disabled={loading}
                            />
                        </div>
                        <div className="qa-form-group">
                            <label className="qa-label">Zip / Postal</label>
                            <input 
                                className={`qa-input ${touchedFields.zipCode && validationErrors.zipCode ? 'error' : ''} ${touchedFields.zipCode && !validationErrors.zipCode && formData.zipCode ? 'success' : ''}`}
                                id="zipCode" 
                                placeholder="Zip code"
                                value={formValues.zipCode}
                                onChange={handleChange}
                                onBlur={handleBlur}
                                disabled={loading}
                            />
                            {touchedFields.zipCode && validationErrors.zipCode && (
                                <div className="validation-message">
                                    <i className="fas fa-exclamation-circle" />
                                    {validationErrors.zipCode}
                                </div>
                            )}
                        </div>
                    </div>
                    <div style={{ display: "flex", gap: 10, marginTop: 18 }}>
                        <button 
                            type="submit" 
                            className="qa-btn qa-btn-primary"
                            disabled={loading}
                        >
                            {loading ? (
                                <>
                                    <i className="fas fa-spinner qa-spinner" /> Creating...
                                </>
                            ) : (
                                <>
                                    <i className="fas fa-save" /> Create Site
                                </>
                            )}
                        </button>
                        <button
                            type="reset"
                            className="qa-btn qa-btn-outline"
                            onClick={handleReset}
                            disabled={loading}
                        >
                            <i className="fas fa-undo-alt" /> Reset
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default Createsite;

