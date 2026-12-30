import { useMemo, useState } from 'react';
import MenuCard from '../components/MenuCard.jsx';
import { CATEGORIES, MENU_ITEMS } from '../data/menuData.js';

export default function Menu({ quantities, onAdd, onRemove }) {
  const [category, setCategory] = useState('All');
  const [search, setSearch] = useState('');
  const [vegOnly, setVegOnly] = useState(false);

  const visible = useMemo(
    () =>
      MENU_ITEMS.filter((item) => {
        if (category !== 'All' && item.category !== category) return false;
        if (vegOnly && !item.veg) return false;
        if (search && !item.name.toLowerCase().includes(search.toLowerCase())) return false;
        return true;
      }),
    [category, search, vegOnly]
  );

  return (
    <main className="section">
      <h1>Our Menu</h1>
      <div className="menu-toolbar">
        <div className="category-row">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              className={category === cat ? 'chip active' : 'chip'}
              onClick={() => setCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>
        <div className="menu-filters">
          <input
            type="search"
            placeholder="Search dishes..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <label className="veg-toggle">
            <input type="checkbox" checked={vegOnly} onChange={(e) => setVegOnly(e.target.checked)} />
            Veg only
          </label>
        </div>
      </div>

      {visible.length === 0 ? (
        <p className="empty-note">No dishes match your filters.</p>
      ) : (
        <div className="menu-grid">
          {visible.map((item) => (
            <MenuCard
              key={item.id}
              item={item}
              quantity={quantities[item.id] || 0}
              onAdd={onAdd}
              onRemove={onRemove}
            />
          ))}
        </div>
      )}
    </main>
  );
}
