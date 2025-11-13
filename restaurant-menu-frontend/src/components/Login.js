import React, { useState } from 'react';
import axios from 'axios';
import { TextField, Button, Typography, Dialog, DialogTitle, DialogContent } from '@mui/material';

function Login({ onLogin, onClose }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = async () => {
    try {
      const res = await axios.post(`${process.env.REACT_APP_API_URL}/api/auth/login`, {
        email,
        password
      });
      onLogin(res.data.token);   // Store token
      onClose();                 // Close dialog
    } catch (err) {
      alert('Login failed: ' + (err.response?.data?.error || err.message));
    }
  };

  return (
    <Dialog open onClose={onClose}>
      <DialogTitle>Admin Login</DialogTitle>
      <DialogContent>
        <Typography variant="h4">Welcome Back</Typography>
        <TextField label="Email" value={email} onChange={e => setEmail(e.target.value)} fullWidth />
        <TextField label="Password" type="password" value={password} onChange={e => setPassword(e.target.value)} fullWidth />
        <Button onClick={handleSubmit} variant="contained" fullWidth>Login</Button>
      </DialogContent>
    </Dialog>
  );
}

export default Login;