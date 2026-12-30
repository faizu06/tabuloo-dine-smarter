import MenuCard from '../components/MenuCard.jsx';
import { MENU_ITEMS } from '../data/menuData.js';

export default function Home({ quantities, onAdd, onRemove, onNavigate }) {
  const popular = [...MENU_ITEMS].sort((a, b) => b.rating - a.rating).slice(0, 4);

  return (
    <main>
      <section className="hero">
        <h1>Tabuloo — Dine Smarter With Us</h1>
        <p>
          Book your table before you arrive, browse the menu, and place your
          order in minutes. No waiting, no confusion — just good food.
        </p>
        <div className="hero-actions">
          <button className="btn btn-primary" onClick={() => onNavigate('book')}>
            Book a Table
          </button>
          <button className="btn btn-outline" onClick={() => onNavigate('menu')}>
            View Menu
          </button>
        </div>
      </section>

      <section className="section">
        <h2>Most Loved Dishes</h2>
        <div className="menu-grid">
          {popular.map((item) => (
            <MenuCard
              key={item.id}
              item={item}
              quantity={quantities[item.id] || 0}
              onAdd={onAdd}
              onRemove={onRemove}
            />
          ))}
        </div>
      </section>

      <section className="section features">
        <div className="feature-card">
          <h3>Reserve in Advance</h3>
          <p>Pick your date, time slot and seating — your table is ready when you walk in.</p>
        </div>
        <div className="feature-card">
          <h3>Order from the Menu</h3>
          <p>Add dishes to your cart and see the full bill with GST before you pay.</p>
        </div>
        <div className="feature-card">
          <h3>Secure Payments</h3>
          <p>Pay online with Razorpay, or choose to pay at the restaurant.</p>
        </div>
      </section>
    </main>
  );
}
