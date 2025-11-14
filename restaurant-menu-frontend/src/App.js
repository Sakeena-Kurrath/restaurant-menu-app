// src/App.js  (replace the whole file – copy-paste)
import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Route, Routes, Link } from 'react-router-dom';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import { CssBaseline } from '@mui/material';
import Menu from './components/Menu';
import AdminPanel from './components/AdminPanel';
import Login from './components/Login';
import Footer from './components/Footer';
import axios from 'axios';
import './App.css';

// src/App.js (add this line near the top)
console.log('API URL:', process.env.REACT_APP_API_URL); // Debug in browser console
const theme = createTheme({
  palette: {
    primary: { main: '#C8A2C8' },
    secondary: { main: '#967BB6' },
    background: { default: '#F8F1FF' },
    text: { primary: '#4A3C4A' }
  }
});

function SplashScreen({ onHide }) {
  useEffect(() => {
    const timer = setTimeout(onHide, 2000);
    return () => clearTimeout(timer);
  }, [onHide]);
  return (
    <div style={{
      position: 'fixed', top: 0, left: 0, width: '100%', height: '100%',
      backgroundColor: '#F8F1FF', display: 'flex', flexDirection: 'column',
      justifyContent: 'center', alignItems: 'center', zIndex: 9999
    }}>
      <h1 style={{ fontSize: '4rem', color: '#C8A2C8' }}>M &amp; M</h1>
      <p style={{ color: '#967BB6' }}>Welcome to Our Menu</p>
    </div>
  );
}

function App() {
  const [token, setToken] = useState(localStorage.getItem('token') || '');
  const [showLogin, setShowLogin] = useState(false);
  const [showSplash, setShowSplash] = useState(true);

  // -------------------------------------------------
  // 1. ALWAYS set the Authorization header when token changes
  // -------------------------------------------------
  useEffect(() => {
    if (token) {
      axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;
    } else {
      delete axios.defaults.headers.common['Authorization'];
    }
  }, [token]);

  // -------------------------------------------------
  // 2. Login / Logout
  // -------------------------------------------------
  const handleLogin = (newToken) => {
    localStorage.setItem('token', newToken);
    setToken(newToken);
    setShowLogin(false);
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    setToken('');
  };

  const hideSplash = () => setShowSplash(false);

  if (showSplash) return <SplashScreen onHide={hideSplash} />;

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Router>
        <nav style={{ padding: '10px', background: '#C8A2C8', color: 'white' }}>
          <Link to="/" style={{ color: 'white', marginRight: 20, textDecoration: 'none' }}>Menu</Link>
          {token ? (
            <>
              <Link to="/admin" style={{ color: 'white', marginRight: 20, textDecoration: 'none' }}>Admin</Link>
              <button onClick={handleLogout} style={{ background: 'none', border: 'none', color: 'white', cursor: 'pointer' }}>Logout</button>
            </>
          ) : (
            <button onClick={() => setShowLogin(true)} style={{ background: 'none', border: 'none', color: 'white', cursor: 'pointer' }}>Admin Login</button>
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