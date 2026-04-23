import { motion } from 'framer-motion';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';
import { Link } from 'react-router-dom';

export function Imprensa() {
  return (
    <div className="pt-24 min-h-screen bg-white">
      <section className="relative h-64 flex items-center justify-center overflow-hidden mb-12">
        <ImageWithFallback
          src="https://picsum.photos/seed/imprensa/1350/480"
          alt="Imprensa"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/60 to-black/20" />
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="relative z-10 text-center text-white px-6">
          <h1 className="text-4xl md:text-6xl">Imprensa</h1>
          <p className="mt-2 text-gray-200 max-w-2xl mx-auto">Contato para imprensa, releases e materiais de mídia.</p>
        </motion.div>
      </section>

      <div className="max-w-4xl mx-auto px-6 pb-24">
        <h2 className="text-2xl mb-4">Contato para Mídia</h2>
        <p className="text-gray-700 leading-relaxed mb-6">Para solicitações de imprensa, material editorial ou parcerias de conteúdo, entre em contato com nossa assessoria de imprensa: imprensa@nexus.example. Podemos fornecer releases, imagens em alta resolução e agendar entrevistas com fundadores e designers.</p>

        <h2 className="text-2xl mb-4">Kit de Imprensa</h2>
        <p className="text-gray-700 leading-relaxed mb-6">Nosso kit de imprensa inclui biografias da equipe, fotografias das coleções e guias de marca. Solicite o kit por e-mail e receberá um link seguro para download.</p>

        <div className="mt-8 text-center">
          <a href="mailto:imprensa@nexus.example" className="px-6 py-3 bg-purple-600 text-white rounded-full">Solicitar Kit</a>
        </div>
      </div>
    </div>
  );
}
