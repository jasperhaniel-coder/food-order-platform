import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext.jsx';
import { formatPrice } from '../data.js';
import { Icon } from '../components/Icons.jsx';

export default function CheckoutPage() {
  const { items, subtotal, clearCart } = useCart();
  const navigate = useNavigate();
  const [name, setName] = useState('');
  const [note, setNote] = useState('');
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);

  async function placeOrder(event) {
    event.preventDefault();
    setSaving(true);
    setError('');
    try {
      const response = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          customerName: name,
          note,
          items: items.map(({ id, quantity }) => ({ id, quantity })),
        }),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.message || 'We could not place this demo order.');
      clearCart();
      navigate(`/orders/${data.order.orderNumber}`, { state: { order: data.order } });
    } catch (requestError) {
      setError(requestError.message || 'The order service is unavailable. Try again in a moment.');
    } finally {
      setSaving(false);
    }
  }

  return (
    <main className="flow-page">
      <div className="flow-shell">
        <Link className="flow-back" to="/"><Icon name="arrow" size={16} /> Back to the menu</Link>
        <div className="flow-heading">
          <p className="eyebrow"><span className="eyebrow-dot" /> Demo checkout</p>
          <h1>Make it a good one.</h1>
          <p>Place a sample pickup order and see the order record saved by the API.</p>
        </div>
        {!items.length ? (
          <section className="flow-card flow-empty">
            <h2>Your bag is empty</h2>
            <p>Add a menu item before checking out.</p>
            <Link className="button" to="/#menu">Explore the menu <Icon name="arrow" size={17} /></Link>
          </section>
        ) : (
          <div className="checkout-grid">
            <form className="flow-card checkout-form" onSubmit={placeOrder}>
              <h2>Pickup details</h2>
              <p className="flow-muted">Use a fictional name for this public demo.</p>
              {error && <p className="flow-alert" role="alert">{error}</p>}
              <label htmlFor="pickup-name">Pickup name</label>
              <input id="pickup-name" name="name" autoComplete="name" minLength={2} maxLength={80} required value={name} onChange={(event) => setName(event.target.value)} placeholder="e.g. Alex Sample" />
              <label htmlFor="pickup-note">Kitchen note <span>(optional)</span></label>
              <textarea id="pickup-note" name="note" rows="3" maxLength={240} value={note} onChange={(event) => setNote(event.target.value)} placeholder="A short note for the kitchen" />
              <div className="demo-notice"><strong>Demo only.</strong> No payment, delivery, phone number, or address is collected. This order will not be prepared.</div>
              <button className="button checkout-submit" type="submit" disabled={saving}>{saving ? 'Saving sample order…' : 'Place sample order'} <Icon name="arrow" size={17} /></button>
            </form>
            <aside className="flow-card order-summary">
              <h2>Your order</h2>
              <ul>{items.map((item) => <li key={item.id}><span>{item.quantity} × {item.name}</span><strong>{formatPrice(item.price * item.quantity)}</strong></li>)}</ul>
              <div className="order-total"><span>Total</span><strong>{formatPrice(subtotal)}</strong></div>
              <p className="flow-muted">Prices are sample menu data in Nigerian naira.</p>
            </aside>
          </div>
        )}
      </div>
    </main>
  );
}
