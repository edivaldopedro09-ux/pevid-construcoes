import React from 'react';
import { Building, Users, ShieldCheck, Award } from 'lucide-react';

const stats = [
  { icon: <Building size={32} />, value: '+50', label: 'Obras Entregues' },
  { icon: <Users size={32} />, value: '100%', label: 'Satisfação dos Clientes' },
  { icon: <ShieldCheck size={32} />, value: '+10', label: 'Anos de Experiência' },
  { icon: <Award size={32} />, value: '100%', label: 'Conformidade com Normas' },
];

export default function Stats() {
  return (
    <section className="bg-pevid-navy py-16 text-white border-y border-pevid-yellow/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
          {stats.map((stat, idx) => (
            <div key={idx} className="p-6 rounded-xl bg-white/5 border border-white/10 backdrop-blur-sm hover:border-pevid-yellow transition-all">
              <div className="text-pevid-yellow flex justify-center mb-4">{stat.icon}</div>
              <div className="text-4xl font-extrabold text-white mb-1">{stat.value}</div>
              <div className="text-sm font-medium text-gray-300">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}