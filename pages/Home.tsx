import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ChevronRight, Star } from 'lucide-react';
import { ProductCard } from '../components/ProductCard';
import { HeroSection } from '../components/HeroSection';

const products = [
  {
    id: 1,
    name: 'Future Tech Hoodie',
    price: 299.90,
    category: 'Moletons',
    image: 'hoodie fashion',
    tag: 'Novo'
  },
  {
    id: 2,
    name: 'Cyber Jogger Pants',
    price: 249.90,
    category: 'Calças',
    image: 'modern pants',
    tag: 'Destaque'
  },
  {
    id: 3,
    name: 'Minimal Tech Tee',
    price: 149.90,
    category: 'Camisetas',
    image: 'minimal tshirt',
    tag: 'Best Seller'
  },
  {
    id: 4,
    name: 'Urban Jacket',
    price: 449.90,
    category: 'Jaquetas',
    image: 'urban jacket',
    tag: 'Novo'
  },
  {
    id: 5,
    name: 'Street Cap',
    price: 99.90,
    category: 'Acessórios',
    image: 'street cap',
    tag: 'Destaque'
  },
  {
    id: 6,
    name: 'Tech Cargo',
    price: 329.90,
    category: 'Calças',
    image: 'cargo pants',
    tag: 'Novo'
  }
];

const collections = [
  { name: 'Streetwear', items: 24, path: '/colecoes/streetwear' },
  { name: 'Tech Wear', items: 18, path: '/colecoes/techwear' },
  { name: 'Minimal', items: 32, path: '/colecoes/minimal' },
  { name: 'Sport', items: 15, path: '/colecoes/sport' }
];

export function Home() {
  // Scroll-driven animation removed per user request — use static values so the
  // hero content and image remain visible and do not fade with scroll.
  const contentOpacity = 1;
  const contentScale = 1;
  const imageOpacity = 1;

  return (
    <>
      {/* Hero Section */}
  <HeroSection contentOpacity={contentOpacity} contentScale={contentScale} imageOpacity={imageOpacity} />

      {/* Collections Section */}
      <section className="py-24 px-6 relative bg-gradient-to-b from-white via-purple-50/30 to-white">
        <div className="max-w-7xl mx-auto relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-5xl md:text-7xl mb-4 text-gray-900">
              EXPLORE AS <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-pink-600">COLEÇÕES</span>
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Descubra as últimas tendências em moda urbana e tech wear
            </p>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
            {collections.map((collection, index) => (
              <Link key={collection.name} to={collection.path}>
                <motion.div
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ scale: 1.05, y: -10 }}
                  className="group relative bg-gradient-to-br from-purple-100/50 to-pink-100/50 rounded-2xl p-8 border border-gray-200 hover:border-purple-400 transition-all duration-500 cursor-pointer overflow-hidden"
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-purple-500/0 to-pink-500/0 group-hover:from-purple-500/10 group-hover:to-pink-500/10 transition-all duration-500" />
                  
                  <div className="relative z-10">
                    <h3 className="text-2xl md:text-3xl mb-2 text-gray-900">{collection.name}</h3>
                    <p className="text-gray-600 text-sm">{collection.items} itens</p>
                    <ChevronRight className="w-6 h-6 mt-4 group-hover:translate-x-2 transition-transform text-purple-600" />
                  </div>

                  <div className="absolute top-0 right-0 w-32 h-32 bg-purple-400/20 rounded-full blur-3xl group-hover:scale-150 transition-transform duration-500" />
                </motion.div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Products Section */}
      <section className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="mb-16"
          >
            <div className="flex items-center gap-4 mb-4">
              <Star className="w-6 h-6 text-purple-600" />
              <span className="text-purple-600 tracking-wider">DESTAQUES</span>
            </div>
            <h2 className="text-5xl md:text-7xl text-gray-900">
              PRODUTOS EM <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-pink-600">DESTAQUE</span>
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {products.map((product, index) => (
              <ProductCard key={product.id} product={product} index={index} />
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-32 px-6 relative overflow-hidden bg-gradient-to-r from-purple-100 to-pink-100">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-purple-300/30 rounded-full blur-[120px]" />
        
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-4xl mx-auto text-center relative z-10"
        >
          <h2 className="text-4xl md:text-7xl mb-6 text-gray-900">
            PRONTO PARA O <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-pink-600">FUTURO</span>?
          </h2>
          <p className="text-gray-700 text-lg md:text-xl mb-8 max-w-2xl mx-auto">
            Cadastre-se e receba 15% de desconto na primeira compra + acesso exclusivo às novidades
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <input
              type="email"
              placeholder="Seu melhor e-mail"
              className="w-full sm:w-96 px-6 py-4 bg-white border border-gray-300 rounded-full focus:outline-none focus:border-purple-600 transition-colors"
            />
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="w-full sm:w-auto px-8 py-4 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-full hover:shadow-lg hover:shadow-purple-400/50 transition-all"
            >
              Cadastrar
            </motion.button>
          </div>
        </motion.div>
      </section>
    </>
  );
}
