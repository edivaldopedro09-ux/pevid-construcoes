import React from 'react';
import { motion } from 'framer-motion';
import { HardHat, ArrowRight } from 'lucide-react';

export default function Hero() {
  return (
    <div className="relative flex items-center justify-center h-screen overflow-hidden bg-pevid-navy">
      {/* Overlay escuro para garantir a leitura por cima de uma futura imagem de fundo */}
      <div className="absolute inset-0 z-0 bg-pevid-navy/80" />

      <div className="relative z-10 px-4 mx-auto text-center max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          {/* Badge Pevid */}
          <div className="flex items-center justify-center gap-2 mb-6 text-pevid-yellow">
            <HardHat size={36} />
            <span className="text-xl font-bold tracking-widest uppercase">Pevid Construção</span>
          </div>
          
          {/* Título Principal alinhado com o slogan */}
          <h1 className="mb-6 text-5xl font-extrabold leading-tight text-white md:text-7xl">
            Construímos <span className="text-pevid-yellow">Sonhos</span>,<br/> Realizamos Futuros.
          </h1>
          
          <p className="max-w-2xl mx-auto mb-10 text-lg text-gray-300 md:text-xl">
            Soluções completas em engenharia e construção. Transformamos o seu projeto em realidade com solidez, segurança e alto padrão de excelência.
          </p>
          
          {/* Botões de Ação com as cores da marca */}
          <div className="flex flex-col justify-center gap-4 sm:flex-row">
            <button className="flex items-center justify-center gap-2 px-8 py-4 font-bold transition-all rounded-md text-pevid-navy bg-pevid-yellow hover:bg-yellow-400 hover:scale-105">
              Solicitar Orçamento
              <ArrowRight size={20} />
            </button>
            <button className="px-8 py-4 font-bold text-white transition-all bg-transparent border-2 border-white rounded-md hover:bg-white hover:text-pevid-navy">
              Conhecer Nossas Obras
            </button>
          </div>
        </motion.div>
      </div>
    </div>
  );
}