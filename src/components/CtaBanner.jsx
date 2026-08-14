import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, HardHat } from 'lucide-react';

export default function CtaBanner() {
  return (
    <section className="bg-pevid-navy py-16 text-white relative overflow-hidden">
      {/* Detalhe de iluminação de fundo */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-pevid-yellow/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center md:text-left flex flex-col md:flex-row items-center justify-between gap-8">
        <div className="max-w-2xl">
          <div className="flex items-center gap-2 text-pevid-yellow mb-3 justify-center md:justify-start">
            <HardHat size={24} />
            <span className="text-xs font-bold uppercase tracking-widest">Solicite o Seu Orçamento</span>
          </div>
          <h3 className="text-3xl md:text-4xl font-extrabold leading-tight">
            Pronto para Tirar o Seu Projeto do Papel?
          </h3>
          <p className="text-gray-300 mt-3 text-lg">
            Fale com a nossa equipe de engenharia e receba uma análise detalhada para a sua obra.
          </p>
        </div>

        <div>
          <Link 
            to="/contato" 
            className="flex items-center gap-2 bg-pevid-yellow text-pevid-navy font-extrabold px-8 py-4 rounded-md hover:bg-yellow-400 transition-all text-base shadow-lg hover:scale-105"
          >
            Solicitar Orçamento
            <ArrowRight size={20} />
          </Link>
        </div>
      </div>
    </section>
  );
}