import { Card, Typography, Box, Button } from '@mui/material';
import PopupVideo from './PopPlayer';
import { useState } from 'react';

const VideoDetailsSidebar = ({ title, duration, author }) => {
    const [open, setOpen] = useState(false);
    
  return (
    <>
    <Card elevation={1} sx={{ p: 2, height: '100%' }}>
      <Typography variant="h6" gutterBottom>{title}</Typography>
      <Box sx={{ mt: 1 }}>
        <Typography variant="body2"><strong>Duration:</strong> {duration}</Typography>
        <Typography variant="body2"><strong>Author:</strong> {author}</Typography>
        {/* Add more details here */}
        <Button
          variant="contained"
          fullWidth
          sx={{ mt: 2 }}
          onClick={() => setOpen(true)}   // 👈 OPEN POPUP
        >
          open popup
        </Button>
      </Box>
    </Card>
    <PopupVideo open={open} setOpen={setOpen}/>
    </>
  );
};

export default VideoDetailsSidebar;
