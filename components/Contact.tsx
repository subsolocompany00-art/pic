import React from 'react';
import { motion } from 'framer-motion';
import { Mail, Instagram, MessageCircle } from 'lucide-react';

const Contact: React.FC = () => {
  return (
    <section id="contato" className="py-24 bg-picmi-dark relative">
      <div className="max-w-4xl mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
            <h2 className="text-4xl md:text-6xl font-serif font-bold text-white mb-6">
            Vamos criar algo <span className="text-picmi-purple">memorável?</span>
            </h2>
            <p className="text-xl text-gray-400 mb-12">
            Conte sua ideia. A picMI cuida do resto.
            </p>
        </motion.div>

        <motion.form 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="bg-white/5 p-8 md:p-12 rounded-2xl border border-white/10 backdrop-blur-sm shadow-2xl"
        >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                <div className="text-left">
                    <label className="block text-xs uppercase tracking-wider text-gray-500 mb-2">Nome</label>
                    <input type="text" className="w-full bg-picmi-dark border border-gray-800 rounded p-4 text-white focus:outline-none focus:border-picmi-purple transition-colors" placeholder="Seu nome" />
                </div>
                <div className="text-left">
                    <label className="block text-xs uppercase tracking-wider text-gray-500 mb-2">Email</label>
                    <input type="email" className="w-full bg-picmi-dark border border-gray-800 rounded p-4 text-white focus:outline-none focus:border-picmi-purple transition-colors" placeholder="seu@email.com" />
                </div>
            </div>
            <div className="text-left mb-8">
                <label className="block text-xs uppercase tracking-wider text-gray-500 mb-2">Mensagem</label>
                <textarea rows={4} className="w-full bg-picmi-dark border border-gray-800 rounded p-4 text-white focus:outline-none focus:border-picmi-purple transition-colors" placeholder="Detalhes do seu projeto..."></textarea>
            </div>
            <button className="w-full bg-picmi-purple hover:bg-violet-700 text-white font-bold py-4 rounded transition-all duration-300 uppercase tracking-widest shadow-lg shadow-picmi-purple/40 hover:shadow-picmi-purple/60 transform hover:-translate-y-1">
                Entrar em Contato
            </button>
        </motion.form>

        <div className="flex justify-center gap-8 mt-16">
            <a href="#" className="text-gray-500 hover:text-picmi-purple transition-colors">
                <Instagram size={28} />
            </a>
            <a href="#" className="text-gray-500 hover:text-picmi-purple transition-colors">
                <Mail size={28} />
            </a>
            <a href="#" className="text-gray-500 hover:text-picmi-purple transition-colors">
                <MessageCircle size={28} />
            </a>
        </div>
      </div>
    </section>
  );
};

export default Contact;