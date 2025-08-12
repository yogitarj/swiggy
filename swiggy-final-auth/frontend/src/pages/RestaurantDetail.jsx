import React, {useEffect, useState} from 'react';
import { useParams } from 'react-router-dom';
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import { useCart } from '../state/CartContext';
import Divider from '@mui/material/Divider';
import Paper from '@mui/material/Paper';

export default function RestaurantDetail(){
  const { id } = useParams();
  const [menu, setMenu] = useState([]);
  const { add } = useCart();

  useEffect(()=> {
    fetch(`/api/public/restaurants/${id}/menu`)
      .then(res=>res.json())
      .then(setMenu)
      .catch(err=>console.error(err));
  }, [id]);

  return (
    <Paper sx={{ p:2 }}>
      <Typography variant="h5" gutterBottom>Menu</Typography>
      <List>
        {menu.map(m => (
          <div key={m.id}>
            <ListItem sx={{ display:'flex', justifyContent:'space-between' }}>
              <div>
                <Typography variant="subtitle1">{m.name}</Typography>
                <Typography variant="body2">{m.description}</Typography>
              </div>
              <div>
                <Typography>₹{m.price}</Typography>
                <Button variant="contained" sx={{ mt:1 }} onClick={() => add(m)}>Add</Button>
              </div>
            </ListItem>
            <Divider/>
          </div>
        ))}
      </List>
      {menu.length === 0 && <Typography>Loading menu...</Typography>}
    </Paper>
  );
}
