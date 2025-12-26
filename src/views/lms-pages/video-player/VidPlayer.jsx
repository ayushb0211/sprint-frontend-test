import ReactPlayer from 'react-player';
import { Card, Box } from '@mui/material';

console.log(ReactPlayer.canPlay('https://www.youtube.com/watch?v=UEvOsQBu1jY'));

const VideoPlayer = ({ videoUrl = 'https://www.youtube.com/watch?v=UEvOsQBu1jY' }) => {
  return (
    <Card elevation={0}>
      <Box sx={{ height: 400 }}>
        <ReactPlayer
          src={videoUrl}
          controls
          pip={true}
          width="100%"
          height="100%"
        />
        
      </Box>
    </Card>
  );
};

export default VideoPlayer;

// import { useState } from 'react';
// import ReactPlayer from 'react-player';
// import { Card, Box, Button, Typography } from '@mui/material';

// const VideoPlayer = () => {
//   const [videoUrl, setVideoUrl] = useState(null);

//   const handleFileChange = (e) => {
//     const file = e.target.files[0];
//     if (!file) return;

//     const objectUrl = URL.createObjectURL(file);
//     setVideoUrl(objectUrl);
//   };

//   return (
//     <Card sx={{ p: 2 }}>
//       <Typography variant="h6" mb={2}>
//         Local PC Video Test
//       </Typography>

//       <Button variant="contained" component="label">
//         Select Video
//         <input hidden type="file" accept="video/mp4,video/webm,video/ogg" onChange={handleFileChange} />
//       </Button>

//       {videoUrl && (
//         <Box
//           sx={{
//             mt: 2,
//             width: '100%',
//             height: 400,
//             backgroundColor: 'black'
//           }}
//         >
//           <ReactPlayer
//             url={videoUrl}
//             controls
//             playing={false}
//             muted={false}
//             width="100%"
//             height="100%"
//             config={{
//               file: {
//                 forceVideo: true
//               }
//             }}
//           />
//           {/* <video src={videoUrl} controls style={{ width: '100%', height: '400px' }} /> */}
//         </Box>
//       )}
//     </Card>
//   );
// };

// export default VideoPlayer;
