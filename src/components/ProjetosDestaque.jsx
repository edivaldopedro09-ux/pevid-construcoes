import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

const destaques = [
  {
    id: 1,
    title: 'Residência Moderna Alphaville',
    category: 'Residencial',
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 2,
    title: 'Edifício Comercial Prime',
    category: 'Comercial',
    image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 3,
    title: 'Galpão Logístico Industrial',
    category: 'Industrial',
    image: 'https://images.unsplash.com/photo-1581094794329-c8112a89af12?auto=format&fit=crop&w=800&q=80'
  }
];

export default function ProjetosDestaque() {
  return (
    <section className="py-20 bg-pevid-bg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <h2 className="text-sm font-bold text-pevid-yellow uppercase tracking-widest mb-2">Nosso Portfólio</h2>
            <h3 className="text-3xl md:text-4xl font-extrabold text-pevid-navy">Obras Recentes em Destaque</h3>
          </div>
          <Link 
            to="/portfolio" 
            className="flex items-center gap-2 font-bold text-pevid-navy hover:text-pevid-yellow transition-colors group"
          >
            Ver Todas as Obras 
            <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {destaques.map((project) => (
            <div key={project.id} className="bg-white rounded-xl overflow-hidden shadow-md group border border-gray-100">
              <div className="relative h-64 overflow-hidden">
                <img 
                  src={project.image} 
                  alt={project.title} 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" 
                />
                <span className="absolute top-4 left-4 bg-pevid-navy/90 text-pevid-yellow text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full">
                  {project.category}
                </span>
              </div>
              <div className="p-6">
                <h4 className="text-xl font-bold text-pevid-navy mb-3">{project.title}</h4>
                <Link 
                  to="/portfolio" 
                  className="text-sm font-bold text-pevid-yellow hover:underline flex items-center gap-1"
                >
                  Conhecer projeto →
                </Link>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}