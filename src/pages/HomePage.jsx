import { useCart } from '../context/CartContext.jsx';
import Navbar from '../components/Navbar.jsx';
import Hero from '../components/Hero.jsx';
import Services from '../components/Services.jsx';
import Menu from '../components/Menu.jsx';
import Testimonials from '../components/Testimonials.jsx';
import AppPromotion from '../components/AppPromotion.jsx';
import Footer from '../components/Footer.jsx';

export default function HomePage({ notify, onOpenCart }) {
  const { itemCount } = useCart();
  return (
    <>
      <Navbar onOpenCart={onOpenCart} />
      <main>
        <Hero />
        <Services />
        <Menu notify={notify} />
        <Testimonials />
        <AppPromotion notify={notify} />
      </main>
      <Footer notify={notify} />
      <span className="sr-only" aria-live="polite">{itemCount} items in your bag</span>
    </>
  );
}
