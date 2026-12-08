import { useEffect, useMemo, useState } from 'react';
import FoodCard from './FoodCard.jsx';
import { Icon } from './Icons.jsx';

export default function Menu({ notify }) {
  const [foods, setFoods] = useState([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState('');
  const [reload, setReload] = useState(0);
  const [activeCategory, setActiveCategory] = useState('All');
  const [query, setQuery] = useState('');
  const [showAll, setShowAll] = useState(false);
  useEffect(() => {
    let active = true;
    setLoading(true);
    setLoadError('');
    fetch('/api/menu')
      .then(async (response) => {
        if (!response.ok) throw new Error('The menu could not be loaded right now.');
        return response.json();
      })
      .then((data) => { if (active) setFoods(data.items); })
      .catch((error) => { if (active) setLoadError(error.message); })
      .finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, [reload]);
  const foodCategories = useMemo(() => ['All', ...new Set(foods.map((food) => food.category))], [foods]);
  const filteredFoods = useMemo(() => foods.filter((food) => {
    const matchesCategory = activeCategory === 'All' || food.category === activeCategory;
    const term = query.trim().toLowerCase();
    const matchesQuery = !term || `${food.name} ${food.description} ${food.category}`.toLowerCase().includes(term);
    return matchesCategory && matchesQuery;
  }), [foods, activeCategory, query]);
  const visibleFoods = showAll ? filteredFoods : filteredFoods.slice(0, 8);

  function chooseCategory(category) {
    setActiveCategory(category);
    setShowAll(false);
  }

  return (
    <section className="menu-section section-pad" id="menu" aria-labelledby="menu-title">
      <div className="container">
        <div className="menu-heading section-heading">
          <p className="eyebrow"><span className="eyebrow-dot" /> Something for every craving</p>
          <h2 id="menu-title">A menu made to<br /><span>make your day.</span></h2>
          <p className="section-intro">The good stuff, made fresh in our kitchen. Find your new favourite below.</p>
        </div>
        <div className="menu-toolbar">
          <div className="category-list" role="group" aria-label="Filter food by category">
            {foodCategories.map((category) => (
              <button key={category} type="button" className={`category-pill ${activeCategory === category ? 'is-active' : ''}`} aria-pressed={activeCategory === category} onClick={() => chooseCategory(category)}>{category}</button>
            ))}
          </div>
          <label className="menu-search" htmlFor="menu-search"><Icon name="search" size={18} /><span className="sr-only">Search dishes</span><input id="menu-search" type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Find a favourite" /></label>
        </div>
        {loading ? (
          <p className="menu-status" role="status">Loading today’s menu…</p>
        ) : loadError ? (
          <div className="menu-status menu-error" role="alert"><p>{loadError}</p><button className="text-button" type="button" onClick={() => setReload((value) => value + 1)}>Try again</button></div>
        ) : visibleFoods.length ? (
          <div className="food-grid">{visibleFoods.map((food) => <FoodCard key={food.id} food={food} notify={notify} />)}</div>
        ) : (
          <div className="empty-search"><span className="empty-search-icon"><Icon name="search" size={22} /></span><h3>No bites found</h3><p>Try a different dish or category and we’ll keep looking.</p><button className="text-button" type="button" onClick={() => { setQuery(''); chooseCategory('All'); }}>Clear filters <Icon name="arrow" size={16} /></button></div>
        )}
        {filteredFoods.length > 8 && (
          <div className="show-more-wrap"><button className="button button-outline" type="button" onClick={() => setShowAll(!showAll)}>{showAll ? 'Show less' : 'Show more'} <Icon name={showAll ? 'chevronLeft' : 'arrow'} size={17} /></button></div>
        )}
      </div>
    </section>
  );
}
