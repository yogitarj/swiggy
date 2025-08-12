import React from 'react';
import Paper from '@mui/material/Paper';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import { useCart } from '../state/CartContext';
import { useAuth } from '../state/AuthContext';

export default function Checkout(){
  const { items, total, clear } = useCart();
  const { token } = useAuth();

  const placeOrder = async () => {
    const payload = {
      items: items.map(i => ({ menuItemId: i.id, qty: i.qty||1 })),
      address: "123, Your Street",
      total
    };
    const headers = {'Content-Type':'application/json'};
    if (token) headers['Authorization'] = 'Bearer ' + token;
    const res = await fetch('/api/orders', {
      method: 'POST',
      headers,
      body: JSON.stringify(payload)
    });
    if (res.ok) {
      alert('Order placed!');
      clear();
    } else {
      const data = await res.text();
      alert('Failed: ' + data);
    }
  };

  return (
    <Paper sx={{ p:2 }}>
      <Typography variant="h5">Checkout</Typography>
      <List>
        {items.map(it => (
          <ListItem key={it.id} sx={{ display:'flex', justifyContent:'space-between' }}>
            <div>
              <Typography>{it.name} x {it.qty}</Typography>
            </div>
            <div>₹{(it.price*(it.qty||1)).toFixed(2)}</div>
          </ListItem>
        ))}
      </List>
      <Typography variant="h6">Total: ₹{total.toFixed(2)}</Typography>
      <Button variant="contained" sx={{ mt:2 }} onClick={placeOrder} disabled={items.length===0}>Place Order</Button>
    </Paper>
  );
}
