import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';

import App from './App.jsx';
import Home from './routes/Home.jsx';
import ErrorPage from './routes/ErrorPage.jsx';
import Login from './routes/Login.jsx';
import Cadastro from './routes/Cadastro.jsx';
import ContactUs from './routes/Email.jsx';
import Informacoes from './routes/Informacoes.jsx';
import Carrinho from './routes/Carrinho.jsx';
import Produto from './routes/Produto.jsx';
import Promocao from './routes/Promocao.jsx';
import CadastroProd from './routes/CadastroProd.jsx';
import EsqueciSenha from './routes/EsqueciSenha.jsx';

const router = createBrowserRouter([
  {
    path: '/',
    element: <App />,
    errorElement: <ErrorPage />,
    children: [
      { path: '/', element: <Home /> },
      { path: '/Login', element: <Login /> },
      { path: '/Cadastro', element: <Cadastro /> },
      { path: '/Email', element: <ContactUs /> },
      { path: '/Informacoes', element: <Informacoes /> },
      { path: '/Carrinho', element: <Carrinho /> },
      { path: '/Produto', element: <Produto /> },
      { path: '/Promocao', element: <Promocao /> },
      { path: '/CadastroProd', element: <CadastroProd /> },
      { path: '/EsqueciSenha', element: <EsqueciSenha /> },
    ],
  },
]);

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>
);