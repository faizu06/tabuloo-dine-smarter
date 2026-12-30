import { useState } from 'react';
import { createOrder } from '../services/bookingService.js';

export default function Checkout({ cart, onOrderPlaced, onNavigate }) {
  const [form, setForm] = useState({ name: '', phone: '', payment: 'pay-at-restaurant' });
  const [errors, setErrors] = useState({});
  const [saving, setSaving] = useState(false);
  const [confirmation, setConfirmation] = useState(null);

  const subtotal = cart.reduce((sum, line) => sum + line.item.price * line.quantity, 0);
  const gst = Math.round(subtotal * 0.05);
  const total = subtotal + gst;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const validate = () => {
    const next = {};
    if (!form.name.trim()) next.name = 'Name is required';
    if (!/^[0-9+\- ]{7,15}$/.test(form.phone)) next.phone = 'Enter a valid phone number';
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const placeOrder = async (paymentId) => {
    const order = await createOrder({
      customerName: form.name,
      phone: form.phone,
      items: cart.map(({ item, quantity }) => ({
        id: item.id,
        name: item.name,
        price: item.price,
        quantity,
      })),
      subtotal,
      gst,
      total,
      paymentMethod: form.payment,
      paymentId: paymentId || null,
    });
    setConfirmation(order);
    onOrderPlaced();
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;
    setSaving(true);
    setErrors({});
    try {
      if (form.payment === 'razorpay') {
        await openRazorpay();
      } else {
        await placeOrder(null);
      }
    } catch {
      setErrors({ form: 'Could not place order. Please try again.' });
    } finally {
      setSaving(false);
    }
  };

  // Razorpay Checkout: the public Key ID comes from .env. The amount is in
  // paise. Order creation/verification with the secret key belongs on a
  // server — this frontend only opens the checkout popup.
  const openRazorpay = () =>
    new Promise((resolve, reject) => {
      const key = import.meta.env.VITE_RAZORPAY_KEY_ID;
      if (!key || !window.Razorpay) {
        reject(new Error('Razorpay is not configured'));
        return;
      }
      const checkout = new window.Razorpay({
        key,
        amount: total * 100,
        currency: 'INR',
        name: 'Tabuloo',
        description: 'Food order payment',
        prefill: { name: form.name, contact: form.phone },
        handler: async (response) => {
          try {
            await placeOrder(response.razorpay_payment_id);
            resolve();
          } catch (err) {
            reject(err);
          }
        },
        modal: { ondismiss: () => reject(new Error('Payment cancelled')) },
      });
      checkout.open();
    });

  if (confirmation) {
    return (
      <main className="section narrow">
        <div className="confirmation-card">
          <h2>Order placed successfully</h2>
          <p>Thank you, {confirmation.customerName}. Your food is being prepared.</p>
          <p className="booking-id">Order ID: {confirmation.id}</p>
          <p>Total: ₹{confirmation.total}</p>
          <button className="btn btn-primary" onClick={() => onNavigate('menu')}>
            Back to Menu
          </button>
        </div>
      </main>
    );
  }

  if (cart.length === 0) {
    return (
      <main className="section narrow">
        <h1>Checkout</h1>
        <p className="empty-note">Your cart is empty.</p>
        <button className="btn btn-primary" onClick={() => onNavigate('menu')}>
          Browse Menu
        </button>
      </main>
    );
  }

  return (
    <main className="section narrow">
      <h1>Checkout</h1>
      <ul className="cart-lines">
        {cart.map(({ item, quantity }) => (
          <li key={item.id}>
            <span>{item.name} × {quantity}</span>
            <strong>₹{item.price * quantity}</strong>
          </li>
        ))}
      </ul>
      <div className="bill">
        <div><span>Subtotal</span><span>₹{subtotal}</span></div>
        <div><span>GST (5%)</span><span>₹{gst}</span></div>
        <div className="bill-total"><span>Total</span><span>₹{total}</span></div>
      </div>

      <form className="booking-form" onSubmit={handleSubmit} noValidate>
        {errors.form && <div className="banner banner-error">{errors.form}</div>}
        <label className="form-field">
          <span>Your Name *</span>
          <input name="name" value={form.name} onChange={handleChange} placeholder="Shaik Faizan" />
          {errors.name && <small className="field-error">{errors.name}</small>}
        </label>
        <label className="form-field">
          <span>Phone *</span>
          <input name="phone" value={form.phone} onChange={handleChange} placeholder="8019462606" />
          {errors.phone && <small className="field-error">{errors.phone}</small>}
        </label>
        <label className="form-field">
          <span>Payment Method</span>
          <select name="payment" value={form.payment} onChange={handleChange}>
            <option value="pay-at-restaurant">Pay at Restaurant</option>
            <option value="razorpay">Pay Online (Razorpay)</option>
          </select>
        </label>
        <button type="submit" className="btn btn-primary btn-block" disabled={saving}>
          {saving ? 'Placing order...' : `Place Order — ₹${total}`}
        </button>
      </form>
    </main>
  );
}
