import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext.jsx';
import { Icon } from './Icons.jsx';

function Brand({ light = false }) {
  return <span className={`brand ${light ? 'brand-light' : ''}`} aria-label="FOOD home">FOOD<span>.</span></span>;
}

export { Brand };

export default function Navbar({ onOpenCart }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const { itemCount } = useCart();

  function closeMenu() { setMenuOpen(false); }
  function focusSearch() {
    closeMenu();
    document.getElementById('menu')?.scrollIntoView({ behavior: 'smooth' });
    window.setTimeout(() => document.getElementById('menu-search')?.focus(), 450);
  }

  return (
    <header className="site-header" id="home">
      <div className="container header-inner">
        <Link className="brand-link" to="/" onClick={closeMenu}><Brand /></Link>
        <nav className={`main-nav ${menuOpen ? 'is-open' : ''}`} aria-label="Main navigation">
          <a href="#home" onClick={closeMenu}>Home</a>
          <a href="#services" onClick={closeMenu}>How it works</a>
          <a href="#menu" onClick={closeMenu}>Our menu</a>
          <a href="#footer" onClick={closeMenu}>Contact</a>
          <div className="mobile-nav-actions">
            <a className="button button-small" href="#menu" onClick={closeMenu}>Start an order</a>
          </div>
        </nav>
        <div className="header-actions">
          <button className="icon-button search-button" type="button" onClick={focusSearch} aria-label="Search the menu"><Icon name="search" size={20} /></button>
          <a className="header-login" href="#menu">Menu</a>
          <a className="button button-small header-signup" href="#menu">Start an order</a>
          <button className="cart-trigger" type="button" onClick={onOpenCart} aria-label={`Open shopping bag, ${itemCount} items`}>
            <Icon name="bag" size={20} /><span className="cart-label">Bag</span>
            <span className="cart-count" aria-live="polite">{itemCount}</span>
          </button>
          <button className="mobile-menu-toggle icon-button" type="button" aria-label={menuOpen ? 'Close menu' : 'Open menu'} aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>
            <Icon name={menuOpen ? 'close' : 'menu'} size={22} />
          </button>
        </div>
      </div>
    </header>
  );
}
