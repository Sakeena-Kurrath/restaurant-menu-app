import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { TextField, Button, List, ListItem, IconButton, Box, Card, CardContent, Typography } from '@mui/material';
import DeleteIcon from '@mui/icons-material/Delete';
import CloudUploadIcon from '@mui/icons-material/CloudUpload'; // For upload button
// At the top of AdminPanel.js
axios.defaults.headers.common['Authorization'] = `Bearer ${localStorage.getItem('token')}`;
function AdminPanel() {
  const [menuItems, setMenuItems] = useState([]);
  const [newItem, setNewItem] = useState({ name: '', halfPrice: '', fullPrice: '', description: '' });
  const [imageFile, setImageFile] = useState(null); // For preview
  const [imagePreview, setImagePreview] = useState(''); // URL for preview

  useEffect(() => {
    fetchItems();
  }, []);

  const fetchItems = () => {
    axios.get(`${process.env.REACT_APP_API_URL}/api/menu`)
      .then(res => setMenuItems(res.data))
      .catch(err => console.error(err));
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setImageFile(file);
      setImagePreview(URL.createObjectURL(file)); // Local preview
    }
  };

  const addItem = async () => {
  const half = Number(newItem.halfPrice);
  const full = Number(newItem.fullPrice);
  if (!newItem.name || !newItem.description || isNaN(half) || isNaN(full) || half <= 0 || full <= 0) {
    alert('Please fill all fields with valid positive numbers for prices and description.');
    return;
  }
  try {
    const formData = new FormData();
    formData.append('name', newItem.name);
    formData.append('price', JSON.stringify({ half, full }));
    formData.append('description', newItem.description);
    if (imageFile) formData.append('image', imageFile);
    const res = await axios.post(`${process.env.REACT_APP_API_URL}/api/menu`, formData, {
      headers: { 'Content-Type': 'multipart/form-data' }
    });
    console.log('Added:', res.data); // Debug
    setNewItem({ name: '', halfPrice: '', fullPrice: '', description: '' });
    setImageFile(null);
    setImagePreview('');
    fetchItems();
  } catch (err) {
    const errorMsg = err.response?.data?.error || err.response?.statusText || err.message || 'Unknown error';
    alert('Error adding item: ' + errorMsg);
    console.error('Full error:', err); // Debug
  }
};

  const removeItem = async (id) => {
    try {
      await axios.delete(`${process.env.REACT_APP_API_URL}/api/menu/${id}`);
      fetchItems();
    } catch (err) {
      alert('Error deleting item: ' + err.response?.data?.error);
    }
  };

  return (
    <Box sx={{ padding: 3, maxWidth: 800, mx: 'auto' }}>
      <Typography variant="h4" gutterBottom color="primary">Admin Panel</Typography>
      <Card sx={{ p: 2, mb: 3, boxShadow: 3 }}>
        <CardContent>
          <TextField label="Name" value={newItem.name} onChange={e => setNewItem({...newItem, name: e.target.value})} fullWidth margin="normal" />
          <TextField label="Half Price (₹)" type="number" value={newItem.halfPrice} onChange={e => setNewItem({...newItem, halfPrice: e.target.value})} fullWidth margin="normal" />
          <TextField label="Full Price (₹)" type="number" value={newItem.fullPrice} onChange={e => setNewItem({...newItem, fullPrice: e.target.value})} fullWidth margin="normal" />
          <TextField label="Description" value={newItem.description} onChange={e => setNewItem({...newItem, description: e.target.value})} fullWidth margin="normal" multiline rows={2} />
          <Button component="label" variant="outlined" startIcon={<CloudUploadIcon />} sx={{ mt: 1 }}>
            Upload Image
            <input type="file" hidden accept="image/*" onChange={handleImageChange} />
          </Button>
          {imagePreview && <img src={imagePreview} alt="Preview" style={{ width: 100, height: 100, objectFit: 'cover', mt: 1, display: 'block' }} />}
          <Button onClick={addItem} variant="contained" color="primary" fullWidth sx={{ mt: 2 }}>Add Item</Button>
        </CardContent>
      </Card>

      <Typography variant="h5" gutterBottom>Menu Items</Typography>
      <List>
        {menuItems.map(item => (
          <Card key={item._id} sx={{ mb: 1, boxShadow: 2 }}>
            <ListItem>
              {item.imageUrl && <img src={`${process.env.REACT_APP_API_URL}${item.imageUrl}`} alt={item.name} style={{ width: 60, height: 60, objectFit: 'cover', mr: 2 }} />}
              <Box>
                <Typography variant="h6">{item.name}</Typography>
                <Typography variant="body2" color="text.secondary">₹{item.price.half}/₹{item.price.full} - {item.description}</Typography>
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