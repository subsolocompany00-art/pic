import React from 'react';
import { motion } from 'framer-motion';

const About: React.FC = () => {
  return (
    <section id="sobre" className="py-24 bg-picmi-dark relative">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
        {/* Image Grid */}
        <motion.div 
          className="relative grid grid-cols-2 gap-4"
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <img 
            src="https://picsum.photos/seed/picmi1/600/800" 
            alt="Photographer working" 
            className="rounded-sm object-cover h-64 w-full translate-y-8 grayscale hover:grayscale-0 transition-all duration-700"
          />
          <img 
            src="https://picsum.photos/seed/picmi2/600/800" 
            alt="Studio setup" 
            className="rounded-sm object-cover h-64 w-full grayscale hover:grayscale-0 transition-all duration-700"
          />
          {/* Decorative Element */}
          <div className="absolute -top-10 -left-10 w-20 h-20 border-t-2 border-l-2 border-picmi-purple opacity-50"></div>
          <div className="absolute -bottom-2 -right-2 w-20 h-20 border-b-2 border-r-2 border-picmi-purple opacity-50"></div>
        </motion.div>

        {/* Text Content */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-sm font-bold tracking-widest text-picmi-purple uppercase mb-4">Sobre a picMI</h2>
          <h3 className="text-4xl md:text-5xl font-serif font-bold text-white mb-8">Fotografia com identidade.</h3>
          <p className="text-gray-400 text-lg leading-relaxed mb-6">
            A picMI nasce da união entre técnica, sensibilidade e visão criativa. Cada clique é pensado para contar histórias reais, transmitir emoções e valorizar pessoas, marcas e experiências.
          </p>
          <p className="text-gray-400 text-lg leading-relaxed mb-8">
            Nossa abordagem vai além do registro; buscamos a essência do momento. No estilo Neo Focus Motion, unimos o estático ao movimento, criando uma narrativa visual dinâmica.
          </p>
          
          <div className="flex gap-8">
            <div>
              <span className="block text-3xl font-bold text-white mb-1">500+</span>
              <span className="text-xs uppercase tracking-wider text-gray-500">Projetos</span>
            </div>
            <div>
              <span className="block text-3xl font-bold text-white mb-1">50+</span>
              <span className="text-xs uppercase tracking-wider text-gray-500">Marcas</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;