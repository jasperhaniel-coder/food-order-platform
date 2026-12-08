import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { formatPrice } from '../data.js';
import { Icon } from '../components/Icons.jsx';

export default function OrderStatusPage() {
  const { orderNumber } = useParams();
  const [order, setOrder] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;
    fetch(`/api/orders/${encodeURIComponent(orderNumber)}`)
      .then(async (response) => {
        const data = await response.json();
        if (!response.ok) throw new Error(data.message || 'Order not found.');
        return data.order;
      })
      .then((record) => { if (active) setOrder(record); })
      .catch((requestError) => { if (active) setError(requestError.message); });
    return () => { active = false; };
  }, [orderNumber]);

  return (
    <main className="flow-page">
      <div className="flow-shell flow-shell-narrow">
        <Link className="flow-back" to="/"><Icon name="arrow" size={16} /> Back to the menu</Link>
        <section className="flow-card order-confirmation" aria-live="polite">
          {error ? <><h1>We couldn’t find that order.</h1><p>{error}</p><Link className="button" to="/">Return to FOOD</Link></> : !order ? <p role="status">Loading your order…</p> : <>
            <span className="order-check" aria-hidden="true">✓</span>
            <p className="eyebrow"><span className="eyebrow-dot" /> Order saved</p>
            <h1>Thanks, {order.customerName}.</h1>
            <p>Your sample order is in the demo database. Nothing will be cooked or delivered.</p>
            <div className="order-reference"><span>Order reference</span><strong>{order.orderNumber}</strong></div>
            <div className="order-reference"><span>Status</span><strong>{order.status}</strong></div>
            <ul className="confirmation-items">{order.items.map((item) => <li key={item.id}><span>{item.quantity} × {item.name}</span><strong>{formatPrice(item.lineTotal)}</strong></li>)}</ul>
            <div className="order-total"><span>Total</span><strong>{formatPrice(order.total)}</strong></div>
            <Link className="button" to="/#menu">Browse the menu <Icon name="arrow" size={17} /></Link>
          </>}
        </section>
      </div>
    </main>
  );
}
