import React from 'react';
import { motion } from 'framer-motion';
import { Brain, CalendarCheck, PiggyBank } from 'lucide-react';

const StepCard = ({ number, title, desc, icon: Icon, colorClass, delay }: any) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      whileHover={{ 
        y: -10, 
        backgroundColor: "#161616",
        boxShadow: "0 10px 40px -10px rgba(0,0,0,0.5)",
        borderColor: "rgba(234, 179, 8, 0.4)"
      }}
      viewport={{ once: true }}
      transition={{ delay }}
      className="bg-dark-800 border border-white/5 p-8 rounded-2xl relative transition-all cursor-default"
    >
      <div className={`w-16 h-16 rounded-full flex items-center justify-center mb-6 text-black font-bold text-xl relative z-10 ${colorClass}`}>
         <Icon size={32} />
         <div className="absolute -top-2 -right-2 bg-purple-600 text-white text-xs w-6 h-6 rounded-full flex items-center justify-center border-2 border-dark-800">
            {number}
         </div>
      </div>
      <h3 className="font-display text-2xl font-bold text-white mb-4">{title}</h3>
      <p className="text-gray-400 leading-relaxed text-sm">{desc}</p>
    </motion.div>
  );
};

export const Methodology: React.FC<{ onCtaClick?: () => void }> = ({ onCtaClick }) => {
  const steps = [
    {
      number: "01",
      title: "Reprogramação Emocional",
      desc: "Identifique e elimine as raízes profundas da dependência. O primeiro passo é alinhar razão e emoção para retomar o controle.",
      icon: Brain,
      colorClass: "bg-gold-400"
    },
    {
      number: "02",
      title: "Blindagem de Valor",
      desc: "Aprenda a reconhecer seu valor inegociável. Proteja sua energia e pare de aceitar menos do que você merece.",
      icon: PiggyBank,
      colorClass: "bg-gold-400"
    },
    {
      number: "03",
      title: "Plano de Ação Diário",
      desc: "Exercícios práticos e uma rotina estruturada para consolidar sua nova identidade soberana todos os dias.",
      icon: CalendarCheck,
      colorClass: "bg-gold-400"
    }
  ];

  return (
    <section id="como-funciona" className="py-24 bg-dark-900 relative scroll-mt-28">
       <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-purple-900/10 via-dark-900 to-dark-900" />
       
      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-20">
          <span className="inline-block py-1 px-3 rounded-lg bg-purple-900/30 text-purple-300 text-xs font-bold uppercase tracking-widest mb-4 border border-purple-500/20">
            Metodologia Exclusiva
          </span>
          <h2 className="font-display text-4xl md:text-5xl text-white mb-6">
            O Caminho para a <span className="text-gold-400 border-b-4 border-gold-500/50">Soberania</span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto text-lg">
            Um sistema estruturado em 3 pilares essenciais para eliminar a dependência emocional e blindar sua autoestima definitivamente.
          </p>
        </div>

        {/* Progress Line (Desktop) */}
        <div className="hidden md:block absolute left-1/2 -translate-x-1/2 top-[45%] w-3/4 h-1 bg-gradient-to-r from-purple-900/50 via-gold-500/50 to-purple-900/50 z-0 rounded-full" />

        <div className="grid md:grid-cols-3 gap-8 relative z-10">
          {steps.map((step, index) => (
            <StepCard key={index} {...step} delay={index * 0.2} />
          ))}
        </div>

        <div className="mt-20 text-center">
            <h3 className="text-lg md:text-xl text-white font-medium mb-8">Você está a um passo de se tornar a protagonista da sua própria história.</h3>
            <button 
              onClick={onCtaClick}
              className="w-full sm:w-auto bg-gold-500 hover:bg-gold-400 text-black px-6 py-3 md:px-12 md:py-4 rounded-full font-bold text-base md:text-lg shadow-[0_0_20px_rgba(234,179,8,0.3)] hover:shadow-[0_0_40px_rgba(234,179,8,0.5)] transition-all"
            >
                Quero Começar Minha Transformação &rarr;
            </button>
            <p className="mt-4 text-xs text-gray-500">Garantia de 7 dias ou seu dinheiro de volta.</p>
        </div>
      </div>
    </section>
  );
};