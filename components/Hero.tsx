import React from 'react';
import { motion } from 'framer-motion';
import { ArrowDown } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://picsum.photos/seed/picmihero/1920/1080?grayscale&blur=2" 
          alt="Cinematic Background" 
          className="w-full h-full object-cover opacity-40 scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-picmi-dark via-picmi-dark/80 to-transparent"></div>
        <div className="absolute inset-0 bg-gradient-to-r from-picmi-dark/90 to-transparent"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 text-center md:text-left w-full mt-20">
        <motion.h1
          className="text-5xl md:text-7xl lg:text-8xl font-serif font-bold leading-tight mb-6 text-white"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
        >
          Não tiramos fotos. <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-picmi-silver to-gray-500">
            Criamos presença.
          </span>
        </motion.h1>

        <motion.p
          className="text-lg md:text-xl text-gray-400 max-w-2xl mb-10 leading-relaxed font-light"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.6 }}
        >
          A <strong className="text-white">picMI</strong> transforma momentos em imagens que comunicam, conectam e permanecem.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="flex flex-col md:flex-row gap-4 items-center md:items-start"
        >
          <a 
            href="#portfolio"
            className="px-8 py-4 bg-picmi-purple hover:bg-violet-700 text-white font-medium tracking-widest uppercase text-sm rounded transition-all duration-300 shadow-[0_0_20px_rgba(109,40,217,0.3)] hover:shadow-[0_0_30px_rgba(109,40,217,0.6)]"
          >
            Ver Portfólio
          </a>
          <a 
            href="#sobre"
            className="px-8 py-4 border border-white/20 hover:border-white text-white font-medium tracking-widest uppercase text-sm rounded transition-all duration-300 backdrop-blur-sm"
          >
            Conheça a Marca
          </a>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div 
        className="absolute bottom-10 left-1/2 transform -translate-x-1/2 text-gray-500"
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
      >
        <ArrowDown size={24} />
      </motion.div>
    </section>
  );
};

export default Hero;