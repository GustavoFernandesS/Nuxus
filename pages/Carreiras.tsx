import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';

export function Carreiras() {
  return (
    <div className="pt-24 min-h-screen bg-white">
      <section className="relative h-64 flex items-center justify-center overflow-hidden mb-12">
        <ImageWithFallback
          src="https://images.unsplash.com/photo-1556761175-4b46a572b786?auto=format&fit=crop&w=1350&q=80"
          alt="Carreiras"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/60 to-black/20" />
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="relative z-10 text-center text-white px-6">
          <h1 className="text-4xl md:text-6xl">Carreiras</h1>
          <p className="mt-2 text-gray-200 max-w-2xl mx-auto">Junte-se a uma equipe criativa e colaborativa.</p>
        </motion.div>
      </section>

      <div className="max-w-4xl mx-auto px-6 pb-24">
        <h2 className="text-2xl mb-4">Vagas</h2>
        <p className="text-gray-700 leading-relaxed mb-6">Estamos sempre à procura de pessoas curiosas, proativas e com vontade de transformar ideias em produtos. Consulte nossa página de vagas para oportunidades atuais ou envie seu portfólio para recrutamento aberto.</p>

        <h2 className="text-2xl mb-4">Cultura</h2>
        <p className="text-gray-700 leading-relaxed mb-6">Nossa cultura é baseada em autonomia com responsabilidade. Incentivamos aprendizagem constante, feedback construtivo e colaboração entre times multidisciplinares. Oferecemos benefícios que apoiam crescimento profissional e bem-estar.</p>

        <h2 className="text-2xl mb-4">Processo Seletivo</h2>
        <p className="text-gray-700 leading-relaxed mb-6">Valorizamos processos transparentes: triagem de portfólios, entrevistas técnicas e desafios práticos quando necessário. Nosso objetivo é encontrar encaixe cultural e técnico para garantir sucesso mútuo.</p>

        <div className="mt-8 text-center">
          <a href="mailto:rh@nexus.example" className="px-6 py-3 bg-purple-600 text-white rounded-full">Enviar currículo</a>
        </div>
      </div>
    </div>
  );
}
