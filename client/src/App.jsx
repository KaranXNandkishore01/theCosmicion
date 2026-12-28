import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { ThemeProvider } from './context/ThemeContext';
import { AuthProvider } from './context/AuthContext';
import { CartProvider } from './context/CartContext';
import Navbar from './components/Navbar';
import ScrollProgress from './components/ScrollProgress';
import CartDrawer from './components/CartDrawer';
import HomePage from './pages/HomePage';
import TrackPage from './pages/TrackPage';
import AdminPage from './pages/AdminPage';

export default function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <CartProvider>
          <BrowserRouter>
            <div className="min-h-screen flex flex-col">
              <ScrollProgress />
              <Navbar />
              <CartDrawer />
              <div className="flex-1">
                <Routes>
                  <Route path="/" element={<HomePage />} />
                  <Route path="/track" element={<TrackPage />} />
                  <Route path="/admin" element={<AdminPage />} />
                  <Route path="/login" element={<AdminPage />} />
                </Routes>
              </div>
            </div>
          </BrowserRouter>
        </CartProvider>
      </AuthProvider>
    </ThemeProvider>
  );
}
