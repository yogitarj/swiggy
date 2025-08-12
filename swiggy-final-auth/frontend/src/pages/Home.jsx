import React from 'react';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import Paper from '@mui/material/Paper';

export default function Home(){
  return (
    <Paper elevation={3} sx={{ p:4 }}>
      <Typography variant="h4" gutterBottom>Welcome to Swiggy Clone</Typography>
      <Typography variant="body1" sx={{ mb:2 }}>
        Order delicious food from nearby restaurants. This project includes React frontend (MUI), Spring Boot backend with Spring Security, and PostgreSQL.
      </Typography>
      <Box sx={{ display: 'flex', gap:2 }}>
        <Button variant="contained" href="/restaurants">Explore Restaurants</Button>
        <Button variant="outlined" href="/checkout">Checkout</Button>
      </Box>
    </Paper>
  );
}
