import { RouterProvider } from 'react-router-dom';

// descope auth
import { AuthProvider } from '@descope/react-sdk';

// routing
import router from 'routes';

// project imports
import NavigationScroll from 'layout/NavigationScroll';

import ThemeCustomization from 'themes';

// auth provider

// ==============================|| APP ||============================== //

export default function App() {
  return (
    <AuthProvider
      projectId="P37EXNxaCYGTgfaixEmakIXri6vg"
      persistTokens={true}
    >
      <ThemeCustomization>
        <NavigationScroll>
          <>
            <RouterProvider router={router} />
          </>
        </NavigationScroll>
    </ThemeCustomization>
    </AuthProvider>

    // <ThemeCustomization>
    //   <NavigationScroll>
    //     <>
    //       <RouterProvider router={router} />
    //     </>
    //   </NavigationScroll>
    // </ThemeCustomization>
  );
}
