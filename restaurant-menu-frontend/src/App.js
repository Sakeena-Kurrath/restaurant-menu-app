import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Route, Routes, Link } from 'react-router-dom';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import { CssBaseline } from '@mui/material';
import Menu from './components/Menu';
import AdminPanel from './components/AdminPanel';
import Login from './components/Login';
import Footer from './components/Footer';
import axios from 'axios';
import './App.css'; // For custom animations

// Lilac Theme
const theme = createTheme({
  palette: {
    primary: { main: '#C8A2C8' }, // Soft lilac
    secondary: { main: '#967BB6' }, // Deeper lilac accent
    background: { default: '#F8F1FF' }, // Light lilac-tinted bg
    text: { primary: '#4A3C4A' } // Dark purple-gray for contrast
  },
  typography: { fontFamily: 'Roboto, sans-serif' }
});

// Splash Screen Component
function SplashScreen({ onHide }) {
  useEffect(() => {
    const timer = setTimeout(() => {
      onHide();
    }, 2000); // 2 seconds
    return () => clearTimeout(timer);
  }, [onHide]);

  return (
    <div style={{
      position: 'fixed',
      top: 0,
      left: 0,
      width: '100%',
      height: '100%',
      backgroundColor: '#F8F1FF',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'center',
      alignItems: 'center',
      zIndex: 9999,
      animation: 'fadeInOut 2s ease-in-out forwards'
    }}>
      <h1 style={{
        fontSize: '4rem',
        color: '#C8A2C8',
        fontWeight: 'bold',
        animation: 'scaleIn 1s ease-in-out infinite alternate',
        margin: 0
      }}>
        M &amp; M
      </h1>
      <p style={{ color: '#967BB6', fontSize: '1.2rem', marginTop: '10px' }}>Welcome to Our Menu</p>
    </div>
  );
}

function App() {
  const [token, setToken] = useState(localStorage.getItem('token'));
  const [showLogin, setShowLogin] = useState(false);
  const [showSplash, setShowSplash] = useState(true); // Start with splash

  // frontend/src/App.js
useEffect(() => {
  if (token) {
    // <-- Add "Bearer " prefix
    axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;
  } else {
    delete axios.defaults.headers.common['Authorization'];
  }
}, [token]);

  const handleLogin = (newToken) => {
    localStorage.setItem('token', newToken);
    setToken(newToken);
    setShowLogin(false);
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    setToken(null);
  };

  const hideSplash = () => {
    setShowSplash(false);
  };

  if (showSplash) {
    return <SplashScreen onHide={hideSplash} />;
  }

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Router>
        <nav style={{ padding: '10px', background: '#C8A2C8', color: 'white' }}>
          <Link to="/" style={{ color: 'white', marginRight: '20px', textDecoration: 'none' }}>🍽️ Menu</Link>
          {token ? (
            <>
              <Link to="/admin" style={{ color: 'white', marginRight: '20px', textDecoration: 'none' }}>⚙️ Admin</Link>
              <button onClick={handleLogout} style={{ color: 'white', background: 'none', border: 'none', cursor: 'pointer' }}>Logout</button>
            </>
          ) : (
            <button onClick={() => setShowLogin(true)} style={{ color: 'white', background: 'none', border: 'none', cursor: 'pointer' }}>🔐 Admin Login</button>
          )}
        </nav>
        <Routes>
          <Route path="/" element={<Menu />} />
          <Route path="/admin" element={<AdminPanel />} />
        </Routes>
        <Footer />
        {showLogin && <Login onLogin={handleLogin} onClose={() => setShowLogin(false)} />}
      </Router>
    </ThemeProvider>
  );
}

export default App;