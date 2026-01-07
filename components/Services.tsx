import React from 'react';
import { Camera, Users, Briefcase } from 'lucide-react';
import { motion } from 'framer-motion';
import { ServiceItem } from '../types';

const services: ServiceItem[] = [
  {
    id: 1,
    title: 'Ensaios Fotográficos',
    description: 'Retratos autênticos com direção e identidade visual. Focamos em capturar a verdadeira essência de quem está em frente às lentes.',
    icon: <Users className="w-8 h-8" />,
  },
  {
    id: 2,
    title: 'Eventos',
    description: 'Registro profissional com olhar criativo e precisão técnica. Documentamos cada detalhe e emoção do seu momento especial.',
    icon: <Camera className="w-8 h-8" />,
  },
  {
    id: 3,
    title: 'Fotografia Comercial',
    description: 'Imagens pensadas para fortalecer marcas e gerar impacto. Campanhas visuais que elevam o posicionamento do seu negócio.',
    icon: <Briefcase className="w-8 h-8" />,
  },
];

const Services: React.FC = () => {
  return (
    <section id="servicos" className="py-24 bg-picmi-dark">
      <div className="max-w-7xl mx-auto px-6">
        <div className="mb-16 md:flex md:justify-between md:items-end border-b border-gray-800 pb-8">
          <motion.div
             initial={{ opacity: 0, x: -30 }}
             whileInView={{ opacity: 1, x: 0 }}
             viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-white mb-2">Soluções visuais sob medida.</h2>
          </motion.div>
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="mt-4 md:mt-0"
          >
            <p className="text-gray-400">Excelência técnica. Visão artística.</p>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
              className="group p-8 border border-white/5 bg-white/5 hover:bg-white/10 rounded-xl transition-all duration-300 hover:border-picmi-purple/50"
            >
              <div className="w-16 h-16 bg-picmi-dark rounded-full flex items-center justify-center text-picmi-purple mb-6 group-hover:scale-110 transition-transform duration-300 shadow-inner">
                {service.icon}
              </div>
              <h3 className="text-2xl font-serif font-bold text-white mb-4 group-hover:text-picmi-purpleLight transition-colors">
                {service.title}
              </h3>
              <p className="text-gray-400 leading-relaxed group-hover:text-gray-300">
                {service.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;