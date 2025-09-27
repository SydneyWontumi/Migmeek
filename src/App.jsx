import React, { useState, useEffect } from 'react';
import { initializeApp } from 'firebase/app';
import { getAuth, signInAnonymously, signInWithCustomToken, onAuthStateChanged } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'; // Import React Router components

// Import components from their new paths
import Header from './components/Header';
import Footer from './components/Footer';

// Import pages from their new paths
import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import ServicesPage from './pages/ServicesPage';
import ProjectsPage from './pages/ProjectsPage';
import GalleryPage from './pages/GalleryPage';
import ContactPage from './pages/ContactPage';
import AdminPage from './pages/AdminPage';

// Import global CSS
import './index.css';

// Import translations
import { translations } from './translations';


const App = () => {
  // currentPage state is no longer needed for routing with react-router-dom
  const [language, setLanguage] = useState('en');
  const [db, setDb] = useState(null);
  const [auth, setAuth] = useState(null);
  const [userId, setUserId] = useState(null);
  const [firebaseReady, setFirebaseReady] = useState(false);

  // Firebase Initialization and Authentication
  useEffect(() => {
    const appId = typeof __app_id !== 'undefined' ? __app_id : 'default-app-id';
    let firebaseConfig;
    let initialAuthToken = typeof __initial_auth_token !== 'undefined' ? __initial_auth_token : null;

    if (typeof __firebase_config !== 'undefined') {
      try {
        firebaseConfig = JSON.parse(__firebase_config);
      } catch (e) {
        console.error("Error parsing __firebase_config:", e);
        firebaseConfig = {};
      }
    } else {
      console.error("Firebase config (__firebase_config) is not defined. Firebase will not initialize.");
      firebaseConfig = {};
    }

    if (!firebaseConfig.apiKey) {
      console.error("Firebase configuration is missing or incomplete. Cannot initialize Firebase.");
      setFirebaseReady(true);
      return;
    }

    try {
      const app = initializeApp(firebaseConfig);
      const firestore = getFirestore(app);
      const firebaseAuth = getAuth(app);

      setDb(firestore);
      setAuth(firebaseAuth);

      const unsubscribeAuth = onAuthStateChanged(firebaseAuth, async (user) => {
        if (user) {
          setUserId(user.uid);
          setFirebaseReady(true);
        } else {
          try {
            if (initialAuthToken) {
              await signInWithCustomToken(firebaseAuth, initialAuthToken);
            } else {
              await signInAnonymously(firebaseAuth);
            }
          } catch (error) {
            console.error("Firebase authentication failed:", error);
            setUserId(null);
            setFirebaseReady(true);
          }
        }
      });

      return () => unsubscribeAuth();

    } catch (error) {
      console.error("Error initializing Firebase:", error);
      setFirebaseReady(true);
    }
  }, []);

  return (
    <Router> {/* Wrap the entire application with Router */}
      <div className="app-container">
        {/* Header now uses Link component internally */}
        <Header language={language} setLanguage={setLanguage} />
        <main className="app-main-content">
          <Routes> {/* Define routes using Routes and Route */}
            <Route path="/" element={<HomePage language={language} />} />
            <Route path="/about" element={<AboutPage language={language} />} />
            <Route path="/services" element={<ServicesPage language={language} />} />
            <Route path="/projects" element={<ProjectsPage language={language} />} />
            <Route path="/gallery" element={<GalleryPage language={language} />} />
            <Route path="/contact" element={<ContactPage language={language} />} />
            <Route
              path="/admin"
              element={
                firebaseReady ? (
                  <AdminPage db={db} auth={auth} userId={userId} language={language} />
                ) : (
                  <div className="page-content-wrapper container admin-page-loading">Loading Admin Panel...</div>
                )
              }
            />
            {/* Fallback route for unmatched paths */}
            <Route path="*" element={<HomePage language={language} />} />
          </Routes>
        </main>
        {/* Footer now uses Link component internally */}
        <Footer language={language} />
      </div>
    </Router>
  );
};

export default App;
