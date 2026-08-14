import React, { useState } from 'react';
import { ChevronDown, HelpCircle } from 'lucide-react';

const faqs = [
  {
    q: 'Como é garantido o cumprimento do prazo da obra?',
    a: 'Utilizamos software de gestão de cronograma físico-financeiro integrado à metodologia BIM. Cada etapa possui marcos definidos e relatórios semanais enviados diretamente ao cliente.'
  },
  {
    q: 'A Pevid Construção cuida de toda a documentação e licenciamento?',
    a: 'Sim! Oferecemos a solução Turnkey (chave na mão), cuidando do projeto arquitetónico, aprovação junto dos órgãos competentes, licenciamento e execução completa.'
  },
  {
    q: 'Quais modalidades de contrato de construção vocês oferecem?',
    a: 'Trabalhamos com Empreitada Total (chave na mão), Empreitada por Preço Global e Gestão/Gerenciamento de Obra, adequando-nos à necessidade de cada investidor.'
  },
  {
    q: 'Qual é o prazo de garantia das obras executadas?',
    a: 'Todas as nossas construções possuem garantia contratual de conformidade estrutural e de sistemas de instalações, conforme a legislação e normas vigentes de engenharia.'
  }
];

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section className="py-20 bg-pevid-bg">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 text-pevid-yellow font-bold text-xs uppercase tracking-widest mb-2">
            <HelpCircle size={16} /> Transparência Total
          </div>
          <h2 className="text-3xl md:text-4xl font-extrabold text-pevid-navy">Perguntas Frequentes</h2>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div key={index} className="bg-white rounded-xl border border-gray-200 overflow-hidden shadow-sm">
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full p-6 text-left font-bold text-pevid-navy flex items-center justify-between gap-4 hover:bg-gray-50 transition-colors"
              >
                <span className="text-lg">{faq.q}</span>
                <ChevronDown 
                  className={`text-pevid-yellow shrink-0 transition-transform duration-300 ${openIndex === index ? 'rotate-180' : ''}`} 
                />
              </button>
              {openIndex === index && (
                <div className="px-6 pb-6 text-gray-600 text-sm leading-relaxed border-t border-gray-100 pt-4">
                  {faq.a}
                </div>
              )}
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}