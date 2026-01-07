import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2 } from 'lucide-react';

const features = [
  'Direção criativa profissional',
  'Estilo visual moderno',
  'Atenção total aos detalhes',
  'Experiência fluida do início ao fim',
];

const Features: React.FC = () => {
  return (
    <section className="py-20 bg-picmi-gray relative overflow-hidden">
        {/* Abstract Background Element */}
        <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 bg-picmi-purple opacity-5 blur-[100px] rounded-full"></div>

      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <div>
            <motion.h2 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="text-3xl md:text-5xl font-serif font-bold text-white mb-8"
            >
                Por que escolher a <span className="text-picmi-purple">picMI</span>?
            </motion.h2>
            <div className="space-y-6">
                {features.map((feature, index) => (
                    <motion.div 
                        key={index}
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: index * 0.1 }}
                        className="flex items-center gap-4 group"
                    >
                        <div className="p-2 rounded-full bg-picmi-dark border border-picmi-purple/30 group-hover:border-picmi-purple transition-colors">
                            <CheckCircle2 className="w-5 h-5 text-picmi-purple" />
                        </div>
                        <span className="text-xl text-gray-300 group-hover:text-white transition-colors">{feature}</span>
                    </motion.div>
                ))}
            </div>
        </div>

        <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative"
        >
            <img 
                src="https://picsum.photos/seed/camera/800/600?grayscale" 
                alt="Camera Lens Detail" 
                className="rounded-lg shadow-2xl opacity-80 hover:opacity-100 transition-opacity duration-500" 
            />
            <div className="absolute inset-0 border-2 border-picmi-purple/20 translate-x-4 translate-y-4 rounded-lg -z-10"></div>
        </motion.div>
      </div>
    </section>
  );
};

export default Features;