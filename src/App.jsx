import { ActionIcon, Anchor, Divider, Group } from '@mantine/core';
import './App.css';
import Products from './Products';
import { IconSun, IconMoon } from '@tabler/icons-react';
import { NavLink, Outlet, useLocation } from 'react-router';

function App() {
  const location = useLocation();
  let breadcrumbPath = '';
  return (
    <>
      <h1>Breadcrumbs</h1>

      <Group>
        <NavLink to="/">Home</NavLink>

        {location?.pathname.split('/').map((crumb) => {
          if (crumb.length === 0) {
            return;
          }
          breadcrumbPath += `/${crumb}`;
          return (
            <>
              <Divider />
              <NavLink to={breadcrumbPath}>{crumb}</NavLink>
            </>
          );
        })}
      </Group>

      <Outlet/>
    </>
  );
}

export default App;
