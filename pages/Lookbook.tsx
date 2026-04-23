import { motion } from 'framer-motion';
import { Camera, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';

const lookbookItems = [
  {
    title: 'Urban Future',
    season: 'Primavera/Verão 2025',
    image: 'https://images.unsplash.com/photo-1700575306937-0855d570110d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmYXNoaW9uJTIwbG9va2Jvb2slMjBlZGl0b3JpYWx8ZW58MXx8fHwxNzYyODU3NDQ3fDA&ixlib=rb-4.1.0&q=80&w=1080'
  },
  {
    title: 'Minimal Essence',
    season: 'Primavera/Verão 2025',
    image: 'https://images.unsplash.com/photo-1640809201122-da5f8d1f8db4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmYXNoaW9uJTIwcGhvdG9ncmFwaHklMjBtb2RlbHxlbnwxfHx8fDE3NjI4OTEyMDB8MA&ixlib=rb-4.1.0&q=80&w=1080'
  },
  {
    title: 'Street Culture',
    season: 'Primavera/Verão 2025',
    image: 'https://images.unsplash.com/photo-1561151593-7059b6b4ff57?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsb29rYm9vayUyMHN0eWxlJTIwb3V0Zml0fGVufDF8fHx8MTc2MjkwOTI4NHww&ixlib=rb-4.1.0&q=80&w=1080'
  },
  {
    title: 'Tech Forward',
    season: 'Primavera/Verão 2025',
    image: 'https://images.unsplash.com/photo-1645457223071-f4c74d475e25?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmYXNoaW9uJTIwbW9kZWwlMjB1cmJhbnxlbnwxfHx8fDE3NjI5MDY4NTh8MA&ixlib=rb-4.1.0&q=80&w=1080'
  },
  {
    title: 'Night Edition',
    season: 'Outono/Inverno 2025',
    image: 'https://images.unsplash.com/photo-1618886614638-80e3c103d31a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtZW4lMjBmYXNoaW9ufGVufDF8fHx8MTc2MjgxMTMwNXww&ixlib=rb-4.1.0&q=80&w=1080'
  },
  {
    title: 'Elegant Lines',
    season: 'Outono/Inverno 2025',
    image: 'https://images.unsplash.com/photo-1617922001439-4a2e6562f328?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3b21lbiUyMGZhc2hpb258ZW58MXx8fHwxNzYyOTA5MTk1fDA&ixlib=rb-4.1.0&q=80&w=1080'
  }
];

export function Lookbook() {
  return (
    <div className="pt-24 min-h-screen bg-white">
      {/* Hero Section */}
      <section className="py-24 px-6 text-center bg-gradient-to-b from-purple-50/50 to-white">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-4xl mx-auto"
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2 }}
            className="inline-flex items-center gap-2 px-4 py-2 bg-purple-100 border border-purple-300 rounded-full mb-6"
          >
            <Camera className="w-4 h-4 text-purple-600" />
            <span className="text-sm text-purple-900">Editorial de Moda</span>
          </motion.div>
          
          <h1 className="text-5xl md:text-8xl mb-6 text-gray-900">
            LOOK<span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-pink-600">BOOK</span>
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Explore nossa visão de moda através de ensaios fotográficos exclusivos.
            Cada imagem conta uma história, cada look inspira um estilo de vida.
          </p>
        </motion.div>
      </section>

      {/* Lookbook Grid */}
      <section className="max-w-7xl mx-auto px-6 pb-24">
        {/* Featured Large Image */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-8 relative group overflow-hidden rounded-3xl aspect-[21/9] cursor-pointer"
        >
          <ImageWithFallback
            src={lookbookItems[0].image}
            alt={lookbookItems[0].title}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
          <div className="absolute bottom-8 left-8 text-white">
            <p className="text-sm mb-2 text-gray-300">{lookbookItems[0].season}</p>
            <h2 className="text-5xl md:text-7xl mb-4">{lookbookItems[0].title}</h2>
            
          </div>
        </motion.div>

        {/* Grid of Images */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {lookbookItems.slice(1).map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -10 }}
              className="group relative overflow-hidden rounded-3xl aspect-[3/4] cursor-pointer"
            >
              <ImageWithFallback
                src={item.image}
                alt={item.title}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="absolute bottom-8 left-8 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                <p className="text-sm mb-2 text-gray-300">{item.season}</p>
                <h3 className="text-3xl mb-3">{item.title}</h3>
                
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 px-6 bg-gradient-to-r from-purple-100 to-pink-100">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-4xl mx-auto text-center"
        >
          <h2 className="text-4xl md:text-6xl mb-6 text-gray-900">
            Inspire-se e <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-pink-600">Vista-se</span>
          </h2>
          <p className="text-lg text-gray-700 mb-8 max-w-2xl mx-auto">
            Todos os looks do nosso lookbook estão disponíveis na loja.
            Encontre as peças que você amou e crie seu próprio estilo.
          </p>
          <Link
            to="/colecoes"
            className="inline-flex items-center justify-center gap-3 px-8 py-4 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-full hover:shadow-lg hover:shadow-purple-400/50 transition-all"
          >
            <span>Explorar Produtos</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </motion.div>
      </section>
    </div>
  );
}
