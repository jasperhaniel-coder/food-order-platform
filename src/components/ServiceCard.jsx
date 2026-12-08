import { Icon } from './Icons.jsx';

export default function ServiceCard({ service, index }) {
  return (
    <article className={`service-card service-card-${index + 1}`}>
      <span className="service-icon"><Icon name={service.icon} size={23} /></span>
      <span className="service-number">0{index + 1}</span>
      <h3>{service.title}</h3>
      <p>{service.description}</p>
      <span className="service-card-line" aria-hidden="true" />
    </article>
  );
}
