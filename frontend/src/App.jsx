import React, { useContext } from 'react';
import { BrowserRouter } from 'react-router-dom';
import { AuthProvider, AuthContext } from './context/AuthContext';
import AppRoutes from './routes/AppRoutes';
import Navbar from './components/Navbar';
import Sidebar from './components/Sidebar';
import Footer from './components/Footer';

const AppContent = () => {
  const { isAuthenticated } = useContext(AuthContext);

  return (
    <div className="d-flex flex-column min-vh-100">
      {/* Navigation Header */}
      <Navbar />

      {/* Application Body */}
      <div className="d-flex flex-grow-1">
        {/* Navigation Sidebar */}
        {isAuthenticated && <Sidebar />}

        {/* Dynamic Routing Pages */}
        <main className="flex-grow-1 position-relative z-1 d-flex flex-column" style={{ minWidth: 0 }}>
          <div className="flex-grow-1">
            <AppRoutes />
          </div>
          <Footer />
        </main>
      </div>
    </div>
  );
};

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <AppContent />
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;
