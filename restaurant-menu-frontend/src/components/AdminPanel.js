// src/components/AdminPanel.js
import React, { useState, useEffect } from 'react';
import axios from 'axios';
import {
  TextField, Button, List, ListItem, IconButton,
  Box, Card, CardContent, Typography, CircularProgress
} from '@mui/material';
import DeleteIcon from '@mui/icons-material/Delete';
import CloudUploadIcon from '@mui/icons-material/CloudUpload';

function AdminPanel() {
  const [menuItems, setMenuItems] = useState([]);
  const [newItem, setNewItem] = useState({ name: '', halfPrice: '', fullPrice: '', description: '' });
  const [imageFile, setImageFile] = useState(null);
  const [imagePreview, setImagePreview] = useState('');
  const [loading, setLoading] = useState(false);

  const fetchItems = async () => {
    try {
      const res = await axios.get(`${process.env.REACT_APP_API_URL}/api/menu`);
      setMenuItems(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => { fetchItems(); }, []);

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setImageFile(file);
      setImagePreview(URL.createObjectURL(file));
    }
  };

  const addItem = async () => {
    const half = Number(newItem.halfPrice);
    const full = Number(newItem.fullPrice);

    if (!newItem.name || !newItem.description || isNaN(half) || isNaN(full) || half <= 0 || full <= 0) {
      alert('Fill **all** fields with positive prices and a description.');
      return;
    }

    setLoading(true);
    const formData = new FormData();
    formData.append('name', newItem.name);
    formData.append('price', JSON.stringify({ half, full }));
    formData.append('description', newItem.description);
    if (imageFile) formData.append('image', imageFile);

    try {
      // **DO NOT** set Content-Type – browser adds boundary
      await axios.post(`${process.env.REACT_APP_API_URL}/api/menu`, formData);
      setNewItem({ name: '', halfPrice: '', fullPrice: '', description: '' });
      setImageFile(null);
      setImagePreview('');
      fetchItems();
    } catch (err) {
      const msg = err.response?.data?.error || err.message || 'Unknown';
      alert('Error adding item: ' + msg);
    } finally {
      setLoading(false);
    }
  };

  const removeItem = async (id) => {
    try {
      await axios.delete(`${process.env.REACT_APP_API_URL}/api/menu/${id}`);
      fetchItems();
    } catch (err) {
      alert('Delete error: ' + (err.response?.data?.error || err.message));
    }
  };

  return (
    <Box sx={{ p: 3, maxWidth: 800, mx: 'auto' }}>
      <Typography variant="h4" gutterBottom color="primary">Admin Panel</Typography>

      <Card sx={{ p: 2, mb: 3, boxShadow: 3 }}>
        <CardContent>
          <TextField label="Name" value={newItem.name} onChange={e => setNewItem({ ...newItem, name: e.target.value })} fullWidth margin="normal" />
          <TextField label="Half Price (₹)" type="number" value={newItem.halfPrice} onChange={e => setNewItem({ ...newItem, halfPrice: e.target.value })} fullWidth margin="normal" />
          <TextField label="Full Price (₹)" type="number" value={newItem.fullPrice} onChange={e => setNewItem({ ...newItem, fullPrice: e.target.value })} fullWidth margin="normal" />
          <TextField label="Description" value={newItem.description} onChange={e => setNewItem({ ...newItem, description: e.target.value })} fullWidth margin="normal" multiline rows={2} />

          <Button component="label" variant="outlined" startIcon={<CloudUploadIcon />} sx={{ mt: 1 }}>
            Upload Image
            <input type="file" hidden accept="image/*" onChange={handleImageChange} />
          </Button>

          {imagePreview && <img src={imagePreview} alt="preview" style={{ width: 100, height: 100, objectFit: 'cover', marginTop: 8 }} />}

          <Button onClick={addItem} variant="contained" color="primary" fullWidth sx={{ mt: 2 }} disabled={loading}>
            {loading ? <CircularProgress size={24} /> : 'Add Item'}
          </Button>
        </CardContent>
      </Card>

      <Typography variant="h5" gutterBottom>Menu Items</Typography>
      <List>
        {menuItems.map(item => (
          <Card key={item._id} sx={{ mb: 1, boxShadow: 2 }}>
            <ListItem>
              {item.imageUrl && (
                <img src={`${process.env.REACT_APP_API_URL}${item.imageUrl}`} alt={item.name}
                  style={{ width: 60, height: 60, objectFit: 'cover', marginRight: 16 }} />
              )}
              <Box sx={{ flexGrow: 1 }}>
                <Typography variant="h6">{item.name}</Typography>
                <Typography variant="body2" color="text.secondary">
                  ₹{item.price.half} / ₹{item.price.full} – {item.description}
                </Typography>
              </Box>
              <IconButton onClick={() => removeItem(item._id)} color="error"><DeleteIcon /></IconButton>
            </ListItem>
          </Card>
        ))}
      </List>
    </Box>
  );
}

export default AdminPanel;