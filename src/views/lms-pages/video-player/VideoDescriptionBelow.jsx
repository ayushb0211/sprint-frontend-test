import { Card, Typography, Box } from '@mui/material';

const VideoDescriptionBelow = ({ description }) => {
  return (
    <Card elevation={1} sx={{ mt: 2, p: 2 }}>
      <Typography variant="h5">Description</Typography>
      <Box sx={{ mt: 1 }}>
        <Typography variant="body2">{description}</Typography>
      </Box>
    </Card>
  );
};

export default VideoDescriptionBelow;
