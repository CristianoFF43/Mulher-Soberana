import React from 'react';
import { motion } from 'framer-motion';
import { Check, X, ArrowRight } from 'lucide-react';

export const Diagnosis: React.FC<{ onCtaClick?: () => void }> = ({ onCtaClick }) => {
  return (
    <section id="pra-quem-e" className="py-24 bg-dark-800 relative scroll-mt-28">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="inline-block bg-gold-500/10 px-4 py-1.5 rounded-full mb-4">
            <span className="text-gold-500 font-bold text-xs uppercase tracking-wider">Diagnóstico</span>
          </div>
          <h2 className="font-display text-4xl md:text-5xl text-white mb-4">
            Descubra se o método é <span className="text-gold-400">para você</span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Não perca seu tempo se não estiver pronta. Este método foi desenhado exclusivamente para quem quer resultados reais.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {/* Card: For You (Green) - Swapped to left for emphasis on target audience */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            whileHover={{ scale: 1.02, boxShadow: "0 20px 40px -15px rgba(34,197,94,0.1)" }}
            viewport={{ once: true }}
            className="bg-dark-900 border border-green-500/30 p-8 rounded-3xl relative overflow-hidden group shadow-[0_0_30px_rgba(34,197,94,0.05)] order-1 md:order-1 transition-all"
          >
            <div className="absolute top-0 right-0 w-32 h-32 bg-green-500/10 rounded-bl-[100px] transition-all group-hover:bg-green-500/20" />
            <h3 className="text-2xl font-bold text-green-500 mb-8 flex items-center gap-3">
              <div className="bg-green-500/20 p-2 rounded-lg"><Check className="w-6 h-6" /></div> 
              PARA QUEM É
            </h3>
            <ul className="space-y-6 text-gray-300">
              {[
                "Mulheres que se sentem presas emocionalmente ao passado e ex-parceiros.",
                "Quem deseja recuperar a autoestima perdida após relacionamentos tóxicos.",
                "Para quem quer parar de aceitar migalhas de afeto e se priorizar.",
                "Mulheres dispostas a assumir o controle da própria felicidade.",
                "Quem busca independência emocional definitiva."
              ].map((item, i) => (
                <li key={i} className="flex items-start gap-4">
                  <div className="w-6 h-6 rounded-full bg-green-500/20 flex items-center justify-center shrink-0 mt-0.5">
                    <Check className="w-3.5 h-3.5 text-green-500" />
                  </div>
                  <span className="leading-relaxed">{item}</span>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Card: Not For You (Red) */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            whileHover={{ scale: 1.02, opacity: 1, boxShadow: "0 20px 40px -15px rgba(239,68,68,0.1)" }}
            viewport={{ once: true }}
            className="bg-dark-900 border border-red-500/20 p-8 rounded-3xl relative overflow-hidden group order-2 md:order-2 opacity-80 transition-all"
          >
             <div className="absolute top-0 right-0 w-32 h-32 bg-red-500/5 rounded-bl-[100px] transition-all group-hover:bg-red-500/10" />
            <h3 className="text-2xl font-bold text-red-400 mb-8 flex items-center gap-3">
              <div className="bg-red-500/20 p-2 rounded-lg"><X className="w-6 h-6" /></div>
              NÃO É PARA VOCÊ SE
            </h3>
            <ul className="space-y-6 text-gray-400">
              {[
                "Você procura fórmulas mágicas sem esforço pessoal.",
                "Não está disposta a olhar para si mesma com verdade e profundidade.",
                "Acha que a culpa dos seus problemas é sempre 100% do outro.",
                "Prefere continuar no papel de vítima das circunstâncias da vida.",
                "Não quer investir tempo e energia no seu próprio desenvolvimento."
              ].map((item, i) => (
                <li key={i} className="flex items-start gap-4">
                  <div className="w-6 h-6 rounded-full bg-red-900/30 flex items-center justify-center shrink-0 mt-0.5">
                     <X className="w-3.5 h-3.5 text-red-500" />
                  </div>
                  <span className="leading-relaxed">{item}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>

        <div className="text-center mt-16">
            <h3 className="font-display text-2xl md:text-4xl text-white mb-6">Decida ser a <span className="text-white">protagonista</span> da sua história</h3>
            
            <p className="text-gray-400 mb-6 max-w-2xl mx-auto">Se você se identificou com a coluna da esquerda, seu lugar é aqui. Chegou a hora de dar o próximo passo.</p>

            {/* Preço Inserido com Animação - Reposicionado e com cor Verde */}
            <div className="flex flex-col items-center justify-center mb-6">
                 <span className="text-gray-500 text-xs line-through block mb-1">De R$ 149,90</span>
                 <motion.div 
                    animate={{ scale: [1, 1.05, 1] }}
                    transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                    className="flex items-center gap-3"
                 >
                    <span className="text-3xl font-bold text-white tracking-tight">R$ 29,90</span>
                    <span className="bg-green-600/20 text-green-400 border border-green-600/30 text-xs font-bold px-2 py-0.5 rounded">-80% OFF</span>
                 </motion.div>
            </div>
            
            <button 
              onClick={onCtaClick}
              className="w-full sm:w-auto bg-gold-500 text-black px-6 py-3 md:px-10 md:py-4 rounded-full font-bold uppercase tracking-wider hover:bg-gold-400 transition-all flex items-center justify-center gap-2 mx-auto shadow-[0_0_20px_rgba(234,179,8,0.3)]"
            >
                Sim, eu quero ser uma Mulher Soberana
                <ArrowRight size={20} />
            </button>
            <p className="text-xs text-gray-600 mt-4">Acesso imediato • 7 dias de garantia • Pagamento seguro</p>
        </div>
      </div>
    </section>
  );
};