import { motion } from 'framer-motion';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';
import { Link } from 'react-router-dom';

export function Sustentabilidade() {
  return (
    <div className="pt-24 min-h-screen bg-white">
      <section className="relative h-64 flex items-center justify-center overflow-hidden mb-12">
        <ImageWithFallback
          src="https://images.unsplash.com/photo-1501004318641-b39e6451bec6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080"
          alt="Sustentabilidade"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/60 to-black/20" />
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="relative z-10 text-center text-white px-6">
          <h1 className="text-4xl md:text-6xl">Sustentabilidade</h1>
          <p className="mt-2 text-gray-200 max-w-2xl mx-auto">Compromisso com práticas responsáveis e materiais conscientes.</p>
        </motion.div>
      </section>

      <div className="max-w-4xl mx-auto px-6 pb-24">
        <h2 className="text-2xl mb-4">Práticas Sustentáveis</h2>
        <p className="text-gray-700 leading-relaxed mb-6">Sustentabilidade não é uma palavra de ordem para nós — é parte do processo. Desde a seleção de matérias-primas até a logística de entrega, adotamos práticas que reduzem o desperdício, economizam recursos e promovem transparência na cadeia de produção.</p>

        <h2 className="text-2xl mb-4">Transparência na Cadeia</h2>
        <p className="text-gray-700 leading-relaxed mb-6">Trabalhamos com fornecedores certificados e mantemos auditorias regulares. Sempre que possível, priorizamos fábricas locais para reduzir emissões de transporte e fortalecer ecossistemas produtivos regionais.</p>

        <h2 className="text-2xl mb-4">Materiais e Processos</h2>
        <p className="text-gray-700 leading-relaxed mb-6">Priorizamos materiais reciclados e certificações ambientais. Investimos em tecnologia para reduzir consumo de água e energia nos processos de tingimento e acabamento, e buscamos parceiros que compartilhem nossos valores.</p>

        <div className="mt-8 text-center">
          <Link to="/sobre" className="px-6 py-3 bg-purple-600 text-white rounded-full">Conheça nosso compromisso</Link>
        </div>
      </div>
    </div>
  );
}
