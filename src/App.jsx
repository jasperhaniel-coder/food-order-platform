import { useCallback, useState } from 'react';
import { Navigate, Route, Routes, useNavigate } from 'react-router-dom';
import { CartProvider } from './context/CartContext.jsx';
import CartDrawer from './components/CartDrawer.jsx';
import { Toast } from './components/Toast.jsx';
import HomePage from './pages/HomePage.jsx';
import CheckoutPage from './pages/CheckoutPage.jsx';
import OrderStatusPage from './pages/OrderStatusPage.jsx';

export default function App() {
  const navigate = useNavigate();
  const [toast, setToast] = useState('');
  const [cartOpen, setCartOpen] = useState(false);
  const notify = useCallback((message) => setToast(message), []);
  const dismissToast = useCallback(() => setToast(''), []);
  const closeCart = useCallback(() => setCartOpen(false), []);

  return (
    <CartProvider>
      <Routes>
        <Route path="/" element={<HomePage notify={notify} onOpenCart={() => setCartOpen(true)} />} />
        <Route path="/checkout" element={<CheckoutPage />} />
        <Route path="/orders/:orderNumber" element={<OrderStatusPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
      <CartDrawer open={cartOpen} onClose={closeCart} onCheckout={() => { setCartOpen(false); navigate('/checkout'); }} />
      <Toast message={toast} onDismiss={dismissToast} />
    </CartProvider>
  );
}
