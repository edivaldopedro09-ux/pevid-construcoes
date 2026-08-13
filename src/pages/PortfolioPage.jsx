import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const projetos = [
  {
    id: 1,
    title: 'Residência Moderna Alphaville',
    category: 'residencial',
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80',
    description: 'Construção residencial contemporânea de 450m² com acabamento fino e estrutura sustentável.'
  },
  {
    id: 2,
    title: 'Edifício Comercial Prime',
    category: 'comercial',
    image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=800&q=80',
    description: 'Edificação corporativa de 8 pavimentos com fachada em vidro estrutural e moderna recepção.'
  },
  {
    id: 3,
    title: 'Galpão Logístico Industrial',
    category: 'industrial',
    image: 'https://images.unsplash.com/photo-1581094794329-c8112a89af12?auto=format&fit=crop&w=800&q=80',
    description: 'Estrutura metálica pré-moldada de alta capacidade para estocagem e distribuição.'
  },
  {
    id: 4,
    title: 'Reforma e Restauração Predial',
    category: 'reformas',
    image: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=800&q=80',
    description: 'Modernização estrutural, reforço de fundação e revitalização completa de fachada.'
  },
  {
    id: 5,
    title: 'Condomínio de Vivendas',
    category: 'residencial',
    image: 'https://images.unsplash.com/photo-1613977257363-707ba9348227?auto=format&fit=crop&w=800&q=80',
    description: 'Projeto urbanístico com 12 moradias unifamiliares integradas e área de lazer.'
  },
  {
    id: 6,
    title: 'Centro de Serviços e Escritórios',
    category: 'comercial',
    image: 'https://images.unsplash.com/photo-1541888946425-d0fbb186a5b3?auto=format&fit=crop&w=800&q=80',
    description: 'Execução de obra comercial focada em eficiência energética e prazos recordes.'
  }
];

export default function PortfolioPage() {
  const [filter, setFilter] = useState('todos');

  const filteredProjects = filter === 'todos' 
    ? projetos 
    : projetos.filter(p => p.category === filter);

  return (
    <div className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      
      {/* Cabeçalho */}
      <div className="text-center max-w-3xl mx-auto mb-12">
        <h2 className="text-sm font-bold text-pevid-yellow uppercase tracking-widest mb-2">Nosso Portfólio</h2>
        <h1 className="text-4xl font-extrabold text-pevid-navy">Obras Executadas com Excelência</h1>
        <div className="w-20 h-1 bg-pevid-yellow mx-auto mt-4 rounded-full"></div>
      </div>

      {/* Botões do Filtro */}
      <div className="flex flex-wrap justify-center gap-3 mb-12">
        {['todos', 'residencial', 'comercial', 'industrial', 'reformas'].map((cat) => (
          <button
            key={cat}
            onClick={() => setFilter(cat)}
            className={`px-6 py-2.5 rounded-full text-sm font-bold capitalize transition-all duration-300 ${
              filter === cat
                ? 'bg-pevid-navy text-pevid-yellow shadow-lg scale-105'
                : 'bg-white text-gray-600 hover:bg-gray-200'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Grid de Projetos Animação */}
      <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        <AnimatePresence>
          {filteredProjects.map((project) => (
            <motion.div
              layout
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.4 }}
              key={project.id}
              className="bg-white rounded-xl overflow-hidden shadow-md border border-gray-100 hover:shadow-2xl transition-all group"
            >
              <div className="relative h-64 overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <span className="absolute top-4 left-4 bg-pevid-navy/90 text-pevid-yellow text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full backdrop-blur-sm">
                  {project.category}
                </span>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-pevid-navy mb-2">{project.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed mb-4">{project.description}</p>
                <button className="text-pevid-navy font-bold text-sm flex items-center gap-1 group-hover:text-pevid-yellow transition-colors">
                  Ver Detalhes do Projeto →
                </button>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}