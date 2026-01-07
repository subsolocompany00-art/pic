import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ZoomIn } from 'lucide-react';
import { PortfolioItem } from '../types';

const categories = ['Todos', 'Retratos', 'Lifestyle', 'Eventos', 'Comercial'];

const portfolioData: PortfolioItem[] = [
  { id: 1, title: 'Essência Urbana', category: 'Lifestyle', imageUrl: 'https://picsum.photos/seed/urban/800/1000', description: 'Capturando a vida na cidade.' },
  { id: 2, title: 'Executivo Moderno', category: 'Retratos', imageUrl: 'https://picsum.photos/seed/portrait/800/1000', description: 'Perfil profissional para CEO.' },
  { id: 3, title: 'Launch Party', category: 'Eventos', imageUrl: 'https://picsum.photos/seed/event/800/600', description: 'Lançamento de produto tech.' },
  { id: 4, title: 'Campanha Tech', category: 'Comercial', imageUrl: 'https://picsum.photos/seed/tech/800/800', description: 'Editorial para marca de fones.' },
  { id: 5, title: 'Golden Hour', category: 'Lifestyle', imageUrl: 'https://picsum.photos/seed/sun/800/1000', description: 'Sessão externa ao pôr do sol.' },
  { id: 6, title: 'Estúdio Minimal', category: 'Retratos', imageUrl: 'https://picsum.photos/seed/studio/800/1000', description: 'Retratos em estúdio high-end.' },
];

const Portfolio: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState('Todos');
  const [selectedImage, setSelectedImage] = useState<PortfolioItem | null>(null);

  const filteredItems = selectedCategory === 'Todos' 
    ? portfolioData 
    : portfolioData.filter(item => item.category === selectedCategory);

  return (
    <section id="portfolio" className="py-24 bg-picmi-gray">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-serif font-bold text-white mb-4"
          >
            Imagens que falam por si.
          </motion.h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Explore trabalhos que unem estética, intenção e narrativa visual. Cada projeto carrega propósito, estilo e atenção aos detalhes.
          </p>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-6 py-2 rounded-full text-sm font-medium tracking-wider uppercase transition-all duration-300 ${
                selectedCategory === category
                  ? 'bg-picmi-purple text-white shadow-lg shadow-picmi-purple/30'
                  : 'bg-transparent text-gray-500 hover:text-white border border-gray-700'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Grid */}
        <motion.div 
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          <AnimatePresence>
            {filteredItems.map((item) => (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                key={item.id}
                className="group relative cursor-pointer overflow-hidden rounded-lg aspect-[4/5] bg-gray-900"
                onClick={() => setSelectedImage(item)}
              >
                <img 
                  src={item.imageUrl} 
                  alt={item.title} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 opacity-90 group-hover:opacity-100"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                  <span className="text-picmi-purple text-xs font-bold uppercase tracking-widest mb-2">{item.category}</span>
                  <h3 className="text-white text-xl font-serif font-bold">{item.title}</h3>
                  <div className="absolute top-4 right-4 bg-white/10 p-2 rounded-full backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-all duration-500 delay-100">
                    <ZoomIn className="text-white w-5 h-5" />
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/95 backdrop-blur-lg"
            onClick={() => setSelectedImage(null)}
          >
            <button 
              className="absolute top-6 right-6 text-white hover:text-picmi-purple transition-colors p-2"
              onClick={() => setSelectedImage(null)}
            >
              <X size={32} />
            </button>
            
            <div 
              className="max-w-5xl w-full max-h-[90vh] flex flex-col items-center" 
              onClick={(e) => e.stopPropagation()}
            >
              <motion.img 
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                src={selectedImage.imageUrl} 
                alt={selectedImage.title}
                className="max-w-full max-h-[80vh] object-contain rounded-md shadow-2xl shadow-purple-900/20"
              />
              <div className="mt-6 text-center">
                <h3 className="text-2xl text-white font-serif">{selectedImage.title}</h3>
                <p className="text-gray-400 mt-2">{selectedImage.description}</p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Portfolio;