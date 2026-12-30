import { useMemo, useState } from 'react';
import Navbar from './components/Navbar.jsx';
import CartDrawer from './components/CartDrawer.jsx';
import Home from './pages/Home.jsx';
import Menu from './pages/Menu.jsx';
import BookTable from './pages/BookTable.jsx';
import Checkout from './pages/Checkout.jsx';

export default function App() {
  const [page, setPage] = useState('home');
  const [cartOpen, setCartOpen] = useState(false);
  const [cartMap, setCartMap] = useState({}); // itemId -> { item, quantity }

  const cart = useMemo(() => Object.values(cartMap), [cartMap]);
  const quantities = useMemo(() => {
    const map = {};
    cart.forEach(({ item, quantity }) => {
      map[item.id] = quantity;
    });
    return map;
  }, [cart]);
  const cartCount = cart.reduce((sum, line) => sum + line.quantity, 0);

  const addToCart = (item) =>
    setCartMap((prev) => ({
      ...prev,
      [item.id]: { item, quantity: (prev[item.id]?.quantity || 0) + 1 },
    }));

  const removeFromCart = (item) =>
    setCartMap((prev) => {
      const current = prev[item.id];
      if (!current) return prev;
      const next = { ...prev };
      if (current.quantity <= 1) {
        delete next[item.id];
      } else {
        next[item.id] = { item, quantity: current.quantity - 1 };
      }
      return next;
    });

  const navigate = (nextPage) => {
    setPage(nextPage);
    setCartOpen(false);
    window.scrollTo({ top: 0 });
  };

  return (
    <div className="app">
      <Navbar
        page={page}
        onNavigate={navigate}
        cartCount={cartCount}
        onOpenCart={() => setCartOpen(true)}
      />

      {page === 'home' && (
        <Home quantities={quantities} onAdd={addToCart} onRemove={removeFromCart} onNavigate={navigate} />
      )}
      {page === 'menu' && (
        <Menu quantities={quantities} onAdd={addToCart} onRemove={removeFromCart} />
      )}
      {page === 'book' && <BookTable />}
      {page === 'checkout' && (
        <Checkout cart={cart} onOrderPlaced={() => setCartMap({})} onNavigate={navigate} />
      )}

      <CartDrawer
        open={cartOpen}
        cart={cart}
        onClose={() => setCartOpen(false)}
        onAdd={addToCart}
        onRemove={removeFromCart}
        onCheckout={() => navigate('checkout')}
      />

      <footer className="footer">
        <p>Tabuloo — Dine Smarter With Us · Built with React + Firebase</p>
      </footer>
    </div>
  );
}
