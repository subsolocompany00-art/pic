import React from 'react';
import { motion } from 'framer-motion';
import { Quote } from 'lucide-react';

const Testimonials: React.FC = () => {
  return (
    <section className="py-20 bg-picmi-gray">
      <div className="max-w-4xl mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="relative p-10 md:p-16 border-l-4 border-picmi-purple bg-white/5 rounded-r-xl"
        >
          <Quote className="absolute top-6 left-6 text-picmi-purple/30 w-12 h-12" />
          <h2 className="text-sm font-bold tracking-widest text-gray-500 uppercase mb-8">Experiências reais</h2>
          <p className="text-2xl md:text-3xl font-serif italic text-white leading-relaxed mb-6">
            "Profissionalismo, criatividade e um resultado que superou expectativas. A equipe picMI conseguiu captar exatamente a atmosfera que precisávamos."
          </p>
          <div className="flex items-center justify-center gap-4">
            <div className="w-12 h-12 bg-gray-700 rounded-full overflow-hidden">
                <img src="https://picsum.photos/seed/avatar1/100/100" alt="Client" />
            </div>
            <div className="text-left">
                <p className="text-white font-bold text-sm">Mariana Souza</p>
                <p className="text-picmi-purple text-xs">Diretora de Marketing</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Testimonials;