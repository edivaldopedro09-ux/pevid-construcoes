import React from 'react';
import { Leaf, Cpu, ShieldAlert, Award } from 'lucide-react';

export default function SustentabilidadeESG() {
  // Imagem principal + imagem de fallback em caso de falha de carregamento
  const mainImage = "https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=800&q=80";
  const fallbackImage = "https://images.unsplash.com/photo-1581094794329-c8112a89af12?auto=format&fit=crop&w=800&q=80";

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-pevid-navy rounded-3xl p-8 md:p-16 text-white relative overflow-hidden border border-pevid-yellow/20">
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <span className="text-pevid-yellow font-bold text-xs uppercase tracking-widest">
                Inovação & Sustentabilidade
              </span>
              <h2 className="text-3xl md:text-4xl font-extrabold mt-2 mb-6 leading-tight">
                Engenharia do Futuro com Responsabilidade Ambiental
              </h2>
              <p className="text-gray-300 text-base leading-relaxed mb-8">
                Incorporamos conceitos globais de construção sustentável (ESG) em nossas obras, otimizando o consumo energético, reduzindo resíduos e garantindo máxima durabilidade estrutural.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="flex items-start gap-3">
                  <Leaf className="text-pevid-yellow shrink-0 mt-1" size={24} />
                  <div>
                    <h4 className="font-bold">Eficiência Energética</h4>
                    <p className="text-xs text-gray-300 mt-1">Projetos térmicos otimizados que reduzem custos operacionais.</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Cpu className="text-pevid-yellow shrink-0 mt-1" size={24} />
                  <div>
                    <h4 className="font-bold">Tecnologia BIM</h4>
                    <p className="text-xs text-gray-300 mt-1">Modelagem 3D com precisão milimétrica de materiais.</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <ShieldAlert className="text-pevid-yellow shrink-0 mt-1" size={24} />
                  <div>
                    <h4 className="font-bold">Zero Acidentes</h4>
                    <p className="text-xs text-gray-300 mt-1">Treinamento contínuo sob as mais severas normas de segurança laboral.</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Award className="text-pevid-yellow shrink-0 mt-1" size={24} />
                  <div>
                    <h4 className="font-bold">Certificação de Qualidade</h4>
                    <p className="text-xs text-gray-300 mt-1">Acompanhamento meticuloso de cada ensaio estrutural.</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="relative">
              <img 
                src={mainImage} 
                alt="Engenharia do Futuro e Sustentabilidade" 
                onError={(e) => {
                  e.target.onerror = null;
                  e.target.src = fallbackImage;
                }}
                className="rounded-2xl shadow-2xl object-cover w-full h-[400px] border border-white/10"
              />
              <div className="absolute -bottom-6 -left-6 bg-pevid-yellow text-pevid-navy p-6 rounded-xl font-bold shadow-xl hidden sm:block">
                <span className="text-3xl block font-black">100%</span>
                <span className="text-xs uppercase tracking-wider">Conformidade Técnica e Ambiental</span>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}