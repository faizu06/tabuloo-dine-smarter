export default function MenuCard({ item, quantity, onAdd, onRemove }) {
  return (
    <article className="menu-card">
      <div className="menu-card-top">
        <span className={item.veg ? 'veg-dot veg' : 'veg-dot non-veg'} title={item.veg ? 'Veg' : 'Non-veg'} />
        <span className="rating">★ {item.rating.toFixed(1)}</span>
      </div>
      <h3>{item.name}</h3>
      <p>{item.description}</p>
      <div className="menu-card-bottom">
        <strong>₹{item.price}</strong>
        {quantity === 0 ? (
          <button className="btn btn-primary btn-small" onClick={() => onAdd(item)}>
            Add +
          </button>
        ) : (
          <div className="qty-control">
            <button onClick={() => onRemove(item)} aria-label="Remove one">−</button>
            <span>{quantity}</span>
            <button onClick={() => onAdd(item)} aria-label="Add one">+</button>
          </div>
        )}
      </div>
    </article>
  );
}
