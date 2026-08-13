import React from 'react';
import { Building2, Hammer, DraftingCompass, Factory } from 'lucide-react';

const servicos = [
  {
    icon: <Building2 className="w-10 h-10 text-pevid-yellow" />,
    title: 'Construção Residencial',
    description: 'Casas modernas, edifícios e condomínios projetados com máxima qualidade estrutural e acabamento de alto padrão.'
  },
  {
    icon: <Factory className="w-10 h-10 text-pevid-yellow" />,
    title: 'Obras Comerciais e Industriais',
    description: 'Construção de galpões, escritórios, lojas e instalações industriais focadas em eficiência operacional e prazos rigorosos.'
  },
  {
    icon: <Hammer className="w-10 h-10 text-pevid-yellow" />,
    title: 'Reformas e Ampliações',
    description: 'Modernização de estruturas existentes, recuperação predial e ampliação de espaços residenciais e corporativos.'
  },
  {
    icon: <DraftingCompass className="w-10 h-10 text-pevid-yellow" />,
    title: 'Projetos e Planejamento',
    description: 'Elaboração de projetos arquitetônicos, estruturais e gerenciamento completo de obras do início ao fim.'
  }
];

export default function Servicos() {
  return (
    <section id="servicos" className="py-24 bg-pevid-bg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Cabeçalho da Seção */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-sm font-bold text-pevid-yellow uppercase tracking-widest mb-2">
            O Que Fazemos
          </h2>
          <p className="text-3xl md:text-4xl font-extrabold text-pevid-navy">
            Soluções completas em Engenharia e Construção
          </p>
          <div className="w-20 h-1 bg-pevid-yellow mx-auto mt-4 rounded-full"></div>
        </div>

        {/* Grid de Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {servicos.map((item, index) => (
            <div 
              key={index} 
              className="bg-white p-8 rounded-xl shadow-md border border-gray-100 hover:shadow-xl transition-all duration-300 hover:-translate-y-2 group"
            >
              <div className="p-3 bg-pevid-navy/5 rounded-lg w-fit mb-6 group-hover:bg-pevid-navy transition-colors">
                {item.icon}
              </div>
              <h3 className="text-xl font-bold text-pevid-navy mb-3">
                {item.title}
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                {item.description}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}