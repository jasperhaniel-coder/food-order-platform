import { Icon } from './Icons.jsx';

export default function AppPromotion({ notify }) {
  return (
    <section className="app-promo section-pad" id="app" aria-labelledby="app-title">
      <div className="container app-promo-grid">
        <div className="phone-art" aria-label="Preview of the FOOD mobile app">
          <div className="phone-glow" />
          <div className="phone-shell">
            <div className="phone-notch" />
            <div className="phone-screen">
              <div className="phone-status"><span>9:41</span><span>••• ▰</span></div>
              <div className="phone-app-brand">FOOD<span>.</span><small>Good morning, Maya</small></div>
              <div className="phone-search"><Icon name="search" size={12} /> What sounds good?</div>
              <div className="phone-promo-tile"><span>FRESH PICKS</span><strong>Your lunch<br />is looking good.</strong><small>Explore today’s menu <Icon name="arrow" size={10} /></small></div>
              <div className="phone-screen-label">Made for you</div>
              <div className="phone-mini-foods"><span className="mini-food mini-food-one" /><span className="mini-food mini-food-two" /><span className="mini-food mini-food-three" /></div>
              <div className="phone-tab-bar"><span>⌂</span><span>⌕</span><span>♡</span><span>♙</span></div>
            </div>
          </div>
          <span className="phone-spark phone-spark-one" aria-hidden="true">✦</span><span className="phone-spark phone-spark-two" aria-hidden="true">✳</span>
        </div>
        <div className="app-promo-copy">
          <p className="eyebrow"><span className="eyebrow-dot" /> Good things, one tap away</p>
          <h2 id="app-title">Your favourites<br />go <span>where you go.</span></h2>
          <p>Keep your go-to orders close, find something new, and make a good meal part of any day.</p>
          <ul className="app-benefits">
            <li><span><Icon name="check" size={15} /></span> Your favourites, ready when you are</li>
            <li><span><Icon name="check" size={15} /></span> Fresh picks from the FOOD kitchen</li>
          </ul>
          <div className="store-buttons">
            <button className="store-badge" type="button" onClick={() => notify('The FOOD app is a preview concept. App Store availability is coming soon.')} aria-label="App Store — coming soon"><span className="store-symbol">●</span><span><small>Download on the</small><strong>App Store</strong></span></button>
            <button className="store-badge" type="button" onClick={() => notify('The FOOD app is a preview concept. Google Play availability is coming soon.')} aria-label="Google Play — coming soon"><span className="store-symbol store-play">▶</span><span><small>Get it on</small><strong>Google Play</strong></span></button>
          </div>
          <small className="app-note">Store badges are visual previews. The mobile app is not published.</small>
        </div>
      </div>
    </section>
  );
}
