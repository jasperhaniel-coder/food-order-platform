import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Brand } from './Navbar.jsx';
import { Icon } from './Icons.jsx';

export default function Footer({ notify }) {
  const [email, setEmail] = useState('');

  function subscribe(event) {
    event.preventDefault();
    if (!event.currentTarget.reportValidity()) return;
    setEmail('');
    notify('You’re on the list. Look out for a little FOOD in your inbox.');
  }

  function explainLink(event, subject) {
    event.preventDefault();
    notify(`${subject} will be available when the live restaurant service is connected.`);
  }

  return (
    <footer className="site-footer" id="footer">
      <div className="container footer-main">
        <div className="footer-brand-column">
          <Link className="brand-link" to="/"><Brand /></Link>
          <p>Good food should feel like a little gift in the middle of your day. We’re here to deliver just that.</p>
          <div className="footer-socials" aria-label="Social links">
            <button type="button" aria-label="Instagram link information" onClick={() => notify('Connect the restaurant’s Instagram profile here.')}><span>ig</span></button>
            <button type="button" aria-label="TikTok link information" onClick={() => notify('Connect the restaurant’s TikTok profile here.')}><span>tk</span></button>
            <button type="button" aria-label="Facebook link information" onClick={() => notify('Connect the restaurant’s Facebook profile here.')}><span>f</span></button>
          </div>
        </div>
        <div className="footer-link-column"><h3>Explore</h3><a href="#home">Home</a><a href="#menu">Our menu</a><a href="#services">How it works</a><a href="#stories">Our community</a></div>
        <div className="footer-link-column"><h3>Say hello</h3><a href="mailto:hello@food.example">hello@food.example</a><span>Daily, 10am–10pm</span><a href="#menu">View the menu</a><a href="#app">The app</a></div>
        <div className="footer-newsletter">
          <p className="eyebrow"><span className="eyebrow-dot" /> A note from our kitchen</p>
          <h3>A little good in<br />your inbox.</h3>
          <p>Fresh finds, kitchen notes, and the occasional treat.</p>
          <form className="newsletter-form" onSubmit={subscribe}>
            <label className="sr-only" htmlFor="newsletter-email">Your email address</label>
            <input id="newsletter-email" type="email" value={email} onChange={(event) => setEmail(event.target.value)} placeholder="Your email address" required />
            <button type="submit" aria-label="Subscribe to newsletter"><Icon name="arrow" size={19} /></button>
          </form>
          <small className="newsletter-demo-note">Frontend demo — signups aren’t sent to a mailing list.</small>
        </div>
      </div>
      <div className="container footer-bottom">
        <span>© {new Date().getFullYear()} FOOD. Made for a better bite.</span>
        <div><a href="#terms" onClick={(event) => explainLink(event, 'Terms and conditions')}>Terms</a><a href="#privacy" onClick={(event) => explainLink(event, 'Privacy policy')}>Privacy</a><span className="footer-back-to-top"><a href="#home">Back to top <Icon name="arrowUp" size={14} /></a></span></div>
      </div>
    </footer>
  );
}
