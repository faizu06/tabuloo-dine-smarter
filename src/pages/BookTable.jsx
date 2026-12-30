import BookingForm from '../components/BookingForm.jsx';

export default function BookTable() {
  return (
    <main className="section narrow">
      <h1>Book a Table</h1>
      <p className="page-intro">
        Tell us when you are coming and how many guests — we will keep your
        table ready. Bookings are saved to Firestore.
      </p>
      <BookingForm />
    </main>
  );
}
