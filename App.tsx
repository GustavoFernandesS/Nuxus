import { BrowserRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ShoppingBag, Menu, X } from 'lucide-react';
import { CartProvider, useCart } from './components/CartContext';
import { Home } from './pages/Home';
import { Novidades } from './pages/Novidades';
import { Colecoes } from './pages/Colecoes';
import { Masculino } from './pages/Masculino';
import { Feminino } from './pages/Feminino';
import { Acessorios } from './pages/Acessorios';
import { Lookbook } from './pages/Lookbook';
import Streetwear from './pages/collections/Streetwear';
import TechWear from './pages/collections/TechWear';
import { Minimal } from './pages/collections/Minimal';
import { Sport } from './pages/collections/Sport';
import { Sobre } from './pages/Sobre';
import { Sustentabilidade } from './pages/Sustentabilidade';
import { Carreiras } from './pages/Carreiras';
import { Imprensa } from './pages/Imprensa';
import { Privacidade } from './pages/Privacidade';
import { Termos } from './pages/Termos';
import { Cookies } from './pages/Cookies';
import { Atendimento } from './pages/Atendimento';
import { Entregas } from './pages/Entregas';
import { Trocas } from './pages/Trocas';
import { FAQ } from './pages/FAQ';
import Carrinho from './pages/Carrinho';
import Checkout from './pages/Checkout';
import Pagamento from './pages/Pagamento';

function Navigation() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const { totalItems } = useCart();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
    window.scrollTo(0, 0);
  }, [location]);

  const navItems = [
    { name: 'Novidades', path: '/novidades' },
    { name: 'Coleções', path: '/colecoes' },
    { name: 'Masculino', path: '/masculino' },
    { name: 'Feminino', path: '/feminino' },
    { name: 'Acessórios', path: '/acessorios' }
  ];

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled ? 'bg-white/80 backdrop-blur-xl border-b border-gray-200 shadow-sm' : 'bg-white'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link to="/">
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="text-2xl tracking-wider cursor-pointer text-gray-900"
            >
              NEXUS<span className="text-purple-600">.</span>
            </motion.div>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-8">
            {navItems.map((item) => (
              <Link key={item.name} to={item.path}>
                <motion.div
                  className="relative group"
                  whileHover={{ y: -2 }}
                >
                  <span className="text-sm tracking-wide text-gray-700 hover:text-purple-600 transition-colors">
                    {item.name}
                  </span>
                  <span className="absolute -bottom-1 left-0 w-0 h-[2px] bg-purple-600 group-hover:w-full transition-all duration-300" />
                </motion.div>
              </Link>
            ))}
          </div>

          {/* Right Icons */}
          <div className="flex items-center gap-4">
            <Link to="/carrinho">
              <motion.div
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                className="relative text-gray-900"
              >
                <ShoppingBag className="w-5 h-5" />
                <span className="absolute -top-2 -right-2 bg-purple-600 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center">
                  {totalItems}
                </span>
              </motion.div>
            </Link>
            
            <button
              className="md:hidden text-gray-900"
              onClick={() => setMenuOpen(!menuOpen)}
            >
              {menuOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <motion.div
        initial={{ height: 0 }}
        animate={{ height: menuOpen ? 'auto' : 0 }}
        className="md:hidden overflow-hidden bg-white/95 backdrop-blur-xl border-t border-gray-200"
      >
        <div className="px-6 py-4 space-y-4">
          {navItems.map((item) => (
            <Link
              key={item.name}
              to={item.path}
              className="block py-2 text-lg text-gray-700 hover:text-purple-600 transition-colors"
            >
              {item.name}
            </Link>
          ))}
        </div>
      </motion.div>
    </motion.nav>
  );
}

