// frontend/src/components/Footer.js
import React from 'react';
import { Box, Typography, Link, Divider } from '@mui/material';
import PhoneIcon from '@mui/icons-material/Phone';
import InstagramIcon from '@mui/icons-material/Instagram';

const Footer = () => {
  return (
    <Box
      component="footer"
      sx={{
        mt: 'auto',
        py: 2,
        px: 2,
        backgroundColor: 'primary.main',
        color: 'white',
        textAlign: { xs: 'center', sm: 'center' },
        fontSize: { xs: '0.85rem', sm: '1rem' }
      }}
    >
      <Divider sx={{ bgcolor: 'rgba(255,255,255,0.3)', mb: 1.5 }} />

      {/* ONE-LINE ROW */}
      <Box
        sx={{
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'center',
          alignItems: 'center',
          gap: { xs: 1, sm: 2 },
          mb: 0.5
        }}
      >
        <Typography variant="h6" component="span">
          M & M Restaurant
        </Typography>

        <Typography
          variant="body2"
          component="span"
          sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}
        >
          <PhoneIcon fontSize="small" />
          <Link href="tel:+918105058741" color="inherit" underline="none">
            +91 8105058741
          </Link>
        </Typography>

        <Typography
          variant="body2"
          component="span"
          sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}
        >
          <InstagramIcon fontSize="small" />
          <Link
            href="https://www.instagram.com/m._and._m.foods/?next=%2F&hl=en"
            target="_blank"
            rel="noopener"
            color="inherit"
            underline="none"
          >
            @mnm_restaurant
          </Link>
        </Typography>
      </Box>

      {/* COPYRIGHT BELOW */}
      <Typography variant="caption" display="block" sx={{ opacity: 0.8 }}>
        © {new Date().getFullYear()} M & M – All rights reserved.
      </Typography>
    </Box>
  );
};

export default Footer;