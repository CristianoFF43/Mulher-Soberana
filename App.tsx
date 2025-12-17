import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { VSLSection } from './components/VSLSection';
import { Diagnosis } from './components/Diagnosis';
import { Methodology } from './components/Methodology';
import { Benefits } from './components/Benefits';
import { Bonus } from './components/Bonus';
import { Testimonials } from './components/Testimonials';
import { FAQ } from './components/FAQ';
import { LeadModal } from './components/LeadModal';
import { Footer } from './components/Footer';
import { CheckCircle2 } from 'lucide-react';

const FinalCta = ({ onOpen }: { onOpen: () => void }) => (
  <section className="py-20 md:py-32 bg-gradient-to-b from-purple-950/20 to-black relative text-center px-6 border-t border-white/5">
    <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-5"></div>
    <div className="relative z-10 max-w-3xl mx-auto">
      <h2 className="font-display text-3xl md:text-4xl lg:text-6xl text-white mb-4">
        Sua Transformação <span className="text-purple-500">Começa Agora</span>
      </h2>
      <p className="text-base md:text-xl text-gray-300 mb-8 leading-relaxed">
        Diga adeus à dependência emocional e assuma o controle da sua vida amorosa e pessoal hoje mesmo. Você merece ser a protagonista da sua própria história.
      </p>
      
      {/* Bloco de Preço Inserido - Tom Roxo */}
      <div className="flex flex-col items-center justify-center mb-8">
          <span className="text-gray-500 text-xs line-through block mb-1">De R$ 149,90</span>
          <motion.div 
            animate={{ scale: [1, 1.05, 1] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            className="flex items-center gap-3"
          >
            <span className="text-4xl font-bold text-white tracking-tight">R$ 29,90</span>
            <span className="bg-purple-600/20 text-purple-300 border border-purple-600/30 text-xs font-bold px-2 py-0.5 rounded">-80% OFF</span>
          </motion.div>
      </div>

      <button 
        onClick={onOpen}
        className="w-full sm:w-auto bg-purple-600 text-white px-6 py-3 md:px-12 md:py-5 rounded-lg font-bold text-sm md:text-xl uppercase tracking-widest hover:bg-purple-500 transition-all shadow-[0_0_40px_rgba(147,51,234,0.4)] hover:shadow-[0_0_60px_rgba(147,51,234,0.6)] hover:-translate-y-1 flex items-center justify-center gap-3 mx-auto"
      >
        ACESSAR O MÉTODO MULHER SOBERANA &rarr;
      </button>

      <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6 text-sm text-gray-400 max-w-4xl mx-auto">
        <div className="flex items-center justify-center gap-3 bg-white/5 p-4 rounded-lg border border-white/5">
            <div className="bg-purple-500/20 p-2 rounded-full"><CheckCircle2 size={18} className="text-purple-400"/></div>
            <div className="text-left">
                <p className="font-bold text-white">Compra 100% Segura</p>
                <p className="text-xs">Dados protegidos</p>
            </div>
        </div>
        <div className="flex items-center justify-center gap-3 bg-white/5 p-4 rounded-lg border border-white/5">
            <div className="bg-purple-500/20 p-2 rounded-full"><CheckCircle2 size={18} className="text-purple-400"/></div>
             <div className="text-left">
                <p className="font-bold text-white">Garantia de 7 Dias</p>
                <p className="text-xs">Risco zero</p>
            </div>
        </div>
        <div className="flex items-center justify-center gap-3 bg-white/5 p-4 rounded-lg border border-white/5">
            <div className="bg-purple-500/20 p-2 rounded-full"><CheckCircle2 size={18} className="text-purple-400"/></div>
             <div className="text-left">
                <p className="font-bold text-white">Parcele em até 10x</p>
                <p className="text-xs">Facilidade no pagamento</p>
            </div>
        </div>
      </div>
    </div>
  </section>
);

const App: React.FC = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const openModal = () => setIsModalOpen(true);

  return (
    <div className="bg-dark-900 min-h-screen text-white selection:bg-purple-500 selection:text-white font-sans">
      <Header onCtaClick={openModal} />
      
      <main>
        <Hero onCtaClick={openModal} />
        <VSLSection onCtaClick={openModal} />
        <Benefits onCtaClick={openModal} />
        <Methodology onCtaClick={openModal} />
        <Bonus onCtaClick={openModal} />
        <Testimonials />
        <Diagnosis onCtaClick={openModal} />
        <FAQ onCtaClick={openModal} />
        <FinalCta onOpen={openModal} />
      </main>

      <Footer />
      <LeadModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </div>
  );
};

export default App;