import { motion } from 'framer-motion';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';
import { Link } from 'react-router-dom';

export function Atendimento() {
  return (
    <div className="pt-24 min-h-screen bg-white">
      <section className="relative h-48 flex items-center justify-center overflow-hidden mb-12">
        <ImageWithFallback
          src="https://images.unsplash.com/photo-1556761175-4b46a572b786?auto=format&fit=crop&w=1350&q=80"
          alt="Atendimento ao Cliente"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/60 to-black/20" />
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="relative z-10 text-center text-white px-6">
          <h1 className="text-4xl md:text-6xl">Atendimento</h1>
          <p className="mt-2 text-gray-200 max-w-2xl mx-auto">Estamos aqui para ajudar — suporte humano e rápido para clientes e parceiros.</p>
        </motion.div>
      </section>

      <div className="max-w-4xl mx-auto px-6 pb-24">
        <h2 className="text-2xl mb-4">Canais de Atendimento</h2>
        <p className="text-gray-700 leading-relaxed mb-4">Nosso time de atendimento está disponível por e-mail, chat e telefone para esclarecer dúvidas antes, durante e após a compra. Priorizamos respostas claras, orientações práticas e resolução rápida de problemas.</p>

        <ul className="list-disc list-inside text-gray-700 mb-6">
          <li><strong>E-mail:</strong> suporte@nexus.example — resposta em até 24h úteis.</li>
          <li><strong>Chat ao vivo:</strong> disponível no rodapé do site (horário comercial).</li>
          <li><strong>Telefone:</strong> +55 (11) 4000-0000 — segunda a sexta, 9h–18h.</li>
        </ul>

        <h2 className="text-2xl mb-4">Ajuda rápida</h2>
        <p className="text-gray-700 leading-relaxed mb-4">Antes de nos contatar, verifique a seção de <Link to="/faq" className="text-purple-600 hover:underline">FAQ</Link> ou as páginas de Entregas e Trocas — muitas dúvidas são resolvidas imediatamente ali.</p>

        <div className="mt-8 text-center">
          <a href="mailto:suporte@nexus.example" className="px-6 py-3 bg-purple-600 text-white rounded-full">Enviar e-mail</a>
        </div>
      </div>
    </div>
  );
}
