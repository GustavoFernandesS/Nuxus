import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';

export function Privacidade() {
  return (
    <div className="pt-24 min-h-screen bg-white">
      <section className="relative h-40 flex items-center justify-center overflow-hidden mb-8">
        <ImageWithFallback
          src="https://images.unsplash.com/photo-1515378791036-0648a3ef77b2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080"
          alt="Privacidade"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/60 to-black/20" />
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="relative z-10 text-center text-white px-6">
          <h1 className="text-3xl md:text-5xl">Política de Privacidade</h1>
        </motion.div>
      </section>

      <div className="max-w-4xl mx-auto px-6 pb-24">
        <h2 className="text-2xl mb-4">Resumo da Política</h2>
        <p className="text-gray-700 leading-relaxed mb-4">A privacidade dos nossos clientes é prioridade. Coletamos informações necessárias para processar pedidos, oferecer suporte e melhorar produtos. Dados pessoais são usados conforme a legislação aplicável e não são vendidos a terceiros.</p>

        <h2 className="text-2xl mb-4">Quais dados coletamos</h2>
        <p className="text-gray-700 leading-relaxed mb-4">Coletamos dados de contato, endereço de entrega, informações de pagamento (processadas por provedores seguros) e dados de navegação para melhorar a experiência. Para ações de marketing utilizamos consentimento explícito, que pode ser revogado a qualquer momento.</p>

        <h2 className="text-2xl mb-4">Como protegemos os dados</h2>
        <p className="text-gray-700 leading-relaxed mb-4">Utilizamos práticas de segurança como criptografia em trânsito (HTTPS), controles de acesso e parceiros certificados para processamento de pagamentos. Mantemos políticas internas de retenção e eliminação de dados conforme necessidades legais.</p>

        <p className="text-gray-700 leading-relaxed">Se tiver dúvidas ou quiser exercer direitos (acesso, correção, exclusão), entre em contato pelo e-mail: privacidade@nexus.example.</p>
      </div>
    </div>
  );
}
