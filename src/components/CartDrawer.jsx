export default function CartDrawer({ open, cart, onClose, onAdd, onRemove, onCheckout }) {
  if (!open) return null;

  const subtotal = cart.reduce((sum, line) => sum + line.item.price * line.quantity, 0);
  const gst = Math.round(subtotal * 0.05);
  const total = subtotal + gst;

  return (
    <div className="drawer-overlay" onClick={onClose}>
      <aside className="cart-drawer" onClick={(e) => e.stopPropagation()}>
        <div className="drawer-header">
          <h2>Your Order</h2>
          <button className="icon-button" onClick={onClose} aria-label="Close cart">×</button>
        </div>

        {cart.length === 0 ? (
          <p className="empty-note">Your cart is empty. Add something tasty from the menu.</p>
        ) : (
          <>
            <ul className="cart-lines">
              {cart.map(({ item, quantity }) => (
                <li key={item.id}>
                  <div>
                    <strong>{item.name}</strong>
                    <small>₹{item.price} × {quantity}</small>
                  </div>
                  <div className="qty-control">
                    <button onClick={() => onRemove(item)} aria-label="Remove one">−</button>
                    <span>{quantity}</span>
                    <button onClick={() => onAdd(item)} aria-label="Add one">+</button>
                  </div>
                  <strong>₹{item.price * quantity}</strong>
                </li>
              ))}
            </ul>
            <div className="bill">
              <div><span>Subtotal</span><span>₹{subtotal}</span></div>
              <div><span>GST (5%)</span><span>₹{gst}</span></div>
              <div className="bill-total"><span>Total</span><span>₹{total}</span></div>
            </div>
            <button className="btn btn-primary btn-block" onClick={onCheckout}>
              Proceed to Checkout
            </button>
          </>
        )}
      </aside>
    </div>
  );
}
