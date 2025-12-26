// assets
import { IconDashboard } from '@tabler/icons-react';

// constant
export const icons = { IconDashboard };

// ==============================|| DASHBOARD MENU ITEMS ||============================== //

const vidPlayer = {
  id: 'video',
  title: 'Player',
  type: 'group',
  children: [
    {
      id: 'vid-player',
      title: 'Video Player',
      type: 'item',
      url: '/video',
      icon: icons.IconDashboard,
      breadcrumbs: false
    }
  ]
};

export default vidPlayer;
