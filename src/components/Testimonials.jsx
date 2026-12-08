import { useState } from 'react';
import { testimonials } from '../data.js';
import { Icon } from './Icons.jsx';

export default function Testimonials() {
  const [active, setActive] = useState(0);
  const current = testimonials[active];
  const previous = () => setActive((index) => (index - 1 + testimonials.length) % testimonials.length);
  const next = () => setActive((index) => (index + 1) % testimonials.length);

  return (
    <section className="testimonials section-pad" id="stories" aria-labelledby="testimonials-title">
      <div className="container testimonial-container">
        <div className="testimonial-heading">
          <p className="eyebrow"><span className="eyebrow-dot" /> The word on the street</p>
          <h2 id="testimonials-title">A little love<br /><span>from our table.</span></h2>
          <p className="section-intro">Good food is better when it’s shared. Here’s a note from a few of our regulars.</p>
        </div>
        <div className="testimonial-stage">
          <span className="quote-mark" aria-hidden="true">“</span>
          <article className="testimonial-card" aria-live="polite" aria-atomic="true">
            <div className="testimonial-rating" aria-label="5 out of 5 stars"><Icon name="star" size={15} /><Icon name="star" size={15} /><Icon name="star" size={15} /><Icon name="star" size={15} /><Icon name="star" size={15} /></div>
            <blockquote>{current.quote}</blockquote>
            <div className="testimonial-person">
              <span className={`avatar avatar-${current.color}`} aria-hidden="true">{current.initials}</span>
              <span><strong>{current.name}</strong><small>{current.location}</small></span>
            </div>
          </article>
          <div className="testimonial-controls">
            <span className="testimonial-count"><strong>0{active + 1}</strong><span className="count-rule" />0{testimonials.length}</span>
            <div className="arrow-controls">
              <button type="button" className="round-arrow" onClick={previous} aria-label="Show previous testimonial"><Icon name="chevronLeft" size={20} /></button>
              <button type="button" className="round-arrow round-arrow-filled" onClick={next} aria-label="Show next testimonial"><Icon name="chevronRight" size={20} /></button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
