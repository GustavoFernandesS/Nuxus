import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ChevronRight, Sparkles } from 'lucide-react';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';

const collections = [
  {
    name: 'Streetwear',
    description: 'Moda urbana com atitude e personalidade',
    items: 24,
    path: '/colecoes/streetwear',
    image: 'https://images.unsplash.com/photo-1538329972958-465d6d2144ed?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdHJlZXR3ZWFyJTIwZmFzaGlvbnxlbnwxfHx8fDE3NjI4MjcwODN8MA&ixlib=rb-4.1.0&q=80&w=1080'
  },
  {
    name: 'Tech Wear',
    description: 'Tecnologia e funcionalidade em cada peça',
    items: 18,
    path: '/colecoes/techwear',
    image: 'https://images.unsplash.com/photo-1535730142260-496e3db19f6f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0ZWNod2VhciUyMG91dGZpdHxlbnwxfHx8fDE3NjI5MDkxOTZ8MA&ixlib=rb-4.1.0&q=80&w=1080'
  },
  {
    name: 'Minimal',
    description: 'Elegância minimalista e design atemporal',
    items: 32,
    path: '/colecoes/minimal',
    image: 'https://images.unsplash.com/photo-1574201635302-388dd92a4c3f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtaW5pbWFsJTIwZmFzaGlvbnxlbnwxfHx8fDE3NjI5MDkxOTd8MA&ixlib=rb-4.1.0&q=80&w=1080'
  },
  {
    name: 'Sport',
    description: 'Performance e estilo para quem não para',
    items: 15,
    path: '/colecoes/sport',
    image: 'https://images.unsplash.com/photo-1679768763201-e07480531b49?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzcG9ydHN3ZWFyJTIwYXRobGV0aWN8ZW58MXx8fHwxNzYyOTA5MTk3fDA&ixlib=rb-4.1.0&q=80&w=1080'
  }
];

export function Colecoes() {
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
            <Sparkles className="w-4 h-4 text-purple-600" />
            <span className="text-sm text-purple-900">Explore Nossas Coleções</span>
          </motion.div>
          
          <h1 className="text-5xl md:text-8xl mb-6 text-gray-900">
            COLEÇÕES <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-pink-600">2025</span>
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Descubra mundos únicos de estilo. Cada coleção conta uma história diferente,
            criada para expressar quem você é.
          </p>
        </motion.div>
      </section>

      {/* Collections Grid */}
      <section className="max-w-7xl mx-auto px-6 pb-24">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {collections.map((collection, index) => (
            <Link key={collection.name} to={collection.path}>
              <motion.div
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -10 }}
                className="group relative overflow-hidden rounded-3xl aspect-[4/5] cursor-pointer"
              >
                {/* Image */}
                <ImageWithFallback
                  src={collection.image}
                  alt={collection.name}
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                
                {/* Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
                
                {/* Content */}
                <div className="absolute inset-0 p-8 flex flex-col justify-end text-white">
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 + 0.2 }}
                  >
                    <div className="mb-4 inline-block px-3 py-1 bg-white/20 backdrop-blur-xl rounded-full text-sm">
                      {collection.items} Produtos
                    </div>
                    <h2 className="text-4xl md:text-6xl mb-3">{collection.name}</h2>
                    <p className="text-gray-200 text-lg mb-6">{collection.description}</p>
                    
                    <div className="flex items-center gap-2 text-white group-hover:gap-4 transition-all">
                      <span>Explorar Coleção</span>
                      <ChevronRight className="w-5 h-5" />
                    </div>
                  </motion.div>
                </div>

                {/* Hover Border Effect */}
                <div className="absolute inset-0 border-4 border-transparent group-hover:border-purple-500/50 rounded-3xl transition-all duration-500" />
              </motion.div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
