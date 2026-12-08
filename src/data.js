export const foodCategories = ['All', 'Bowls', 'Pizza', 'Burgers', 'Wraps', 'Salads'];

export const foods = [
  {
    id: 'sunshine-bowl', name: 'Sunshine grain bowl', category: 'Bowls', weight: '420 g',
    price: 8500, rating: '4.9', image: '/images/sunshine-bowl.jpg',
    alt: 'A colorful grain bowl topped with avocado, greens, and fresh vegetables',
    description: 'Roasted sweet potato, avocado, herby grains, lemon tahini.', tag: 'Bestseller',
  },
  {
    id: 'garden-pizza', name: 'Garden party pizza', category: 'Pizza', weight: '10 inch',
    price: 12000, rating: '4.8', image: '/images/garden-pizza.jpg',
    alt: 'Freshly baked pizza topped with vegetables and herbs',
    description: 'Slow tomato, mozzarella, basil, and whatever’s in season.', tag: 'New',
  },
  {
    id: 'crispy-chicken', name: 'Crispy chicken club', category: 'Burgers', weight: '360 g',
    price: 11000, rating: '4.9', image: '/images/chicken-club.jpg',
    alt: 'A juicy chicken burger served with fresh greens',
    description: 'Crunchy chicken, pickled slaw, and a little honey heat.', tag: 'Fan favourite',
  },
  {
    id: 'green-goddess', name: 'Green goddess salad', category: 'Salads', weight: '390 g',
    price: 7800, rating: '4.8', image: '/images/green-goddess.jpg',
    alt: 'A bright green salad with avocado and crisp seasonal vegetables',
    description: 'Crisp greens, avocado, cucumber, seeds, and green dressing.', tag: 'Plant based',
  },
  {
    id: 'market-wrap', name: 'Market day wrap', category: 'Wraps', weight: '330 g',
    price: 7200, rating: '4.7', image: '/images/market-wrap.jpg',
    alt: 'A toasted wrap filled with vegetables and grilled chicken',
    description: 'Warm flatbread, grilled chicken, crunchy market vegetables.', tag: 'Quick pick',
  },
  {
    id: 'miso-noodles', name: 'Ginger miso noodles', category: 'Bowls', weight: '410 g',
    price: 9000, rating: '4.9', image: '/images/miso-noodles.jpg',
    alt: 'A bowl of noodles with greens and sesame',
    description: 'Slurpable noodles, ginger miso, greens, and toasted sesame.', tag: 'Comfort food',
  },
  {
    id: 'roasted-salmon', name: 'Citrus salmon plate', category: 'Bowls', weight: '430 g',
    price: 15500, rating: '4.9', image: '/images/citrus-salmon.jpg',
    alt: 'Roasted salmon with fresh vegetables and lemon',
    description: 'Citrus-glazed salmon, crisp greens, and warm brown rice.', tag: 'Kitchen pick',
  },
  {
    id: 'smoky-pizza', name: 'Smoky tomato pizza', category: 'Pizza', weight: '10 inch',
    price: 11800, rating: '4.8', image: '/images/smoky-pizza.jpg',
    alt: 'A thin crust pizza with tomato, cheese, and basil',
    description: 'Wood-fired crust, smoky tomato, mozzarella, fresh basil.', tag: 'Bestseller',
  },
  {
    id: 'avocado-bowl', name: 'Avocado crunch bowl', category: 'Salads', weight: '400 g',
    price: 8200, rating: '4.7', image: '/images/avocado-bowl.jpg',
    alt: 'A fresh salad bowl with greens, avocado, and seeds',
    description: 'Avocado, crunchy leaves, pickled onion, green goddess sauce.', tag: 'Plant based',
  },
  {
    id: 'slow-roast-wrap', name: 'Slow roast wrap', category: 'Wraps', weight: '350 g',
    price: 9800, rating: '4.8', image: '/images/slow-roast-wrap.jpg',
    alt: 'A freshly made wrap with grilled filling and greens',
    description: 'Slow-roasted filling, crunchy slaw, and smoky yoghurt.', tag: 'Made fresh',
  },
  {
    id: 'house-burger', name: 'The house burger', category: 'Burgers', weight: '380 g',
    price: 13500, rating: '4.9', image: '/images/house-burger.jpg',
    alt: 'A double cheeseburger with lettuce and tomato',
    description: 'Two griddled patties, melty cheese, and house pickles.', tag: 'Fan favourite',
  },
  {
    id: 'berry-smoothie', name: 'Berry good smoothie', category: 'Bowls', weight: '350 ml',
    price: 4500, rating: '4.8', image: '/images/berry-smoothie.jpg',
    alt: 'A pink berry smoothie topped with fresh fruit',
    description: 'Strawberry, blueberry, banana, and oat milk.', tag: 'Little treat',
  },
];

export const services = [
  { id: 'easy', icon: 'bag', title: 'Easy to order', description: 'A few taps, your favourites, and lunch is already looking up.' },
  { id: 'fast', icon: 'clock', title: 'Fresh, fast delivery', description: 'We cook to order and bring the good stuff while it’s still warm.' },
  { id: 'quality', icon: 'leaf', title: 'Feel-good quality', description: 'Seasonal ingredients, thoughtful portions, and flavour in every bite.' },
];

export const testimonials = [
  { name: 'Maya Chen', location: 'Riverside regular', initials: 'MC', color: 'peach', quote: 'The Sunshine bowl is my new workday ritual. It arrives bright, fresh, and actually keeps me full through the afternoon.' },
  { name: 'Jordan Lee', location: 'Downtown neighbour', initials: 'JL', color: 'sage', quote: 'It feels like ordering from a friend’s kitchen. The little details are thoughtful and the food never feels like an afterthought.' },
  { name: 'Amara Brooks', location: 'Northside regular', initials: 'AB', color: 'lavender', quote: 'The garden pizza has the perfect crisp edge. I love that I can find something different every time I open the menu.' },
];

const nairaFormatter = new Intl.NumberFormat('en-NG', {
  style: 'currency', currency: 'NGN', maximumFractionDigits: 0,
});
export const formatPrice = (price) => nairaFormatter.format(price);
