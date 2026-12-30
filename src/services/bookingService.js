import { addDoc, collection, serverTimestamp } from 'firebase/firestore';
import { db, isFirebaseConfigured } from './firebase.js';

/**
 * Saves a table booking to Firestore collection "bookings".
 * In demo mode (Firebase not configured) it resolves with a local id
 * so the UI flow can still be reviewed end to end.
 */
export async function createBooking(booking) {
  const payload = { ...booking, status: 'confirmed', createdAt: new Date().toISOString() };
  if (!isFirebaseConfigured) {
    return { id: `demo-${Date.now()}`, ...payload, demo: true };
  }
  const ref = await addDoc(collection(db, 'bookings'), {
    ...payload,
    createdAt: serverTimestamp(),
  });
  return { id: ref.id, ...payload };
}

/**
 * Saves a food order to Firestore collection "orders".
 */
export async function createOrder(order) {
  const payload = { ...order, status: 'placed', createdAt: new Date().toISOString() };
  if (!isFirebaseConfigured) {
    return { id: `demo-${Date.now()}`, ...payload, demo: true };
  }
  const ref = await addDoc(collection(db, 'orders'), {
    ...payload,
    createdAt: serverTimestamp(),
  });
  return { id: ref.id, ...payload };
}
