import React, { useState, useEffect } from 'react';
import Sidebar from './components/Sidebar';
import TopBar from './components/TopBar';
import Dashboard from './pages/Dashboard';
import Campaigns from './pages/Campaigns';
import Loyalty from './pages/Loyalty';
import AIAgent from './pages/AIAgent';
import AuthPortal from './pages/AuthPortal';

function App() {
  const [activePage, setActivePage] = useState('dashboard');
  const [selectedBrand, setSelectedBrand] = useState('All Brands');
  const [currentUser, setCurrentUser] = useState(null);
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  // Check session on load
  useEffect(() => {
    const rawSession = localStorage.getItem('retainiq_session');
    if (rawSession) {
      try {
        const session = JSON.parse(rawSession);
        setCurrentUser(session);
        setIsLoggedIn(true);
        // Automatically default brand filter to user's registered brand if not "All Brands"
        if (session.brand && session.brand !== 'All Brands') {
          setSelectedBrand(session.brand);
        }
      } catch (err) {
        localStorage.removeItem('retainiq_session');
      }
    }
  }, []);

  const handleLoginSuccess = (user) => {
    setCurrentUser(user);
    setIsLoggedIn(true);
    if (user.brand) {
      setSelectedBrand(user.brand);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('retainiq_session');
    setCurrentUser(null);
    setIsLoggedIn(false);
    setSelectedBrand('All Brands');
    setActivePage('dashboard');
  };

  const renderPage = () => {
    switch (activePage) {
      case 'dashboard':
        return <Dashboard selectedBrand={selectedBrand} />;
      case 'campaigns':
        return <Campaigns selectedBrand={selectedBrand} />;
      case 'loyalty':
        return <Loyalty />;
      case 'ai-agent':
        return <AIAgent />;
      default:
        return <Dashboard selectedBrand={selectedBrand} />;
    }
  };

  // Auth gate
  if (!isLoggedIn) {
    return <AuthPortal onLoginSuccess={handleLoginSuccess} />;
  }

  return (
    <div style={{ display: 'flex', minHeight: '100vh', backgroundColor: 'var(--bg-page)' }}>
      {/* Sidebar - Fixed Left (220px) */}
      <Sidebar active={activePage} onNavigate={setActivePage} />

      {/* Main Content Area */}
      <main
        style={{
          marginLeft: '220px',
          padding: '2rem',
          flexGrow: 1,
          display: 'flex',
          flexDirection: 'column',
          minWidth: 0, /* Prevents flex children from stretching outside container */
        }}
      >
        <TopBar 
          activePage={activePage} 
          selectedBrand={selectedBrand} 
          setSelectedBrand={setSelectedBrand}
          currentUser={currentUser}
          onLogout={handleLogout}
        />
        
        {/* Render Active Page with entry animation */}
        <div className="animate-fade-in" style={{ flexGrow: 1, display: 'flex', flexDirection: 'column' }}>
          {renderPage()}
        </div>
      </main>
    </div>
  );
}

export default App;
