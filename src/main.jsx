import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { MantineProvider } from '@mantine/core';
import { BrowserRouter, Route, Router, Routes } from 'react-router';
import './index.css';
import App from './App.jsx';
import '@mantine/core/styles.css';
import SingleProduct from './SingleProduct.jsx';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import Products from './Products.jsx';

const queryClient = new QueryClient();

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <QueryClientProvider client={queryClient}>
      <MantineProvider defaultColorScheme="dark">
        <BrowserRouter>
          <Routes>
            <Route element={<App />}>
              <Route path="/" element={<Products />} />
              <Route path="/products/:id" element={<SingleProduct />} />
            </Route>
          </Routes>
        </BrowserRouter>
      </MantineProvider>
    </QueryClientProvider>
  </StrictMode>,
);
