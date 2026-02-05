import { Header } from './components/Header'
import { Outlet } from 'react-router-dom'
import { CartProvider } from './context/CartContext';
import './App.css'

function App() {
  return (
      <CartProvider>
      <Header />
      <main
        style={{
          padding: '2rem',
          maxWidth: '1200px',
          margin: '0 auto',
        }}
      >
        <Outlet />
      </main>
      </CartProvider>
  );
}

export default App
