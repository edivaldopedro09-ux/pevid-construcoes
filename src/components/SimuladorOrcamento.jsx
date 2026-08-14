import React, { useState } from 'react';
import { Calculator, ArrowRight, CheckCircle2 } from 'lucide-react';

export default function SimuladorOrcamento() {
  const [tipo, setTipo] = useState('residencial');
  const [area, setArea] = useState(150);
  const [padrao, setPadrao] = useState('alto');

  // Preços médios estimados por m²
  const precos = {
    residencial: { medio: 250000, alto: 450000, luxo: 700000 },
    comercial: { medio: 300000, alto: 500000, luxo: 850000 },
    industrial: { medio: 200000, alto: 350000, luxo: 550000 }
  };

  const valorEstimado = area * precos[tipo][padrao];

  const mensagemWhatsApp = encodeURIComponent(
    `Olá Pevid Construção! Fiz uma simulação no site:\n- Tipo: ${tipo.toUpperCase()}\n- Área: ${area} m²\n- Padrão: ${padrao.toUpperCase()}\n- Estimativa: Kz ${valorEstimado.toLocaleString('pt-AO')}\nGostaria de agendar uma reunião técnica!`
  );

  return (
    <section className="py-20 bg-pevid-navy text-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-pevid-yellow/10 border border-pevid-yellow/30 rounded-full text-pevid-yellow text-xs font-bold uppercase tracking-widest mb-3">
            <Calculator size={14} /> Simulador Inteligente
          </div>
          <h2 className="text-3xl md:text-5xl font-extrabold">Estime o Investimento da Sua Obra</h2>
          <p className="text-gray-300 mt-3 text-base">
            Selecione as especificações abaixo e obtenha uma estimativa prévia em tempo real.
          </p>
        </div>

        <div className="bg-white/5 backdrop-blur-md border border-white/10 p-8 md:p-12 rounded-2xl max-w-4xl mx-auto shadow-2xl">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
            
            {/* Tipo de Obra */}
            <div>
              <label className="block text-sm font-bold text-pevid-yellow mb-3">1. Tipo de Obra</label>
              <div className="space-y-2">
                {['residencial', 'comercial', 'industrial'].map((t) => (
                  <button
                    key={t}
                    type="button"
                    onClick={() => setTipo(t)}
                    className={`w-full py-3 px-4 rounded-lg text-sm font-bold capitalize text-left flex items-center justify-between border transition-all ${
                      tipo === t 
                        ? 'bg-pevid-yellow text-pevid-navy border-pevid-yellow shadow-md' 
                        : 'bg-white/5 border-white/10 hover:border-pevid-yellow/50'
                    }`}
                  >
                    {t}
                    {tipo === t && <CheckCircle2 size={16} />}
                  </button>
                ))}
              </div>
            </div>

            {/* Metratura (m²) */}
            <div>
              <label className="block text-sm font-bold text-pevid-yellow mb-3">
                2. Área Estimada: <span className="text-white font-extrabold">{area} m²</span>
              </label>
              <input 
                type="range" 
                min="50" 
                max="2000" 
                step="10" 
                value={area} 
                onChange={(e) => setArea(Number(e.target.value))}
                className="w-full h-2 bg-white/20 rounded-lg appearance-none cursor-pointer accent-pevid-yellow mt-4"
              />
              <div className="flex justify-between text-xs text-gray-400 mt-2">
                <span>50 m²</span>
                <span>1.000 m²</span>
                <span>2.000+ m²</span>
              </div>
            </div>

            {/* Padrão de Acabamento */}
            <div>
              <label className="block text-sm font-bold text-pevid-yellow mb-3">3. Padrão de Acabamento</label>
              <div className="space-y-2">
                {['medio', 'alto', 'luxo'].map((p) => (
                  <button
                    key={p}
                    type="button"
                    onClick={() => setPadrao(p)}
                    className={`w-full py-3 px-4 rounded-lg text-sm font-bold capitalize text-left flex items-center justify-between border transition-all ${
                      padrao === p 
                        ? 'bg-pevid-yellow text-pevid-navy border-pevid-yellow shadow-md' 
                        : 'bg-white/5 border-white/10 hover:border-pevid-yellow/50'
                    }`}
                  >
                    Padrão {p === 'medio' ? 'Médio' : p === 'alto' ? 'Alto' : 'Luxo / Premium'}
                    {padrao === p && <CheckCircle2 size={16} />}
                  </button>
                ))}
              </div>
            </div>

          </div>

          {/* Resultado da Estimativa */}
          <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <span className="text-xs uppercase tracking-widest text-gray-400">Investimento Estimado Aproximado</span>
              <div className="text-3xl md:text-4xl font-black text-pevid-yellow mt-1">
                Kz {valorEstimado.toLocaleString('pt-AO')}
              </div>
              <p className="text-xs text-gray-400 mt-1">*Valor sujeito a análise detalhada do projeto executivo.</p>
            </div>

            <a
              href={`https://wa.me/244931358897?text=${mensagemWhatsApp}`}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full md:w-auto bg-pevid-yellow text-pevid-navy font-black px-8 py-4 rounded-lg hover:bg-yellow-400 transition-all flex items-center justify-center gap-3 shadow-xl hover:scale-105"
            >
              Validar Orçamento no WhatsApp
              <ArrowRight size={20} />
            </a>
          </div>

        </div>
      </div>
    </section>
  );
}