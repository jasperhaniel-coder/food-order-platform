import { services } from '../data.js';
import ServiceCard from './ServiceCard.jsx';

export default function Services() {
  return (
    <section className="services section-pad" id="services" aria-labelledby="services-title">
      <div className="container">
        <div className="section-heading section-heading-row">
          <div><p className="eyebrow"><span className="eyebrow-dot" /> The FOOD feeling</p><h2 id="services-title">Good food should<br /><span>feel easy.</span></h2></div>
          <p className="section-intro">From the first click to the last bite, we keep the good part of eating uncomplicated.</p>
        </div>
        <div className="services-grid">
          {services.map((service, index) => <ServiceCard key={service.id} service={service} index={index} />)}
        </div>
      </div>
    </section>
  );
}
