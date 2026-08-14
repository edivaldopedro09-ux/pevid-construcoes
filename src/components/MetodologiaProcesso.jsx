import React from 'react';
import { Layers, FileText, HardHat, Key } from 'lucide-react';

const etapas = [
  {
    num: '01',
    icon: <FileText className="w-8 h-8 text-pevid-yellow" />,
    title: 'Estudo & Modelagem BIM 3D',
    description: 'Criamos o modelo digital completo da obra, prevendo interferências e eliminando desperdícios antes de ligar a primeira máquina.'
  },
  {
    num: '02',
    icon: <Layers className="w-8 h-8 text-pevid-yellow" />,
    title: 'Planejamento de Custo & Prazo',
    description: 'Orçamento transparente detalhado linha por linha e cronograma físico-financeiro com marcos claros de entrega.'
  },
  {
    num: '03',
    icon: <HardHat className="w-8 h-8 text-pevid-yellow" />,
    title: 'Execução com Rigor Técnico',
    description: 'Acompanhamento por engenheiros residentes, controle rigoroso de qualidade dos materiais e normas globais de segurança.'
  },
  {
    num: '04',
    icon: <Key className="w-8 h-8 text-pevid-yellow" />,
    title: 'Entrega das Chaves & Pós-Obra',
    description: 'Vistoria detalhada, entrega de manuais do proprietário/edificação e garantia contratual de estrutura.'
  }
];

export default function MetodologiaProcesso() {
  return (
    <section className="py-20 bg-pevid-bg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-sm font-bold text-pevid-yellow uppercase tracking-widest mb-2">Metodologia Exclusiva</h2>
          <h3 className="text-3xl md:text-4xl font-extrabold text-pevid-navy">
            Como Transformamos Ideias em Estruturas de Elite
          </h3>
          <div className="w-20 h-1 bg-pevid-yellow mx-auto mt-4 rounded-full"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {etapas.map((step, idx) => (
            <div key={idx} className="bg-white p-8 rounded-xl border border-gray-100 shadow-sm relative group hover:-translate-y-2 transition-all duration-300">
              <span className="text-5xl font-black text-pevid-navy/10 absolute top-4 right-4 group-hover:text-pevid-yellow/20 transition-colors">
                {step.num}
              </span>
              <div className="p-3 bg-pevid-navy rounded-lg w-fit mb-6">
                {step.icon}
              </div>
              <h4 className="text-xl font-bold text-pevid-navy mb-3">{step.title}</h4>
              <p className="text-gray-600 text-sm leading-relaxed">{step.description}</p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}