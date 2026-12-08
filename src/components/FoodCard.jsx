import { formatPrice } from '../data.js';
import { useCart } from '../context/CartContext.jsx';
import { Icon } from './Icons.jsx';

export default function FoodCard({ food, notify }) {
  const { items, addItem, decreaseItem } = useCart();
  const quantity = items.find((item) => item.id === food.id)?.quantity || 0;

  function add() {
    addItem(food);
    if (!quantity) notify(`${food.name} added to your bag.`);
  }

  return (
    <article className="food-card">
      <div className="food-card-image-wrap">
        <img className="food-card-image" src={food.image} alt={food.alt} loading="lazy" />
        <span className="food-tag">{food.tag}</span>
        <span className="food-rating"><Icon name="star" size={13} /> {food.rating}</span>
      </div>
      <div className="food-card-content">
        <div className="food-title-row"><h3>{food.name}</h3><span className="food-price">{formatPrice(food.price)}</span></div>
        <p className="food-description">{food.description}</p>
        <div className="food-card-bottom">
          <span className="food-weight">{food.weight} <span aria-hidden="true">·</span> {food.category}</span>
          {quantity > 0 ? (
            <div className="quantity-control" aria-label={`${food.name} quantity`}>
              <button type="button" aria-label={`Decrease ${food.name} quantity`} onClick={() => decreaseItem(food.id)}><Icon name="minus" size={15} /></button>
              <span aria-live="polite">{quantity}</span>
              <button type="button" aria-label={`Add one ${food.name}`} onClick={add}><Icon name="plus" size={15} /></button>
            </div>
          ) : (
            <button className="add-button" type="button" aria-label={`Add ${food.name} to bag`} onClick={add}><Icon name="plus" size={17} /></button>
          )}
        </div>
      </div>
    </article>
  );
}
