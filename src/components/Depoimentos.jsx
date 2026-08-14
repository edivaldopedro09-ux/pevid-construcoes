import React from 'react';
import { Star, Quote } from 'lucide-react';

const depoimentos = [
  {
    nome: 'Eng. Carlos Mendonça',
    cargo: 'Gerente de Projetos',
    texto: 'A Pevid Construção entregou o nosso edifício comercial antes do prazo previsto e com um nível de acabamento impecável. Recomendamos fortemente.',
    estrelas: 5
  },
  {
    nome: 'Dra. Ana Paula',
    cargo: 'Proprietária Residencial',
    texto: 'Construir a minha casa dos sonhos foi um processo tranquilo graças à transparência e ao profissionalismo da equipe da Pevid.',
    estrelas: 5
  },
  {
    nome: 'António Silva',
    cargo: 'Diretor de Operações Industriais',
    texto: 'A execução do nosso galpão atendeu a todas as rigorosas especificações técnicas que exigíamos. Parceria sólida e confiável.',
    estrelas: 5
  }
];

export default function Depoimentos() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-sm font-bold text-pevid-yellow uppercase tracking-widest mb-2">Prova Social</h2>
          <h3 className="text-3xl md:text-4xl font-extrabold text-pevid-navy">
            O Que Dizem Nossos Clientes
          </h3>
          <div className="w-20 h-1 bg-pevid-yellow mx-auto mt-4 rounded-full"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {depoimentos.map((item, index) => (
            <div key={index} className="bg-pevid-bg p-8 rounded-xl relative shadow-sm border border-gray-100 flex flex-col justify-between">
              <Quote className="absolute top-6 right-6 text-pevid-navy/10 w-12 h-12" />
              <div>
                <div className="flex gap-1 text-pevid-yellow mb-4">
                  {[...Array(item.estrelas)].map((_, i) => (
                    <Star key={i} size={18} fill="currentColor" />
                  ))}
                </div>
                <p className="text-gray-700 italic text-sm leading-relaxed mb-6">
                  "{item.texto}"
                </p>
              </div>
              <div>
                <h4 className="font-bold text-pevid-navy">{item.nome}</h4>
                <p className="text-xs text-gray-500">{item.cargo}</p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}