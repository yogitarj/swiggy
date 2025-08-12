import React from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom'
import Home from './pages/Home'
import Restaurants from './pages/Restaurants'
import RestaurantDetail from './pages/RestaurantDetail'
import Checkout from './pages/Checkout'
import Login from './pages/Login'
import Register from './pages/Register'
import { CartProvider } from './state/CartContext'
import { AuthProvider, useAuth } from './state/AuthContext'

import AppBar from '@mui/material/AppBar';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import Container from '@mui/material/Container';
import Button from '@mui/material/Button';
import Box from '@mui/material/Box';

function NavBar(){
  const { token, logout, user } = useAuth();
  return (
    <AppBar position="static">
      <Toolbar>
        <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
          Swiggy Clone
        </Typography>
        <Button color="inherit" href="/">Home</Button>
        <Button color="inherit" href="/restaurants">Restaurants</Button>
        <Button color="inherit" href="/checkout">Checkout</Button>
        {token ? (
          <>
            <Typography sx={{ mx:2 }}>{user?.username || 'User'}</Typography>
            <Button color="inherit" onClick={logout}>Logout</Button>
          </>
        ) : (
          <>
            <Button color="inherit" href="/login">Login</Button>
            <Button color="inherit" href="/register">Register</Button>
          </>
        )}
      </Toolbar>
    </AppBar>
  )
}

function App(){
  return (
    <AuthProvider>
    <CartProvider>
    <BrowserRouter>
      <NavBar/>
      <Container maxWidth="lg" sx={{ mt: 4 }}>
        <Routes>
          <Route path="/" element={<Home/>}/>
          <Route path="/restaurants" element={<Restaurants/>}/>
          <Route path="/restaurants/:id" element={<RestaurantDetail/>}/>
          <Route path="/checkout" element={<Checkout/>}/>
          <Route path="/login" element={<Login/>}/>
          <Route path="/register" element={<Register/>}/>
        </Routes>
      </Container>
    </BrowserRouter>
    </CartProvider>
    </AuthProvider>
  )
}

createRoot(document.getElementById('root')).render(<App />)
