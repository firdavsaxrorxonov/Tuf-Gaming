import React from 'react'
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Typography from '@mui/material/Typography';
import CardActionArea from '@mui/material/CardActionArea';
import StarIcon from '@mui/icons-material/Star';
import Chip from '@mui/material/Chip';
import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import StarHalfIcon from '@mui/icons-material/StarHalf';

function App() {
  return (
    <div>
      <Card sx={{ maxWidth: 345 }}>
        <CardActionArea>
          <CardMedia
            component="img"
            height="140"
            image="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSe0K5x3lTnBKmCUb1l_4STRYRmZPI6jMbb-A&s"
            alt="green iguana"
          />
          <CardContent>
            <Typography gutterBottom variant="h5" component="div">
              Title
            </Typography>
            <StarIcon color="warning" />
            <StarIcon color="warning" />
            <StarIcon color="warning" />
            <StarIcon color="warning" />
            <StarHalfIcon color="warning" />
            <span>4.5 (413)</span>
            <Typography variant="body2" sx={{ color: 'text.secondary', mt: 3 }}>
              Lizards are a widespread group o
            </Typography>
          </CardContent>
          <Box sx={{ p: 2 }}>
            <Typography gutterBottom variant="body2">
              Subtitle
            </Typography>
            <Stack direction="row" spacing={1}>
              <Chip color="primary" label="item1" size="small" />
              <Chip label="item2" size="small" />
              <Chip label="item3" size="small" />
              <Chip label="item4" size="small" />
            </Stack>
          </Box>
          <Button variant="text" color='secondary'>ACTION 1</Button>
        </CardActionArea>
      </Card>
    </div>
  )
}

export default App
