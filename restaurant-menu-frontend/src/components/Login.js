import React, { useState } from 'react';
import axios from 'axios';
import { TextField, Button, Typography, Dialog, DialogTitle, DialogContent, Alert } from '@mui/material';

function Login({ onLogin, onClose }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async () => {
    setLoading(true);
    setError('');
    
    try {
      const apiUrl = process.env.REACT_APP_API_URL || 'http://localhost:5000';
      console.log('Attempting login at:', apiUrl);
      
      const res = await axios.post(`${apiUrl}/api/auth/login`, {
        email,
        password
      }, {
        timeout: 10000 // 10 second timeout
      });
      
      onLogin(res.data.token);
      onClose();
    } catch (err) {
      console.error('Login error:', err);
      
      let errorMsg = 'Login failed: ';
      if (err.code === 'ECONNABORTED') {
        errorMsg += 'Request timed out. Server may be starting up.';
      } else if (!err.response) {
        errorMsg += 'Cannot reach backend. Is it running at ' + 
                    (process.env.REACT_APP_API_URL || 'http://localhost:5000') + '?';
      } else {
        errorMsg += err.response?.data?.error || err.message;
      }
      
      setError(errorMsg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Dialog open onClose={onClose} maxWidth="sm" fullWidth>
      <DialogTitle>Admin Login</DialogTitle>
      <DialogContent>
        {error && (
          <Alert severity="error" sx={{ mb: 2 }}>
            {error}
          </Alert>
        )}
        
        <TextField 
          label="Email" 
          value={email} 
          onChange={e => setEmail(e.target.value)} 
          fullWidth 
          margin="normal"
          type="email"
        />
        <TextField 
          label="Password" 
          type="password" 
          value={password} 
          onChange={e => setPassword(e.target.value)} 
          fullWidth 
          margin="normal"
          onKeyPress={(e) => e.key === 'Enter' && handleSubmit()}
        />
        <Button 
          onClick={handleSubmit} 
          variant="contained" 
          fullWidth 
          sx={{ mt: 2 }}
          disabled={loading || !email || !password}
        >
          {loading ? 'Logging in...' : 'Login'}
        </Button>
        
        <Typography variant="caption" color="text.secondary" sx={{ display: 'block', mt: 2 }}>
          Backend URL: {process.env.REACT_APP_API_URL || 'http://localhost:5000'}
        </Typography>
      </DialogContent>
    </Dialog>
  );
}

export default Login;