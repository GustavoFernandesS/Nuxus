import { motion } from 'framer-motion';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';

export function Cookies() {
  return (
    <div className="pt-24 min-h-screen bg-white">
      <section className="relative h-40 flex items-center justify-center overflow-hidden mb-8">
        <ImageWithFallback
          src="https://images.unsplash.com/photo-1510511459019-5dda7724fd87?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080"
          alt="Cookies"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/60 to-black/20" />
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="relative z-10 text-center text-white px-6">
          <h1 className="text-3xl md:text-5xl">Cookies</h1>
        </motion.div>
      </section>

      <div className="max-w-4xl mx-auto px-6 pb-24">
        <h2 className="text-2xl mb-4">O que são cookies?</h2>
        <p className="text-gray-700 leading-relaxed mb-4">Cookies são pequenos arquivos armazenados no seu navegador que ajudam a lembrar preferências, manter sessões e melhorar a experiência do usuário. Utilizamos cookies funcionais, analíticos e, quando consentido, de marketing.</p>

        <h2 className="text-2xl mb-4">Gerenciamento e Consentimento</h2>
        <p className="text-gray-700 leading-relaxed mb-4">Ao visitar o site você poderá aceitar ou recusar cookies não essenciais. Cookies essenciais são necessários para o funcionamento do carrinho e do checkout e não exigem consentimento. Você pode gerenciar preferências no seu navegador ou nas configurações de privacidade do site.</p>

        <h2 className="text-2xl mb-4">Terceiros</h2>
        <p className="text-gray-700 leading-relaxed mb-4">Algumas funcionalidades, como análise de tráfego e serviços de publicidade, dependem de cookies de terceiros. Nós selecionamos parceiros confiáveis e exigimos padrões mínimos de privacidade.</p>
      </div>
    </div>
  );
}
