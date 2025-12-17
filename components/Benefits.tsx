import React from 'react';
import { motion } from 'framer-motion';
import { Shield, Diamond, UserCheck, Scissors, Compass, Feather, Check } from 'lucide-react';

export const Benefits: React.FC<{ onCtaClick?: () => void }> = ({ onCtaClick }) => {
  const cards = [
    {
      title: "Blindagem Emocional",
      icon: Shield,
      text: "Aprenda a proteger sua energia e crie um campo de força onde opiniões negativas e críticas não te atingem mais."
    },
    {
      title: "Autoestima Inabalável",
      icon: Diamond,
      text: "Reconecte-se com seu valor intrínseco. Sinta-se, na pele e na alma, merecedora de todo o amor e abundância da vida."
    },
    {
      title: "Controle das Emoções",
      icon: UserCheck,
      text: "Domine técnicas práticas e validadas para gerenciar crises de ansiedade, insegurança e momentos de tensão."
    },
    {
      title: "Fim dos Ciclos Tóxicos",
      icon: Scissors,
      text: "Identifique padrões nocivos e corte definitivamente relações que drenam sua vitalidade, felicidade e tempo."
    },
    {
      title: "Clareza de Propósito",
      icon: Compass,
      text: "Descubra sua verdadeira missão e caminhe com direção certa, confiança e propósito inabalável na vida."
    },
    {
      title: "Liberdade Emocional",
      icon: Feather,
      text: "Alcance a leveza de viver em seus próprios termos, sem amarras do passado."
    }
  ];

  return (
    <section id="beneficios" className="bg-black py-16 md:py-24 relative overflow-hidden scroll-mt-20">
      <div className="container mx-auto px-6 relative z-10">
        
        <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Coluna Imagem - Altura Ajustada para Mobile */}
            <motion.div 
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="relative order-2 lg:order-1"
            >
                {/* Adicionado bg-dark-800 como fallback visual caso a imagem demore a carregar */}
                <div className="relative rounded-[2rem] overflow-hidden border border-white/10 shadow-2xl group bg-dark-800">
                    {/* Gradiente ajustado para z-10 e opacidade controlada */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-transparent z-10" />
                    
                    {/* Nova Imagem: Mulher braços abertos, montanha/campo, alta qualidade */}
                    <img 
                        src="https://images.unsplash.com/photo-1469334031218-e382a71b716b?q=80&w=2000&auto=format&fit=crop" 
                        alt="Mulher Livre e Feliz" 
                        className="w-full h-[400px] md:h-[600px] lg:h-[700px] object-cover transition-transform duration-700 group-hover:scale-105 relative z-0"
                    />
                    
                    {/* Floating Card */}
                    <motion.div 
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.3 }}
                        className="absolute bottom-6 left-6 right-6 z-20 bg-dark-900/90 backdrop-blur-md border border-white/10 p-4 md:p-6 rounded-2xl shadow-lg"
                    >
                        <div className="flex items-start gap-4">
                            <div className="bg-green-500/20 p-2 md:p-3 rounded-full shrink-0">
                                <Check className="text-green-500 w-5 h-5 md:w-6 md:h-6" />
                            </div>
                            <div>
                                <h4 className="text-white font-bold text-base md:text-lg mb-1">Resultados Comprovados</h4>
                                <p className="text-gray-400 text-xs md:text-sm">Método testado e validado por centenas de mulheres que recuperaram sua soberania.</p>
                            </div>
                        </div>
                    </motion.div>
                </div>
                
                {/* Decorative Element */}
                <div className="absolute -z-10 -bottom-10 -left-10 w-40 h-40 md:w-64 md:h-64 bg-gold-500/10 rounded-full blur-[60px]" />
            </motion.div>

            {/* Coluna Conteúdo */}
            <div className="order-1 lg:order-2">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="mb-8 md:mb-12 text-center lg:text-left"
                >
                    <span className="text-gold-400 font-bold tracking-widest text-xs uppercase mb-3 block">
                        O Que Você Ganha
                    </span>
                    <h2 className="font-display text-3xl md:text-5xl text-white mb-6">
                        Uma Nova Versão <br />
                        <span className="text-gray-500">Mais Forte e Segura</span>
                    </h2>
                    <p className="text-gray-400 text-base md:text-lg">
                        Ao aplicar o método, você desbloqueia uma série de transformações internas que refletem em todas as áreas da sua vida.
                    </p>
                </motion.div>

                <div className="grid sm:grid-cols-2 gap-4 md:gap-6">
                    {cards.map((card, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: i * 0.1 }}
                            viewport={{ once: true }}
                            className="bg-dark-800 border border-white/5 p-5 md:p-6 rounded-2xl hover:bg-dark-700/50 transition-colors group"
                        >
                            <card.icon className="text-purple-500 w-8 h-8 md:w-10 md:h-10 mb-4 group-hover:text-gold-400 transition-colors" />
                            <h3 className="text-white font-bold text-lg mb-2">{card.title}</h3>
                            <p className="text-gray-400 text-xs md:text-sm leading-relaxed">
                                {card.text}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </div>
      </div>
    </section>
  );
};