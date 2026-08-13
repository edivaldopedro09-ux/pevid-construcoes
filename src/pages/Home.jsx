import React from 'react';
import Hero from '../components/Hero';
import Servicos from '../components/Servicos';
import Stats from '../components/Stats';

export default function Home() {
  return (
    <div>
      <Hero />
      <Stats />
      <Servicos />
    </div>
  );
}