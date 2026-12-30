import { useState } from 'react';
import { TIME_SLOTS } from '../data/menuData.js';
import { createBooking } from '../services/bookingService.js';

const today = () => new Date().toISOString().split('T')[0];

export default function BookingForm() {
  const [form, setForm] = useState({
    name: '',
    phone: '',
    date: today(),
    time: TIME_SLOTS[5],
    guests: 2,
    seating: 'Indoor',
    note: '',
  });
  const [errors, setErrors] = useState({});
  const [saving, setSaving] = useState(false);
  const [confirmation, setConfirmation] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: name === 'guests' ? Number(value) : value }));
  };

  const validate = () => {
    const next = {};
    if (!form.name.trim()) next.name = 'Name is required';
    if (!/^[0-9+\- ]{7,15}$/.test(form.phone)) next.phone = 'Enter a valid phone number';
    if (!form.date) next.date = 'Pick a date';
    if (form.date && form.date < today()) next.date = 'Date cannot be in the past';
    if (form.guests < 1 || form.guests > 20) next.guests = 'Guests must be between 1 and 20';
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;
    setSaving(true);
    try {
      const booking = await createBooking(form);
      setConfirmation(booking);
    } catch {
      setErrors({ form: 'Could not save booking. Please try again.' });
    } finally {
      setSaving(false);
    }
  };

  if (confirmation) {
    return (
      <div className="confirmation-card">
        <h2>Table booked successfully</h2>
        <p>
          {confirmation.name}, your table for {confirmation.guests} guest(s) is confirmed on{' '}
          {confirmation.date} at {confirmation.time} ({confirmation.seating} seating).
        </p>
        <p className="booking-id">Booking ID: {confirmation.id}</p>
        <button className="btn btn-primary" onClick={() => setConfirmation(null)}>
          Book another table
        </button>
      </div>
    );
  }

  return (
    <form className="booking-form" onSubmit={handleSubmit} noValidate>
      {errors.form && <div className="banner banner-error">{errors.form}</div>}
      <div className="form-grid">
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
          <span>Date *</span>
          <input type="date" name="date" min={today()} value={form.date} onChange={handleChange} />
          {errors.date && <small className="field-error">{errors.date}</small>}
        </label>
        <label className="form-field">
          <span>Time *</span>
          <select name="time" value={form.time} onChange={handleChange}>
            {TIME_SLOTS.map((slot) => (
              <option key={slot} value={slot}>{slot}</option>
            ))}
          </select>
        </label>
        <label className="form-field">
          <span>Guests *</span>
          <input type="number" name="guests" min="1" max="20" value={form.guests} onChange={handleChange} />
          {errors.guests && <small className="field-error">{errors.guests}</small>}
        </label>
        <label className="form-field">
          <span>Seating</span>
          <select name="seating" value={form.seating} onChange={handleChange}>
            <option>Indoor</option>
            <option>Outdoor</option>
            <option>Family Section</option>
          </select>
        </label>
      </div>
      <label className="form-field">
        <span>Special Request (optional)</span>
        <textarea name="note" rows="3" value={form.note} onChange={handleChange}
          placeholder="Window seat, birthday cake, less spicy..." />
      </label>
      <button type="submit" className="btn btn-primary btn-block" disabled={saving}>
        {saving ? 'Booking...' : 'Confirm Table Booking'}
      </button>
    </form>
  );
}