function Footer() {
  return (
    <footer className="border-t border-gray-200 py-12 px-6 bg-gray-50">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-12">
          <div>
            <h3 className="mb-4 text-gray-900">Loja</h3>
            <ul className="space-y-2 text-gray-600 text-sm">
              <li><Link to="/novidades" className="hover:text-purple-600 transition-colors">Novidades</Link></li>
              <li><Link to="/masculino" className="hover:text-purple-600 transition-colors">Masculino</Link></li>
              <li><Link to="/feminino" className="hover:text-purple-600 transition-colors">Feminino</Link></li>
              <li><Link to="/acessorios" className="hover:text-purple-600 transition-colors">Acessórios</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="mb-4 text-gray-900">Ajuda</h3>
            <ul className="space-y-2 text-gray-600 text-sm">
              <li><Link to="/atendimento" className="hover:text-purple-600 transition-colors">Atendimento</Link></li>
              <li><Link to="/entregas" className="hover:text-purple-600 transition-colors">Entregas</Link></li>
              <li><Link to="/trocas" className="hover:text-purple-600 transition-colors">Trocas</Link></li>
              <li><Link to="/faq" className="hover:text-purple-600 transition-colors">FAQ</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="mb-4 text-gray-900">Sobre</h3>
            <ul className="space-y-2 text-gray-600 text-sm">
              <li><Link to="/sobre" className="hover:text-purple-600 transition-colors">Sobre Nós</Link></li>
              <li><Link to="/sustentabilidade" className="hover:text-purple-600 transition-colors">Sustentabilidade</Link></li>
              <li><Link to="/carreiras" className="hover:text-purple-600 transition-colors">Carreiras</Link></li>
              <li><Link to="/imprensa" className="hover:text-purple-600 transition-colors">Imprensa</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="mb-4 text-gray-900">Social</h3>
            <ul className="space-y-2 text-gray-600 text-sm">
              <li><a href="#" className="hover:text-purple-600 transition-colors">Instagram</a></li>
              <li><a href="#" className="hover:text-purple-600 transition-colors">TikTok</a></li>
              <li><a href="#" className="hover:text-purple-600 transition-colors">Twitter</a></li>
              <li><a href="#" className="hover:text-purple-600 transition-colors">YouTube</a></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-200 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-600 text-sm">© 2025 NEXUS. Todos os direitos reservados.</p>
          <div className="flex gap-6 text-gray-600 text-sm">
            <Link to="/privacidade" className="hover:text-purple-600 transition-colors">Privacidade</Link>
            <Link to="/termos" className="hover:text-purple-600 transition-colors">Termos</Link>
            <Link to="/cookies" className="hover:text-purple-600 transition-colors">Cookies</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default function App() {
  return (
    <Router basename="/">
      <CartProvider>
        <div className="bg-white text-gray-900 overflow-x-hidden min-h-screen">
          <Navigation />

          <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/novidades" element={<Novidades />} />
          <Route path="/colecoes" element={<Colecoes />} />
          <Route path="/masculino" element={<Masculino />} />
          <Route path="/feminino" element={<Feminino />} />
          <Route path="/acessorios" element={<Acessorios />} />
          <Route path="/lookbook" element={<Lookbook />} />
          <Route path="/colecoes/streetwear" element={<Streetwear />} />
          <Route path="/colecoes/techwear" element={<TechWear />} />
          <Route path="/colecoes/minimal" element={<Minimal />} />
          <Route path="/colecoes/sport" element={<Sport />} />
          <Route path="/sobre" element={<Sobre />} />
          <Route path="/sustentabilidade" element={<Sustentabilidade />} />
          <Route path="/carreiras" element={<Carreiras />} />
          <Route path="/imprensa" element={<Imprensa />} />
          <Route path="/privacidade" element={<Privacidade />} />
          <Route path="/termos" element={<Termos />} />
          <Route path="/cookies" element={<Cookies />} />
          <Route path="/atendimento" element={<Atendimento />} />
          <Route path="/entregas" element={<Entregas />} />
          <Route path="/trocas" element={<Trocas />} />
          <Route path="/faq" element={<FAQ />} />
          <Route path="/carrinho" element={<Carrinho />} />
          <Route path="/checkout" element={<Checkout />} />
          <Route path="/pagamento" element={<Pagamento />} />
          <Route path="*" element={<Home />} />
          </Routes>

          <Footer />
        </div>
      </CartProvider>
    </Router>
  );
}