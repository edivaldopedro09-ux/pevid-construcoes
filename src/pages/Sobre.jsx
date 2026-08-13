import React from 'react';
import { ShieldCheck, Target, Award } from 'lucide-react';

export default function Sobre() {
  return (
    <div className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="text-center max-w-3xl mx-auto mb-16">
        <h1 className="text-4xl font-extrabold text-pevid-navy mb-4">Sobre a Pevid Construção</h1>
        <p className="text-lg text-gray-600">
          Construindo sonhos e realizando futuros através da engenharia e inovação.
        </p>
        <div className="w-20 h-1 bg-pevid-yellow mx-auto mt-4 rounded-full"></div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
        <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-100 text-center">
          <ShieldCheck className="w-12 h-12 text-pevid-yellow mx-auto mb-4" />
          <h3 className="text-xl font-bold text-pevid-navy mb-2">Compromisso e Segurança</h3>
          <p className="text-gray-600 text-sm">Garantimos a execução rigorosa de normas técnicas e segurança em todas as obras.</p>
        </div>
        <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-100 text-center">
          <Target className="w-12 h-12 text-pevid-yellow mx-auto mb-4" />
          <h3 className="text-xl font-bold text-pevid-navy mb-2">Missão</h3>
          <p className="text-gray-600 text-sm">Entregar edificações duradouras que superem as expectativas de nossos clientes.</p>
        </div>
        <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-100 text-center">
          <Award className="w-12 h-12 text-pevid-yellow mx-auto mb-4" />
          <h3 className="text-xl font-bold text-pevid-navy mb-2">Qualidade Garantida</h3>
          <p className="text-gray-600 text-sm">Seleção criteriosa de materiais e mão de obra altamente qualificada.</p>
        </div>
      </div>
    </div>
  );
}