import React from 'react';
import { Crown, Instagram, Facebook, Linkedin } from 'lucide-react';

// Componente TikTok customizado para manter o estilo visual dos ícones Lucide
const Tiktok = ({ size = 20, className = "" }: { size?: number | string, className?: string }) => (
  <svg 
    xmlns="http://www.w3.org/2000/svg" 
    width={size} 
    height={size} 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke="currentColor" 
    strokeWidth="2" 
    strokeLinecap="round" 
    strokeLinejoin="round" 
    className={className}
  >
    <path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5" />
  </svg>
);

export const Footer: React.FC = () => {
  return (
    <footer className="bg-black border-t border-white/10 pt-16 pb-8">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-center mb-12">
          <div className="flex items-center gap-2 mb-6 md:mb-0">
            <Crown className="text-gold-400 w-8 h-8 fill-current" />
            <span className="font-display font-bold text-xl text-white tracking-widest">
              MULHER <span className="text-gold-400">SOBERANA</span>
            </span>
          </div>
          
          <div className="flex gap-6">
            {/* Ordem: Instagram, Facebook, Tiktok, Linkedin */}
            {[Instagram, Facebook, Tiktok, Linkedin].map((Icon, i) => (
              <a 
                key={i} 
                href="#" 
                className="w-10 h-10 rounded-full bg-dark-800 flex items-center justify-center text-gray-400 hover:bg-gold-500 hover:text-black transition-all"
              >
                <Icon size={20} />
              </a>
            ))}
          </div>
        </div>
        
        <div className="border-t border-white/5 pt-8 text-center text-gray-600 text-sm">
          <p>&copy; 2024 Mulher Soberana. Todos os direitos reservados.</p>
          <div className="flex flex-wrap justify-center gap-4 mt-2">
            <a href="#" className="hover:text-gray-400">Sobre nós</a>
            <a href="#" className="hover:text-gray-400">Contato</a>
            <a href="#" className="hover:text-gray-400">Termos de Uso</a>
            <a href="#" className="hover:text-gray-400">Privacidade</a>
            <a href="#" className="hover:text-gray-400">Cookies</a>
          </div>
        </div>
      </div>
    </footer>
  );
};