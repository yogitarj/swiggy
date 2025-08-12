import React, { useState } from 'react';
import Paper from '@mui/material/Paper';
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../state/AuthContext';

export default function Login(){
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const { login } = useAuth();
  const navigate = useNavigate();

  const submit = async () => {
    const res = await fetch('/api/auth/login', {
      method: 'POST',
      headers: {'Content-Type':'application/json'},
      body: JSON.stringify({ username, password })
    });
    if (res.ok) {
      const data = await res.json();
      const token = data.token;
      login(token, { username });
      navigate('/');
    } else {
      alert('Login failed');
    }
  };

  return (
    <Paper sx={{ p:2 }}>
      <Typography variant="h6">Login</Typography>
      <TextField label="Username" fullWidth sx={{ mt:1 }} value={username} onChange={e=>setUsername(e.target.value)} />
      <TextField label="Password" type="password" fullWidth sx={{ mt:1 }} value={password} onChange={e=>setPassword(e.target.value)} />
      <Button variant="contained" sx={{ mt:2 }} onClick={submit}>Login</Button>
    </Paper>
  );
}
