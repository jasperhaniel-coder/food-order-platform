import { useEffect, useRef } from 'react';
import { useCart } from '../context/CartContext.jsx';
import { formatPrice } from '../data.js';
import { Icon } from './Icons.jsx';

export default function CartDrawer({ open, onClose, onCheckout }) {
  const { items, subtotal, addItem, decreaseItem, removeItem } = useCart();
  const drawerRef = useRef(null);
  const closeButtonRef = useRef(null);
  const returnFocusRef = useRef(null);

  useEffect(() => {
    if (!open) return undefined;
    returnFocusRef.current = document.activeElement;
    const focusTimer = window.setTimeout(() => closeButtonRef.current?.focus(), 0);
    const handleKeys = (event) => {
      if (event.key === 'Escape') {
        onClose();
        return;
      }
      if (event.key !== 'Tab') return;
      const focusable = drawerRef.current?.querySelectorAll('button:not([disabled]), a[href], input:not([disabled]), [tabindex]:not([tabindex="-1"])');
      if (!focusable?.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };
    window.addEventListener('keydown', handleKeys);
    document.body.style.overflow = 'hidden';
    return () => {
      window.clearTimeout(focusTimer);
      window.removeEventListener('keydown', handleKeys);
      document.body.style.overflow = '';
      if (returnFocusRef.current instanceof HTMLElement && document.body.contains(returnFocusRef.current)) returnFocusRef.current.focus();
    };
  }, [open, onClose]);

  if (!open) return null;
  return (
    <div className="cart-layer">
      <button className="cart-overlay" type="button" aria-label="Close shopping bag" onClick={onClose} />
      <aside className="cart-drawer" ref={drawerRef} role="dialog" aria-modal="true" aria-labelledby="cart-title">
        <div className="cart-drawer-header"><div><p className="eyebrow"><span className="eyebrow-dot" /> Your good things</p><h2 id="cart-title">Your bag <span>({items.reduce((n, item) => n + item.quantity, 0)})</span></h2></div><button ref={closeButtonRef} type="button" className="icon-button" onClick={onClose} aria-label="Close shopping bag"><Icon name="close" size={21} /></button></div>
        {items.length ? (
          <>
            <div className="cart-items">
              {items.map((item) => (
                <article className="cart-item" key={item.id}>
                  <img src={item.image} alt="" />
                  <div className="cart-item-details"><h3>{item.name}</h3><span>{item.weight}</span><div className="quantity-control cart-quantity"><button type="button" aria-label={`Decrease ${item.name} quantity`} onClick={() => decreaseItem(item.id)}><Icon name="minus" size={14} /></button><span>{item.quantity}</span><button type="button" aria-label={`Add one ${item.name}`} onClick={() => addItem(item)}><Icon name="plus" size={14} /></button></div></div>
                  <div className="cart-item-price"><strong>{formatPrice(item.price * item.quantity)}</strong><button type="button" aria-label={`Remove ${item.name} from bag`} onClick={() => removeItem(item.id)}>Remove</button></div>
                </article>
              ))}
            </div>
            <div className="cart-summary"><div><span>Subtotal</span><strong>{formatPrice(subtotal)}</strong></div><p>Demo pickup order. No delivery details or payment are collected.</p><button className="button cart-checkout" type="button" onClick={onCheckout}>Continue to checkout <Icon name="arrow" size={18} /></button><small>Use a test name. This demo does not prepare or deliver food.</small></div>
          </>
        ) : (
          <div className="cart-empty"><span className="cart-empty-icon"><Icon name="bag" size={26} /></span><h3>A little room for something good.</h3><p>Your bag is empty for now. Find a favourite and we’ll save it here.</p><button type="button" className="button" onClick={onClose}>Explore the menu <Icon name="arrow" size={17} /></button></div>
        )}
      </aside>
    </div>
  );
}
