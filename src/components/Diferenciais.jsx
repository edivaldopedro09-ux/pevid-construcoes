import React from 'react';
import { Clock, ShieldCheck, Award, Wrench } from 'lucide-react';

const diferenciais = [
  {
    icon: <Clock className="w-10 h-10 text-pevid-yellow" />,
    title: 'Garantia de Prazo',
    description: 'Planejamento rigoroso e cronograma cumprido à risca, sem surpresas no final da obra.'
  },
  {
    icon: <ShieldCheck className="w-10 h-10 text-pevid-yellow" />,
    title: 'Segurança e Rigor Técnico',
    description: 'Seguimos 100% das normas técnicas e de engenharia para estruturas duradouras.'
  },
  {
    icon: <Award className="w-10 h-10 text-pevid-yellow" />,
    title: 'Materiais de Alto Padrão',
    description: 'Seleção criteriosa dos melhores fornecedores para assegurar máxima resistência e acabamento.'
  },
  {
    icon: <Wrench className="w-10 h-10 text-pevid-yellow" />,
    title: 'Gestão Completa de Obra',
    description: 'Cuidamos de tudo, da fundação ao acabamento final, sem dor de cabeça para o cliente.'
  }
];

export default function Diferenciais() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-sm font-bold text-pevid-yellow uppercase tracking-widest mb-2">Por Que Escolher a Pevid</h2>
          <h3 className="text-3xl md:text-4xl font-extrabold text-pevid-navy">
            Excelência e Compromisso em Cada Etapa
          </h3>
          <div className="w-20 h-1 bg-pevid-yellow mx-auto mt-4 rounded-full"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {diferenciais.map((item, index) => (
            <div 
              key={index}
              className="p-8 rounded-xl bg-pevid-bg border border-gray-200/60 hover:border-pevid-yellow transition-all duration-300 shadow-sm hover:shadow-md"
            >
              <div className="p-3 bg-pevid-navy rounded-lg w-fit mb-6">
                {item.icon}
              </div>
              <h4 className="text-xl font-bold text-pevid-navy mb-3">{item.title}</h4>
              <p className="text-gray-600 text-sm leading-relaxed">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}