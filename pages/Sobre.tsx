import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';

export function Sobre() {
  return (
    <div className="pt-24 min-h-screen bg-white">
      <section className="relative h-64 flex items-center justify-center overflow-hidden mb-12">
        <ImageWithFallback
          src="https://images.unsplash.com/photo-1524504388940-b1c1722653e1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080"
          alt="Sobre Nós"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/60 to-black/20" />
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="relative z-10 text-center text-white px-6">
          <h1 className="text-4xl md:text-6xl">Sobre Nós</h1>
          <p className="mt-2 text-gray-200 max-w-2xl mx-auto">Conheça a nossa história, missão e propósito.</p>
        </motion.div>
      </section>

      <div className="max-w-4xl mx-auto px-6 pb-24">
        <h2 className="text-2xl mb-4">Nossa Missão</h2>
        <p className="text-gray-700 leading-relaxed mb-6">Na NEXUS, nossa missão é projetar roupas que combinam estética e funcionalidade, usando tecnologia para criar peças duráveis, confortáveis e com identificação forte. Trabalhamos para que cada coleção conte uma história — do conceito ao acabamento — com foco em qualidade e experiência do usuário.</p>

        <h2 className="text-2xl mb-4">Nossa Abordagem</h2>
        <p className="text-gray-700 leading-relaxed mb-6">Adotamos um processo colaborativo que envolve pesquisa de tendências, prototipagem rápida e testes de usabilidade. Valorizamos decisões baseadas em dados e feedback real de clientes, o que nos permite iterar com agilidade e entregar produtos relevantes ao mercado.</p>

        <h2 className="text-2xl mb-4">Nossa Equipe</h2>
        <p className="text-gray-700 leading-relaxed mb-6">Somos uma equipe multidisciplinar composta por designers, desenvolvedores de produto, especialistas em materiais e profissionais de marketing. Trabalhamos em sinergia para lançar coleções coerentes e protagonizar experiências de marca memoráveis.</p>

        <h2 className="text-2xl mb-4">Compromisso com Clientes e Parceiros</h2>
        <p className="text-gray-700 leading-relaxed mb-6">Como estúdio e marca, priorizamos transparência, prazos e qualidade. Para clientes corporativos e parceiros, oferecemos processos documentados, entregas pontuais e suporte dedicado durante todo o ciclo do projeto.</p>

        <div className="mt-8 text-center">
          <Link to="/colecoes" className="px-6 py-3 bg-purple-600 text-white rounded-full">Explorar Coleções</Link>
        </div>
      </div>
    </div>
  );
}
