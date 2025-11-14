import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Grid, Card, CardMedia, CardContent, Typography, Box, Alert } from '@mui/material';

function Menu() {
  const [menuItems, setMenuItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const apiUrl = process.env.REACT_APP_API_URL || 'http://localhost:5000';
    console.log('Fetching from:', `${apiUrl}/api/menu`); // Debug log
    
    axios.get(`${apiUrl}/api/menu`, {
      timeout: 10000 // 10 second timeout
    })
      .then(res => {
        setMenuItems(res.data);
        setLoading(false);
      })
      .catch(err => {
        console.error('Menu fetch error:', err);
        let errorMsg = 'Failed to load menu. ';
        if (err.code === 'ECONNABORTED') {
          errorMsg += 'Request timed out.';
        } else if (err.response) {
          errorMsg += `Server error: ${err.response.status}`;
        } else if (err.request) {
          errorMsg += 'Cannot reach server. Check if backend is running.';
        } else {
          errorMsg += err.message;
        }
        setError(errorMsg);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return (
      <Box sx={{ textAlign: 'center', p: 3 }}>
        <Typography>Loading menu...</Typography>
      </Box>
    );
  }

  if (error) {
    return (
      <Box sx={{ p: 3 }}>
        <Alert severity="error" sx={{ mb: 2 }}>
          {error}
        </Alert>
        <Typography align="center">
          Try refreshing the page or contact support.
        </Typography>
      </Box>
    );
  }

  return (
    <Box sx={{ padding: 3, backgroundColor: 'background.default' }}>
      <Typography variant="h2" gutterBottom align="center" color="primary">
        🍜 Our Menu
      </Typography>
      <Grid container spacing={3} justifyContent="center">
        {menuItems.map(item => (
          <Grid item xs={12} sm={6} md={4} key={item._id}>
            <Card sx={{ 
              height: '100%', 
              display: 'flex', 
              flexDirection: 'column',
              transition: 'transform 0.2s',
              '&:hover': { transform: 'scale(1.05)', boxShadow: 6 }
            }}>
              {item.imageUrl ? (
                <CardMedia
                  component="img"
                  height="200"
                  image={`${process.env.REACT_APP_API_URL}${item.imageUrl}`}
                  alt={item.name}
                  sx={{ objectFit: 'cover' }}
                  onError={(e) => {
                    e.target.style.display = 'none';
                  }}
                />
              ) : (
                <Box sx={{ 
                  height: 200, 
                  bgcolor: 'grey.300', 
                  display: 'flex', 
                  alignItems: 'center', 
                  justifyContent: 'center' 
                }}>
                  <Typography>No Image</Typography>
                </Box>
              )}
              <CardContent sx={{ flexGrow: 1 }}>
                <Typography gutterBottom variant="h5" component="h2" color="secondary">
                  {item.name}
                </Typography>
                <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                  {item.description}
                </Typography>
                <Typography variant="h6" color="primary">
                  Half: ₹{item.price.half} | Full: ₹{item.price.full}
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
}

export default Menu;