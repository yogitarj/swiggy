import React, {useEffect, useState} from 'react';
import Grid from '@mui/material/Grid';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import CardActions from '@mui/material/CardActions';

export default function Restaurants(){
  const [list, setList] = useState([]);
  useEffect(()=> {
    fetch('/api/public/restaurants')
      .then(res=>res.json())
      .then(setList)
      .catch(err=>console.error(err));
  }, []);
  return (
    <div>
      <Typography variant="h5" sx={{ mb:2 }}>Restaurants</Typography>
      <Grid container spacing={2}>
        {list.map(r => (
          <Grid item xs={12} sm={6} md={4} key={r.id}>
            <Card>
              <CardContent>
                <Typography variant="h6">{r.name}</Typography>
                <Typography variant="body2">{r.cuisine} • Rating: {r.rating}</Typography>
              </CardContent>
              <CardActions>
                <Button size="small" href={`/restaurants/${r.id}`}>View Menu</Button>
              </CardActions>
            </Card>
          </Grid>
        ))}
      </Grid>
      {list.length === 0 && <Typography>Loading...</Typography>}
    </div>
  );
}
