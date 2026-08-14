import React from 'react';
import Hero from '../components/Hero';
import Stats from '../components/Stats';
import Diferenciais from '../components/Diferenciais';
import MetodologiaProcesso from '../components/MetodologiaProcesso';
import Servicos from '../components/Servicos';
import SimuladorOrcamento from '../components/SimuladorOrcamento';
import ProjetosDestaque from '../components/ProjetosDestaque';
import SustentabilidadeESG from '../components/SustentabilidadeESG';
import Depoimentos from '../components/Depoimentos';
import FaqSection from '../components/FaqSection';
import CtaBanner from '../components/CtaBanner';

export default function Home() {
  return (
    <div className="overflow-hidden bg-pevid-bg">
      <Hero />
      <Stats />
      <Diferenciais />
      <MetodologiaProcesso />
      <Servicos />
      <SimuladorOrcamento />
      <ProjetosDestaque />
      <SustentabilidadeESG />
      <Depoimentos />
      <FaqSection />
      <CtaBanner />
    </div>
  );
}