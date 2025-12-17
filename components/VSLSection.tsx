import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Play, Volume2, Clock, Star, ArrowRight } from 'lucide-react';

// Componente interno para isolar a lógica do vídeo
const VideoPlayerBlock: React.FC = () => {
    const [isPlaying, setIsPlaying] = useState(false);
    const videoRef = useRef<HTMLVideoElement>(null);
    const videoSrc = "components/video.mp4";

    const handlePlay = () => {
        if (videoRef.current) {
            videoRef.current.play();
            setIsPlaying(true);
        }
    };

    return (
        <div className="relative group z-10 w-full max-w-2xl mx-auto lg:mx-0">
             {/* Wrapper do Vídeo */}
            <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8 }}
                viewport={{ once: true }}
                className="relative"
            >
                {/* Artistic Border/Glow */}
                <div className="absolute -inset-1 bg-gradient-to-tr from-gold-600/20 via-purple-900/40 to-gold-600/20 rounded-2xl opacity-40 blur-lg group-hover:opacity-60 transition-opacity duration-1000" />
                
                <div className="relative rounded-2xl overflow-hidden bg-black border border-white/10 shadow-2xl aspect-video bg-dark-800">
                    <video
                        ref={videoRef}
                        className="w-full h-full object-cover"
                        src={videoSrc}
                        controls={isPlaying}
                        playsInline
                        onPause={() => setIsPlaying(false)}
                        onPlay={() => setIsPlaying(true)}
                    >
                        <p className="text-white text-center p-10">Seu navegador não suporta a tag de vídeo.</p>
                    </video>

                    <AnimatePresence>
                        {!isPlaying && (
                            <motion.div 
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                exit={{ opacity: 0 }}
                                className="absolute inset-0 z-20 flex items-center justify-center bg-black/60 backdrop-blur-[2px] cursor-pointer group"
                                onClick={handlePlay}
                            >
                                <img 
                                    src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=2864&auto=format&fit=crop" 
                                    alt="Capa do Vídeo" 
                                    className="absolute inset-0 w-full h-full object-cover opacity-50 mix-blend-overlay grayscale-[30%]"
                                />
                                <motion.button
                                    whileHover={{ scale: 1.1 }}
                                    whileTap={{ scale: 0.95 }}
                                    className="relative z-30 w-16 h-16 md:w-20 md:h-20 bg-gold-500 rounded-full flex items-center justify-center shadow-[0_0_40px_rgba(234,179,8,0.6)] pl-1"
                                >
                                    <Play size={28} className="text-black fill-black md:w-9 md:h-9" />
                                </motion.button>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>

                <div className="mt-3 flex items-center justify-center gap-2 text-[10px] md:text-xs text-gray-500 uppercase tracking-wider">
                    <Volume2 size={12} className="text-gold-500 animate-pulse" />
                    <span>Verifique se o som está ligado</span>
                </div>
            </motion.div>

            {/* Stats Bar - Otimizada para Mobile (Grid compacto ao invés de flex wrap desordenado) */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                viewport={{ once: true }}
                className="mt-4 md:mt-6 bg-dark-800 rounded-xl p-3 md:p-5 shadow-lg border border-white/5 relative z-0"
            >
                <div className="grid grid-cols-3 gap-2 divide-x divide-white/10">
                    <div className="text-center px-1">
                        <div className="text-lg md:text-2xl font-bold text-white mb-0.5 md:mb-1">5k+</div>
                        <div className="text-[8px] md:text-[10px] text-purple-400 uppercase tracking-widest leading-tight">Alunas</div>
                    </div>
                    <div className="text-center px-1">
                        <div className="text-lg md:text-2xl font-bold text-white mb-0.5 md:mb-1">98%</div>
                        <div className="text-[8px] md:text-[10px] text-purple-400 uppercase tracking-widest leading-tight">Satisfação</div>
                    </div>
                    <div className="text-center px-1">
                        <div className="text-lg md:text-2xl font-bold text-white mb-0.5 md:mb-1 flex justify-center items-center gap-1">
                            4.9 <Star size={12} className="text-gold-500 fill-gold-500 md:w-4 md:h-4" />
                        </div>
                        <div className="text-[8px] md:text-[10px] text-purple-400 uppercase tracking-widest leading-tight">Avaliação</div>
                    </div>
                </div>
            </motion.div>
        </div>
    );
};

export const VSLSection: React.FC<{ onCtaClick: () => void }> = ({ onCtaClick }) => {
  return (
    <section className="bg-dark-900 py-12 md:py-24 relative overflow-hidden border-t border-white/5">
      {/* Background Ambience Sutil */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-[50%] h-[80%] bg-purple-900/5 blur-[120px] pointer-events-none" />
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
            
            {/* COLUNA DA ESQUERDA */}
            <motion.div 
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="text-center lg:text-left"
            >
                <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="flex items-center justify-center lg:justify-start gap-2 mb-4"
                >
                    <div className="h-[1px] w-6 md:w-8 bg-gold-500"></div>
                    <span className="text-gold-400 font-bold tracking-[0.2em] text-[10px] md:text-xs uppercase">Assista Agora</span>
                </motion.div>

                <h2 className="font-display text-2xl sm:text-3xl md:text-4xl lg:text-5xl text-white mb-4 md:mb-6 leading-tight font-bold uppercase">
                    DESCUBRA A <span className="text-gold-400 italic">RAIZ INVISÍVEL</span> <br className="hidden md:block"/>
                    QUE TE PRENDE A <br className="hidden md:block"/>
                    CICLOS DE DEPENDÊNCIA
                </h2>
                
                <p className="text-gray-300 text-base md:text-lg leading-relaxed mb-8 max-w-lg border-l-0 md:border-l-2 border-white/10 pl-0 md:pl-4 mx-auto lg:mx-0">
                    Em poucos minutos, entenda por que a força de vontade não é suficiente e qual é a chave mestra para blindar suas emoções definitivamente.
                </p>

                {/* --- VÍDEO NO MOBILE/TABLET --- */}
                {/* Aumento de área: -mx-4 para 'sangrar' para as bordas e w-[calc(100%+2rem)] para compensar */}
                <div className="block lg:hidden mb-8 -mx-4 w-[calc(100%+2rem)] md:w-full md:mx-auto">
                    <VideoPlayerBlock />
                </div>

                {/* Card de Preço - Otimizado para Mobile (Menos Padding, Mais Compacto, max-w-xs) */}
                <div className="bg-dark-800 border border-white/10 rounded-xl p-4 md:p-6 mb-6 md:mb-8 relative overflow-hidden w-full max-w-[280px] md:max-w-fit shadow-lg mx-auto lg:mx-0">
                    <div className="absolute -top-10 -right-10 w-24 h-24 bg-gold-500/10 blur-[40px] rounded-full"></div>
                    
                    <div className="flex flex-col items-center justify-center mb-3 md:mb-5 text-center w-full">
                        <span className="text-gray-500 text-xs line-through block mb-1">De R$ 149,90</span>
                        <motion.div 
                            animate={{ scale: [1, 1.05, 1] }}
                            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                            className="flex items-center gap-2 md:gap-3"
                        >
                            <span className="text-3xl md:text-4xl font-bold text-white tracking-tight">R$ 29,90</span>
                            <span className="bg-green-600/20 text-green-400 border border-green-600/30 text-[10px] md:text-xs font-bold px-1.5 py-0.5 rounded">-80% OFF</span>
                        </motion.div>
                    </div>

                    <div className="bg-dark-900/50 rounded-lg p-2 md:p-3 px-3 md:px-5 flex flex-wrap items-center justify-center gap-2 sm:gap-3 border border-white/5 w-full">
                        <div className="flex items-center gap-1.5 md:gap-2 text-gray-400 text-xs sm:text-sm whitespace-nowrap">
                            <Clock size={14} className="text-gold-500 shrink-0 md:w-4 md:h-4" />
                            <span>Oferta expira em:</span>
                        </div>
                        <div className="font-mono text-gold-400 font-bold text-base md:text-lg tracking-widest whitespace-nowrap">
                            24 : 00 : 00
                        </div>
                    </div>
                </div>

                {/* Botão CTA */}
                <button
                    onClick={onCtaClick}
                    className="w-full sm:w-auto bg-gradient-to-r from-gold-600 to-gold-400 hover:from-gold-500 hover:to-gold-300 text-black px-6 py-3.5 md:px-8 md:py-4 rounded-full font-bold text-sm md:text-lg uppercase tracking-wide transition-all shadow-[0_0_30px_rgba(234,179,8,0.2)] hover:shadow-[0_0_50px_rgba(234,179,8,0.4)] transform hover:-translate-y-1 flex items-center justify-center gap-2 md:gap-3 mx-auto lg:mx-0"
                >
                    Quero Aplicar o Método
                    <ArrowRight size={18} className="md:w-5 md:h-5" />
                </button>
                <p className="mt-3 text-gray-500 text-[10px] md:text-xs text-center lg:text-left lg:ml-2">Acesso imediato • Compra segura</p>
            </motion.div>

            {/* COLUNA DA DIREITA (DESKTOP) */}
            <div className="hidden lg:block relative mt-8 lg:mt-0">
                <VideoPlayerBlock />
            </div>
        </div>
      </div>
    </section>
  );
};