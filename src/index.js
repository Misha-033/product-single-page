import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import Layout from './pages/Layout';
import Products from './pages/Products';
import ProductSingle from './pages/ProductSingle';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path='/' element={<Layout />}>
          <Route index element={<App />} />
          <Route path='products' element={<Products />} />
          <Route path='products/:id' element={<ProductSingle />} />
        </Route>
      </Routes>
    </BrowserRouter>
  </React.StrictMode>
);
