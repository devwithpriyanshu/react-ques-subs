import { ActionIcon } from '@mantine/core';
import './App.css';
import Products from './Products';
import { IconSun, IconMoon } from '@tabler/icons-react';

function App() {
  return (
    <>
      <h1>Breadcrumbs</h1>

      <ActionIcon
        onClick={() => document.documentElement.classList.toggle('dark', true)}
        variant="default"
        size="xl"
        radius="md"
        aria-label="Toggle color scheme"
      >
        <IconSun color="white" stroke={1.5} />
      </ActionIcon>
      <ActionIcon
        onClick={() => document.documentElement.classList.toggle('dark', false)}
        variant="default"
        size="xl"
        radius="md"
        aria-label="Toggle color scheme"
      >
        <IconMoon color="white" stroke={1.5} />
      </ActionIcon>

      <Products />
    </>
  );
}

export default App;
