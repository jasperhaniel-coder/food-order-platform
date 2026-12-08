import { Icon } from './Icons.jsx';

export default function Hero() {
  return (
    <section className="hero section-pad" aria-labelledby="hero-title">
      <div className="container hero-grid">
        <div className="hero-copy">
          <p className="eyebrow"><span className="eyebrow-dot" /> Good food, good mood</p>
          <h1 id="hero-title">A little joy<br />is on its <span>way.</span></h1>
          <p className="hero-description">Fresh, feel-good meals made with care and delivered to your door. Your next favourite is only a few taps away.</p>
          <div className="hero-actions">
            <a className="button" href="#menu">Explore the menu <Icon name="arrow" size={18} /></a>
            <a className="button button-quiet" href="#services"><span className="play-icon"><Icon name="play" size={12} /></span> How it works</a>
          </div>
          <div className="hero-proof">
            <div className="proof-avatars" aria-hidden="true"><span>M</span><span>J</span><span>A</span></div>
            <div><div className="rating-stars"><Icon name="star" size={14} /><Icon name="star" size={14} /><Icon name="star" size={14} /><Icon name="star" size={14} /><Icon name="star" size={14} /><strong>4.9</strong></div><p>Made for your kind of hungry</p></div>
          </div>
        </div>
        <div className="hero-visual">
          <div className="hero-image-frame">
            <img className="hero-image" src="/images/hero-bowl.jpg" alt="A colorful fresh meal bowl topped with greens, grains, and avocado" />
          </div>
          <div className="hero-orbit hero-orbit-one" aria-hidden="true" />
          <div className="hero-orbit hero-orbit-two" aria-hidden="true" />
          <div className="delivery-card">
            <span className="delivery-icon"><Icon name="clock" size={19} /></span>
            <span><strong>Fresh to your door</strong><small>Ready in about 30 min</small></span>
            <span className="delivery-spark" aria-hidden="true">✦</span>
          </div>
          <div className="hero-stamp" aria-hidden="true"><span>MADE WITH</span><strong>♥</strong><span>GOODNESS</span></div>
        </div>
      </div>
      <div className="hero-bottom container"><span>Freshly prepared</span><span className="hero-bottom-line" /><span>Thoughtfully delivered</span><span className="hero-bottom-line" /><span>Made to make your day</span></div>
    </section>
  );
}
