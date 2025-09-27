// AdminPage.jsx
import React, { useState, useEffect } from 'react';
import { collection, addDoc, updateDoc, deleteDoc, doc, onSnapshot } from 'firebase/firestore';
import '../styles/AdminPage.css'; // Import AdminPage specific CSS
import { translations } from '../translations'; // Import translations

const AdminPage = ({ db, auth, userId, language }) => {
  const t = translations[language];
  const [services, setServices] = useState([]);
  const [newService, setNewService] = useState({ name: '', description: '', icon: 'https://placehold.co/60x60/7e57c2/ffffff?text=Icon' });
  const [editingService, setEditingService] = useState(null); // null or service object being edited
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [userEmail, setUserEmail] = useState(null);

  useEffect(() => {
    if (auth && auth.currentUser) {
      setUserEmail(auth.currentUser.email || auth.currentUser.uid); // Display email if available, else UID
    } else {
      setUserEmail(null);
    }
  }, [auth, auth?.currentUser]);

  useEffect(() => {
    // Listen for real-time updates to services
    if (db && userId) {
      // Use __app_id for Canvas environment
      const currentAppId = typeof __app_id !== 'undefined' ? __app_id : 'default-app-id';
      const servicesCollectionRef = collection(db, `artifacts/${currentAppId}/users/${userId}/services`);

      const unsubscribe = onSnapshot(servicesCollectionRef, (snapshot) => {
        const servicesData = snapshot.docs.map(doc => ({
          id: doc.id,
          ...doc.data()
        }));
        setServices(servicesData);
        setLoading(false);
      }, (err) => {
        console.error(t.errorFetchingServices, err);
        setError(t.errorFetchingServices + err.message);
        setLoading(false);
      });

      // Clean up the listener on component unmount
      return () => unsubscribe();
    } else if (!userId) {
      setLoading(false);
      setError(t.loginRequired);
    }
  }, [db, userId, language]); // Re-run effect if db or userId changes

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    if (editingService) {
      setEditingService({ ...editingService, [name]: value });
    } else {
      setNewService({ ...newService, [name]: value });
    }
  };

  const handleAddService = async (e) => {
    e.preventDefault();
    if (!db || !userId) {
      setError(t.loginRequired);
      return;
    }
    if (!newService.name || !newService.description) {
      setError(t.fillAllFields);
      return;
    }
    setLoading(true);
    try {
      const currentAppId = typeof __app_id !== 'undefined' ? __app_id : 'default-app-id';
      const servicesCollectionRef = collection(db, `artifacts/${currentAppId}/users/${userId}/services`);
      await addDoc(servicesCollectionRef, newService);
      setNewService({ name: '', description: '', icon: 'https://placehold.co/60x60/7e57c2/ffffff?text=Icon' });
      setError(null);
    } catch (e) {
      console.error(t.errorAddingService, e);
      setError(t.errorAddingService + e.message);
    } finally {
      setLoading(false);
    }
  };

  const handleUpdateService = async (e) => {
    e.preventDefault();
    if (!db || !userId || !editingService) return;
    if (!editingService.name || !editingService.description) {
      setError(t.fillAllFields);
      return;
    }
    setLoading(true);
    try {
      const currentAppId = typeof __app_id !== 'undefined' ? __app_id : 'default-app-id';
      const serviceDocRef = doc(db, `artifacts/${currentAppId}/users/${userId}/services`, editingService.id);
      await updateDoc(serviceDocRef, editingService);
      setEditingService(null); // Exit editing mode
      setError(null);
    } catch (e) {
      console.error(t.errorUpdatingService, e);
      setError(t.errorUpdatingService + e.message);
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteService = async (serviceId) => {
    if (!db || !userId) return;
    // Using window.confirm for simplicity, replace with custom modal in production
    if (window.confirm(t.confirmDelete)) {
      setLoading(true);
      try {
        const currentAppId = typeof __app_id !== 'undefined' ? __app_id : 'default-app-id';
        const serviceDocRef = doc(db, `artifacts/${currentAppId}/users/${userId}/services`, serviceId);
        await deleteDoc(serviceDocRef);
        setError(null);
      } catch (e) {
        console.error(t.errorDeletingService, e);
        setError(t.errorDeletingService + e.message);
      } finally {
        setLoading(false);
      }
    }
  };

  if (!auth || !userId) { // Check if auth is ready and user is signed in
    return (
      <div className="page-content-wrapper admin-page-loading">
        <h2 className="admin-panel-title">{t.adminPanel}</h2>
        <p>{t.loginRequired}</p>
      </div>
    );
  }

  return (
    <div className="page-content-wrapper">
      <section className="container section-padding">
        <h2 className="admin-panel-title">{t.adminPanel}</h2>
        {userEmail && (
          <p className="admin-user-info">{t.loggedInAs} {userEmail}</p>
        )}
        {error && (
          <div className="message-box error-box" role="alert">
            <span className="error-message-text">{error}</span>
          </div>
        )}

        {/* Add/Edit Service Form */}
        <div className="admin-form-card card-style section-margin-bottom">
          <h3 className="admin-form-title">
            {editingService ? t.editingService : t.addService}
          </h3>
          <form onSubmit={editingService ? handleUpdateService : handleAddService} className="admin-form">
            <div>
              <label htmlFor="serviceName" className="form-label">{t.serviceName}</label>
              <input
                type="text"
                id="serviceName"
                name="name"
                value={editingService ? editingService.name : newService.name}
                onChange={handleInputChange}
                className="form-input"
                placeholder={t.serviceName}
                required
              />
            </div>
            <div>
              <label htmlFor="serviceDescription" className="form-label">{t.serviceDescription}</label>
              <textarea
                id="serviceDescription"
                name="description"
                rows="3"
                value={editingService ? editingService.description : newService.description}
                onChange={handleInputChange}
                className="form-textarea"
                placeholder={t.serviceDescription}
                required
              ></textarea>
            </div>
            <div>
              <label htmlFor="serviceIcon" className="form-label">{t.serviceIconUrl}</label>
              <input
                type="text"
                id="serviceIcon"
                name="icon"
                value={editingService ? editingService.icon : newService.icon}
                onChange={handleInputChange}
                className="form-input"
                placeholder="https://placehold.co/60x60/7e57c2/ffffff?text=Icon"
              />
            </div>
            <div className="admin-form-actions">
              {editingService && (
                <button
                  type="button"
                  onClick={() => setEditingService(null)}
                  className="btn btn-cancel"
                >
                  {t.cancel}
                </button>
              )}
              <button
                type="submit"
                className="btn btn-primary"
                disabled={loading}
              >
                {loading ? 'Saving...' : t.saveService}
              </button>
            </div>
          </form>
        </div>

        {/* Service List */}
        <div className="admin-list-card card-style">
          <h3 className="admin-list-title">{t.serviceList}</h3>
          {loading ? (
            <p className="admin-loading-text">{t.fetchingServices}</p>
          ) : services.length === 0 ? (
            <p className="admin-no-services-text">{t.noServicesYet}</p>
          ) : (
            <div className="admin-table-responsive">
              <table className="admin-table">
                <thead>
                  <tr>
                    <th>Icon</th>
                    <th>{t.serviceName}</th>
                    <th>{t.serviceDescription}</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {services.map((service) => (
                    <tr key={service.id}>
                      <td>
                        <img src={service.icon} alt={service.name} className="admin-service-icon" onError={(e) => { e.target.onerror = null; e.target.src = 'https://placehold.co/40x40/cccccc/000000?text=Error'; }}/>
                      </td>
                      <td>{service.name}</td>
                      <td>{service.description}</td>
                      <td>
                        <button
                          onClick={() => setEditingService(service)}
                          className="btn btn-edit"
                        >
                          {t.edit}
                        </button>
                        <button
                          onClick={() => handleDeleteService(service.id)}
                          className="btn btn-delete"
                        >
                          {t.delete}
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

export default AdminPage;

