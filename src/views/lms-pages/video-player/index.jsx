import { Box, Grid } from '@mui/material';
import { gridSpacing } from 'store/constant';
import VideoPlayer from './vidPlayer';
import VideoDescriptionBelow from './VideoDescriptionBelow';
import VideoDetailsSidebar from './VideoDetailsSidebar';

export default function VideoPage() {
  const videoUrl = 'https://www.youtube.com/watch?v=UEvOsQBu1jY';
  //   const description = 'This is a detailed description about the video content.';
  const description = {
    description:
      'Lorem ipsum dolor sit amet consectetur adipisicing elit. Deleniti odit quam at repudiandae ducimus nesciunt! Voluptatum id nihil excepturi amet officia, cupiditate distinctio alias ratione rerum doloremque facere nostrum placeat aliquam veniam pariatur est asperiores temporibus ipsa possimus perferendis! Iste neque excepturi quos praesentium, officiis aspernatur architecto porro inventore eos numquam natus quibusdam odit itaque doloribus culpa consectetur necessitatibus accusantium eveniet repudiandae! Consectetur laboriosam dolorem recusandae at, labore odio. Voluptatum cupiditate, ipsa saepe rerum accusantium omnis tempore. Sunt quisquam amet id iusto at facilis sed quod voluptatem assumenda cum culpa libero ducimus incidunt laudantium officia sapiente ipsa necessitatibus, doloremque minus?'
  };
  const details = {
    title: 'Sample Video Title',
    duration: '5:30',
    author: 'John Doe'
  };
  return (
    <>
      <Grid container spacing={1}>
        <Grid size={9}>
          <Grid>
            <VideoPlayer />
          </Grid>
          <Grid>
            <VideoDescriptionBelow {...description} />
          </Grid>
        </Grid>
        <Grid size={3}>
          <VideoDetailsSidebar {...details} />
        </Grid>
      </Grid>
    </>
  );
}
