import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import './index.css'
import App from './App.tsx'
import { OrderList } from './pages/OrderList.tsx';
import { Home } from './pages/Home.tsx';
import { PartsList } from './pages/PartsList.tsx';
import { PartPage } from './pages/PartPage.tsx';
import { Cart } from './pages/Cart';
import { CheckoutPage } from './pages/CheckoutPage';


const router = createBrowserRouter([
  {
    path: '/',
    element: <App />, 
    children: [
      { index: true, element: <Home /> },
      { path: 'parts', element: <PartsList />},
      { path: 'parts/:id', element: <PartPage /> },
      { path: 'services', element: <OrderList /> },
      { path: 'cart', element: <Cart /> },
      { path: 'checkout', element: <CheckoutPage /> },
      { path: 'register', element: <Home /> },
      { path: 'login', element: <Home /> },
    ],
  },
]);

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
)
