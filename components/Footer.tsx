import React from 'react';
import { Camera } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-black py-12 border-t border-white/5 text-center md:text-left">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="flex items-center gap-2">
            <Camera className="w-6 h-6 text-picmi-purple" />
            <span className="text-xl font-serif font-bold tracking-tighter text-white">
                pic<span className="text-picmi-purple">MI</span>
            </span>
        </div>
        
        <div className="text-gray-500 text-sm">
            &copy; {new Date().getFullYear()} picMI Photography. Todos os direitos reservados.
        </div>

        <div className="flex gap-6 text-sm text-gray-500">
            <a href="#" className="hover:text-white transition-colors">Política de Privacidade</a>
            <a href="#" className="hover:text-white transition-colors">Termos de Uso</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;