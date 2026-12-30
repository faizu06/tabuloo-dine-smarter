export default function Navbar({ page, onNavigate, cartCount, onOpenCart }) {
  const links = [
    { key: 'home', label: 'Home' },
    { key: 'menu', label: 'Menu' },
    { key: 'book', label: 'Book a Table' },
  ];

  return (
    <header className="navbar">
      <button className="brand" onClick={() => onNavigate('home')}>
        Tabuloo
        <span>Dine Smarter With Us</span>
      </button>
      <nav className="nav-links">
        {links.map((link) => (
          <button
            key={link.key}
            className={page === link.key ? 'nav-link active' : 'nav-link'}
            onClick={() => onNavigate(link.key)}
          >
            {link.label}
          </button>
        ))}
        <button className="cart-button" onClick={onOpenCart}>
          Cart{cartCount > 0 ? ` (${cartCount})` : ''}
        </button>
      </nav>
    </header>
  );
}
